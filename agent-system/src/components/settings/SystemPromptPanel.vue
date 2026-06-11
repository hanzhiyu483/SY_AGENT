<script setup>
import { ref, watch } from 'vue'
import { useSettingsStore } from '../../stores/settings'
import Icon from '../Icon.vue'

const settings = useSettingsStore()
const draft = ref(settings.systemPrompt)
const saved = ref(false)

// Persist with a tiny "Saved ✓" indicator. Real save is debounced by watch.
let saveTimer = null
watch(draft, (v) => {
  settings.setSystemPrompt(v)
  saved.value = true
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => (saved.value = false), 1200)
})

function reset() {
  draft.value = 'You are SY Agent, a thoughtful and precise AI assistant.'
}
</script>

<template>
  <div class="panel">
    <div class="panel-head">
      <div>
        <h2>System Prompt</h2>
        <p class="muted">Define the agent's persona, tone, and behavior. Sent at the start of every conversation.</p>
      </div>
      <div class="head-actions">
        <span v-if="saved" class="saved"><Icon name="check" :size="14" /> Saved</span>
        <button class="btn-ghost" @click="reset">Reset to default</button>
      </div>
    </div>

    <div class="editor">
      <textarea
        v-model="draft"
        class="prompt-area"
        spellcheck="false"
        rows="14"
        placeholder="You are SY Agent…"
      />
      <div class="counter">{{ draft.length }} chars</div>
    </div>

    <div class="tips">
      <div class="tip">
        <span class="dot" />
        <span>Use second-person ("You are…") to set behavior; first-person ("I will…") for tone.</span>
      </div>
      <div class="tip">
        <span class="dot" />
        <span>Keep it under ~2k chars to avoid crowding the model's context window.</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.panel { max-width: 820px; }
.panel-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
  margin-bottom: 16px;
}
.panel-head h2 { margin: 0 0 4px; font-size: 16px; font-weight: 600; }
.muted { margin: 0; color: var(--text-muted); font-size: 13px; }
.head-actions { display: flex; align-items: center; gap: 10px; }
.saved {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 12px; color: var(--success);
}

.editor { position: relative; }
.prompt-area {
  width: 100%;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 16px 18px;
  font-family: var(--mono);
  font-size: 13px;
  line-height: 1.6;
  color: var(--text);
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.prompt-area:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(123,140,255,0.12);
}
.counter {
  position: absolute;
  right: 12px; bottom: 10px;
  font-size: 11px;
  color: var(--text-dim);
  background: var(--bg-elev);
  padding: 2px 6px;
  border-radius: 4px;
}

.tips {
  margin-top: 16px;
  display: flex; flex-direction: column; gap: 8px;
}
.tip {
  display: flex; align-items: center; gap: 8px;
  font-size: 12px;
  color: var(--text-muted);
}
.dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}
</style>
