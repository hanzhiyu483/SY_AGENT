# SY Agent

A configurable AI agent frontend. Vue 3 + Vite, no UI framework — plain CSS with a small design-token system in `agent-system/src/styles/global.css`.

## Run

```bash
cd agent-system
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → agent-system/dist/
```

## What's in the box

The full app lives in [`agent-system/`](./agent-system). See [`agent-system/README.md`](./agent-system/README.md) for the module map, project layout, and the two seams (`stores/chat.js` → real chat API, `stores/settings.js` → real settings API) you'd touch to wire a backend.

Modules implemented:

- New conversation, chat history with search (`/`, `/c/:id`)
- Deep Think toggle (lives at the bottom of the input area)
- Editable conversation title, theme toggle, source citations on AI replies
- `/settings/system-prompt` — full editor with char counter, auto-save, reset
- `/settings/skills` — add / toggle / delete skills
- `/settings/hooks` — pick an event (before-send / after-reply / on-tool / on-error) per hook
- `/settings/mcp` — register MCP servers with stdio / http / sse transport
