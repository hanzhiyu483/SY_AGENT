import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * Settings store — owns system prompt, skills, hooks, and MCP server config.
 * Persists to localStorage so refreshes don't lose work. There is no
 * backend yet; the persistence key is the seam a real API would replace.
 */
const STORAGE_KEY = 'sy-agent.settings.v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) { /* fall through to defaults */ }
  return null
}

export const useSettingsStore = defineStore('settings', () => {
  const persisted = load()

  const systemPrompt = ref(persisted?.systemPrompt ?? [
    'You are SY Agent, a thoughtful and precise AI assistant.',
    'Be concise, cite sources when relevant, and ask for clarification when the request is ambiguous.'
  ].join('\n'))

  const skills = ref(persisted?.skills ?? [
    { id: 's1', name: 'web-search',  description: 'Search the public web and return summarized results with sources.', enabled: true },
    { id: 's2', name: 'code-runner', description: 'Execute Python snippets in a sandboxed environment.',            enabled: true },
    { id: 's3', name: 'pdf-reader',  description: 'Read and summarize uploaded PDF documents.',                     enabled: false }
  ])

  const hooks = ref(persisted?.hooks ?? [
    { id: 'h1', event: 'before-send',  name: 'PII Redactor',     description: 'Strip emails and phone numbers from outgoing messages.', enabled: true },
    { id: 'h2', event: 'after-reply',  name: 'Markdown Cleaner', description: 'Normalize code fences and trim trailing whitespace.',    enabled: false }
  ])

  const mcpServers = ref(persisted?.mcpServers ?? [
    { id: 'm1', name: 'filesystem', transport: 'stdio', command: 'npx -y @modelcontextprotocol/server-filesystem ./data', enabled: true },
    { id: 'm2', name: 'github',     transport: 'http',  url: 'https://mcp.github.example/mcp',                        enabled: false }
  ])

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        systemPrompt: systemPrompt.value,
        skills: skills.value,
        hooks: hooks.value,
        mcpServers: mcpServers.value
      }))
    } catch (_) { /* storage may be unavailable; safe to ignore */ }
  }

  function addSkill()    { skills.value.push({ id: 's' + Date.now(), name: '', description: '', enabled: true });    persist() }
  function removeSkill(id) { skills.value = skills.value.filter(s => s.id !== id); persist() }
  function addHook()     { hooks.value.push({ id: 'h' + Date.now(), event: 'before-send', name: '', description: '', enabled: true }); persist() }
  function removeHook(id)  { hooks.value = hooks.value.filter(h => h.id !== id); persist() }
  function addMcp()      { mcpServers.value.push({ id: 'm' + Date.now(), name: '', transport: 'stdio', command: '', enabled: true }); persist() }
  function removeMcp(id)   { mcpServers.value = mcpServers.value.filter(m => m.id !== id); persist() }

  function setSystemPrompt(v) { systemPrompt.value = v; persist() }

  return {
    systemPrompt, skills, hooks, mcpServers,
    setSystemPrompt,
    addSkill, removeSkill,
    addHook,  removeHook,
    addMcp,   removeMcp,
    persist
  }
})
