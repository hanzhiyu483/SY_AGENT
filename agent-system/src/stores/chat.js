import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * Chat store — owns the conversation list, the current conversation,
 * and a tiny mock "AI" that streams a reply so the UI feels alive.
 * No backend is wired in; the stream() helper is the seam where a real
 * /api/chat SSE/WS call would plug in later.
 */
export const useChatStore = defineStore('chat', () => {
  const conversations = ref([
    {
      id: 'ai-healthcare',
      title: 'AI in Healthcare Research',
      preview: 'Can you provide a real-world example of AI improving patient outcomes?',
      updatedAt: '2h ago',
      messages: [
        {
          id: 'm1', role: 'user',
          content: 'How is AI being used in healthcare research today?'
        },
        {
          id: 'm2', role: 'assistant', deepThink: true,
          content: 'AI is transforming healthcare research in several impactful ways:',
          steps: [
            { n: 1, title: 'Drug Discovery & Development', body: 'AI models predict molecular interactions and identify promising drug candidates.' },
            { n: 2, title: 'Medical Imaging', body: 'Deep learning algorithms detect anomalies in X-rays, MRIs, and CT scans with high accuracy.' },
            { n: 3, title: 'Patient Data Analysis', body: 'AI uncovers patterns in EHRs and genomic data to support personalized medicine.' },
            { n: 4, title: 'Clinical Trials', body: 'AI helps optimize patient recruitment and trial design, improving efficiency and outcomes.' },
            { n: 5, title: 'Precision Medicine', body: 'AI tailors treatments based on individual genetic and lifestyle factors.' }
          ],
          sources: [
            { id: 'SY-BZ-001', label: 'Nature Medicine — AI in clinical decision support' }
          ]
        }
      ]
    },
    {
      id: 'persona-code',
      title: 'Potential Use Cases',
      preview: 'Building an effective marketing strategy…',
      updatedAt: '4h ago',
      messages: []
    },
    {
      id: 'travel-with-bob',
      title: 'Travel with Bob',
      preview: 'Thinking of a 5-day trip…',
      updatedAt: 'Yesterday',
      messages: []
    },
    {
      id: 'design-feedback',
      title: 'Design System Feedback',
      preview: 'Spacing, type scale, components…',
      updatedAt: '2d ago',
      messages: []
    },
    {
      id: 'agent-roadmap',
      title: 'Agent System Roadmap',
      preview: 'What tools should we ship first?',
      updatedAt: '3d ago',
      messages: []
    },
    {
      id: 'creative-video',
      title: 'Creative Video Ideas',
      preview: 'Looking for short-form hooks…',
      updatedAt: 'May 29',
      messages: []
    },
    {
      id: 'data-viz',
      title: 'Data Visualization Guide',
      preview: 'Best libraries for dashboards…',
      updatedAt: 'May 27',
      messages: []
    }
  ])

  const currentId = ref('ai-healthcare')
  const deepThink = ref(true)
  const streaming = ref(false)

  const current = computed(() =>
    conversations.value.find(c => c.id === currentId.value) || conversations.value[0]
  )

  function select(id) { currentId.value = id }

  function createConversation() {
    const id = 'c-' + Date.now()
    conversations.value.unshift({
      id,
      title: 'New Chat',
      preview: '',
      updatedAt: 'just now',
      messages: []
    })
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
      if (currentId.value === id) currentId.value = conversations.value[0]?.id
    }
  }

  function toggleDeepThink() { deepThink.value = !deepThink.value }

  /** Send a user message and stream a mock assistant reply. */
  function sendMessage(text) {
    if (!text.trim() || streaming.value) return
    const c = current.value
    c.messages.push({ id: 'u-' + Date.now(), role: 'user', content: text.trim() })
    c.preview = text.trim().slice(0, 80)
    c.updatedAt = 'just now'
    if (c.title === 'New Chat') c.title = text.trim().slice(0, 40)

    streaming.value = true
    const reply = deepThink.value
      ? `Let me reason about "${text.trim()}" step by step…\n\n1. Clarify the goal.\n2. Break it into sub-problems.\n3. Consider constraints and edge cases.\n4. Propose a concrete answer.\n\n(This is a placeholder — wire to your real /api/chat endpoint to stream actual model output.)`
      : `Here is a quick answer to "${text.trim()}"…\n\n(This is a placeholder — wire to your real /api/chat endpoint to stream actual model output.)`
    const aiId = 'a-' + Date.now()
    c.messages.push({ id: aiId, role: 'assistant', content: '', deepThink: deepThink.value })

    let i = 0
    const tick = setInterval(() => {
      i += 4
      c.messages.find(m => m.id === aiId).content = reply.slice(0, i)
      if (i >= reply.length) {
        clearInterval(tick)
        streaming.value = false
      }
    }, 20)
  }

  return {
    conversations, currentId, current,
    deepThink, streaming,
    select, createConversation, renameConversation, deleteConversation,
    toggleDeepThink, sendMessage
  }
})
