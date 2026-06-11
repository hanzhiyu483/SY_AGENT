import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * Chat store — owns the conversation list, the current conversation,
 * and a mock "AI" reply that:
 *   1) shows a "thinking" state for ~1.5s
 *   2) then streams the reply chunk by chunk
 *   3) surfaces an error path (red banner) when simulateError is on
 *
 * No backend is wired in. The single sendMessage() function is the
 * seam where a real /api/chat (SSE) call would plug in.
 */
export const useChatStore = defineStore('chat', () => {
  // Start empty — the user creates chats via "+ New Chat" or by
  // clicking a suggestion chip on the welcome screen.
  const conversations = ref([])
  const currentId = ref(null)
  const deepThink = ref(true)
  const streaming = ref(false)
  const simulateError = ref(false)

  const current = computed(() =>
    conversations.value.find(c => c.id === currentId.value) || null
  )

  function select(id) { currentId.value = id }

  function createConversation(seedText) {
    const id = 'c-' + Date.now()
    const conv = {
      id,
      title: (seedText || 'New Chat').slice(0, 40),
      preview: seedText ? seedText.slice(0, 80) : '',
      updatedAt: 'just now',
      messages: []
    }
    conversations.value.unshift(conv)
    currentId.value = id
    return id
  }

  function renameConversation(id, title) {
    const c = conversations.value.find(c => c.id === id)
    if (c) c.title = title || 'Untitled'
  }

  function deleteConversation(id) {
    const idx = conversations.value.findIndex(c => c.id === id)
    if (idx >= 0) {
      conversations.value.splice(idx, 1)
      if (currentId.value === id) currentId.value = conversations.value[0]?.id || null
    }
  }

  function toggleDeepThink() { deepThink.value = !deepThink.value }
  function toggleSimulateError() { simulateError.value = !simulateError.value }

  /** Build the (mock) reply text. Kept tiny so we can swap it for a
   *  real /api/chat response later without touching the rest of the
   *  state machine below. */
  function buildReply(prompt) {
    if (deepThink.value) {
      return `Let me reason about "${prompt}" step by step.

1. Clarify the goal.
2. Break it into sub-problems.
3. Consider constraints and edge cases.
4. Propose a concrete answer.

(This is a mock streamed reply — wire stores/chat.js → /api/chat SSE to get real output.)`
    }
    return `Quick answer to "${prompt}".

(This is a mock streamed reply — wire stores/chat.js → /api/chat SSE to get real output.)`
  }

  /**
   * Send a user message and drive the AI message through three states:
   *   pending  → ThinkingIndicator, no content
   *   streaming → content grows in chunks (with a blinking cursor)
   *   done      → content complete
   *   error     → red banner, content may be partial
   *
   * The state machine is the only thing that needs to change when
   * wiring a real backend — replace buildReply() + the setInterval
   * with chunks read from a fetch/SSE response.
   */
  function sendMessage(text) {
    if (!text.trim() || streaming.value) return

    // Auto-create a conversation if none selected.
    if (!current.value) createConversation(text.trim())
    const c = current.value

    // Push the user message.
    c.messages.push({ id: 'u-' + Date.now(), role: 'user', content: text.trim() })
    c.preview = text.trim().slice(0, 80)
    c.updatedAt = 'just now'
    if (c.title === 'New Chat' || !c.title) c.title = text.trim().slice(0, 40)

    // Push the assistant placeholder in 'pending' (thinking) state.
    const aiId = 'a-' + Date.now()
    c.messages.push({
      id: aiId,
      role: 'assistant',
      content: '',
      status: 'pending',
      deepThink: deepThink.value,
      error: null
    })
    streaming.value = true

    // 1) Thinking delay.
    setTimeout(() => {
      // 2a) Error path — surfaced as a red banner, no content.
      if (simulateError.value) {
        const msg = c.messages.find(m => m.id === aiId)
        if (!msg) return
        msg.status = 'error'
        msg.error = 'Mock failure: model request timed out after 30s. Please try again.'
        streaming.value = false
        return
      }

      // 2b) Start streaming chunks.
      const reply = buildReply(text.trim())
      const msg = c.messages.find(m => m.id === aiId)
      if (!msg) return
      msg.status = 'streaming'

      const CHUNK = 4
      const INTERVAL_MS = 20
      let i = 0
      const tick = setInterval(() => {
        i += CHUNK
        msg.content = reply.slice(0, i)
        if (i >= reply.length) {
          clearInterval(tick)
          msg.status = 'done'
          streaming.value = false
        }
      }, INTERVAL_MS)
    }, 1500) // thinking delay
  }

  return {
    conversations, currentId, current,
    deepThink, streaming, simulateError,
    select, createConversation, renameConversation, deleteConversation,
    toggleDeepThink, toggleSimulateError, sendMessage
  }
})
