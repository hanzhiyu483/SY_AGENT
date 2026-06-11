<script setup>
import { ref, nextTick } from 'vue'
import { useChatStore } from '../stores/chat'
import Icon from './Icon.vue'

const chat = useChatStore()
const text = ref('')
const ta = ref(null)

function autosize() {
  const el = ta.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 200) + 'px'
}

async function send() {
  const v = text.value.trim()
  if (!v) return
  chat.sendMessage(v)
  text.value = ''
  await nextTick(); autosize()
}

function onKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault(); send()
  }
}
</script>

<template>
  <div class="input-shell">
    <div class="input-card">
      <textarea
        ref="ta"
        v-model="text"
        rows="1"
        placeholder="Type your message…"
        @input="autosize"
        @keydown="onKey"
      />
      <div class="input-actions">
        <div class="left">
          <label
            class="mode-pill deep-think"
            :class="{ on: chat.deepThink }"
            title="Enables deeper reasoning and more thorough analysis."
          >
            <Icon name="sparkle" :size="13" />
            <span>Deep Think</span>
            <span class="mini-track">
              <input type="checkbox" :checked="chat.deepThink" @change="chat.toggleDeepThink()" />
              <span class="mini-thumb" />
            </span>
          </label>
          <label
            class="mode-pill test-error"
            :class="{ on: chat.simulateError }"
            title="Force the next AI reply to fail so you can see the error UI."
          >
            <Icon name="bolt" :size="13" />
            <span>Test error</span>
            <span class="mini-track">
              <input type="checkbox" :checked="chat.simulateError" @change="chat.toggleSimulateError()" />
              <span class="mini-thumb" />
            </span>
          </label>
          <span class="action-sep" />
          <button class="icon-btn" title="Attach"><Icon name="paperclip" :size="16" /></button>
          <button class="icon-btn" title="Tools"><Icon name="bolt" :size="16" /></button>
        </div>
        <button class="send-btn" :disabled="!text.trim() || chat.streaming" @click="send" title="Send">
          <Icon name="send" :size="16" />
        </button>
      </div>
    </div>
    <div class="disclaimer">AI Agent can make mistakes. Consider checking important information.</div>
  </div>
</template>

<style scoped>
.input-shell {
  padding: 12px 28px 16px;
  background: var(--bg);
}
.input-card {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input-card:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(123,140,255,0.12);
}
textarea {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-size: 14px;
  line-height: 1.5;
  max-height: 200px;
  min-height: 22px;
  padding: 4px 4px 0;
}
textarea::placeholder { color: var(--text-dim); }

.input-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.left { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }

.action-sep {
  width: 1px; height: 18px;
  background: var(--border);
  margin: 0 4px;
  flex-shrink: 0;
}

.mode-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 4px 4px 10px;
  border-radius: 999px;
  background: var(--bg-elev-2);
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: background 0.12s, border-color 0.12s, color 0.12s;
}
.mode-pill:hover { background: var(--bg-hover); color: var(--text); }
.mode-pill.on.deep-think {
  background: rgba(123,140,255,0.14);
  border-color: rgba(123,140,255,0.35);
  color: var(--accent);
}
.mode-pill.on.test-error {
  background: rgba(248, 113, 113, 0.12);
  border-color: rgba(248, 113, 113, 0.35);
  color: var(--danger);
}
.mini-track {
  position: relative;
  width: 26px; height: 16px;
  border-radius: 999px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  flex-shrink: 0;
  transition: background 0.15s, border-color 0.15s;
}
.mini-track input { position: absolute; inset: 0; opacity: 0; cursor: pointer; margin: 0; }
.mini-thumb {
  position: absolute;
  top: 1px; left: 1px;
  width: 12px; height: 12px;
  border-radius: 50%;
  background: var(--text-dim);
  transition: transform 0.15s, background 0.15s;
  pointer-events: none;
}
.mode-pill.on.deep-think .mini-track  { background: var(--accent); border-color: var(--accent); }
.mode-pill.on.test-error .mini-track { background: var(--danger); border-color: var(--danger); }
.mode-pill.on .mini-thumb { transform: translateX(10px); background: #fff; }

.send-btn {
  width: 34px; height: 34px;
  border-radius: 10px;
  background: var(--accent-gradient);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: filter 0.15s, transform 0.05s;
}
.send-btn:hover:not(:disabled) { filter: brightness(1.06); }
.send-btn:active:not(:disabled) { transform: translateY(1px); }

.disclaimer {
  text-align: center;
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 8px;
}
</style>
