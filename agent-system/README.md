# SY Agent — Frontend

A Vue 3 + Vite single-page app for a configurable AI agent. Pure CSS (no Tailwind), Pinia for state, Vue Router for navigation.

## Modules (per the issue)

- **New conversation** — sidebar "+ New Chat" button creates an empty conversation and routes to it.
- **History** — full list in the sidebar with search; clicking switches the active conversation.
- **Deep thinking** — toggle in the chat header; when on, AI replies render an expandable "Reasoning Steps" block.
- **Agent icon** — the `SY` brand mark in the top-left; gradient logo.
- **Skill configuration** — `/settings/skills` — add/remove/toggle skills, with name + description.
- **Hook configuration** — `/settings/hooks` — pick an event (before-send / after-reply / on-tool / on-error) and a script description.
- **MCP tool configuration** — `/settings/mcp` — register MCP servers with stdio / http / sse transport.
- **System prompt** — `/settings/system-prompt` — full editor with char counter, auto-save, and reset-to-default.

Settings persist to `localStorage` under `sy-agent.settings.v1`. No backend is wired in — the mock chat stream in `stores/chat.js` is the seam where a real `/api/chat` endpoint would plug in.

## Run

```bash
cd agent-system
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the built bundle
```

## Project layout

```
src/
├── main.js                # app entry — pinia + router
├── App.vue                # shell: sidebar + <RouterView/>
├── styles/global.css      # design tokens (dark/light), resets, utility classes
├── router/index.js        # /, /c/:id, /settings/*
├── stores/
│   ├── chat.js            # conversations, current id, deep-think, mock stream
│   ├── settings.js        # system prompt, skills, hooks, mcp (localStorage)
│   └── ui.js              # theme (dark/light) + sidebar collapsed
├── views/
│   ├── ChatView.vue       # main chat page
│   └── SettingsView.vue   # settings shell with nested tabs
└── components/
    ├── Icon.vue           # inline-SVG icon set
    ├── AppSidebar.vue     # logo, new chat, history, settings link
    ├── ChatHeader.vue     # title (editable) + actions + deep-think toggle
    ├── MessageBubble.vue  # user/AI bubble + reasoning + source pills
    ├── ReasoningSteps.vue # numbered steps inside an AI message
    ├── ChatInput.vue      # input + attach/tools/send + disclaimer
    ├── WelcomeScreen.vue  # empty-state with suggestion chips
    └── settings/
        ├── SystemPromptPanel.vue
        ├── SkillsPanel.vue
        ├── HooksPanel.vue
        └── McpPanel.vue
```

## Wiring a real backend

- `stores/chat.js` → `sendMessage()` is the one place to swap the mock `setInterval` streamer for a fetch/SSE call to your chat endpoint.
- `stores/settings.js` → `persist()` is the one place to swap `localStorage` for a `PUT /api/settings` call. The current shape (systemPrompt / skills / hooks / mcpServers) is the wire format.
