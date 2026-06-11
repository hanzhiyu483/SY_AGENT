<script setup>
import { useSettingsStore } from '../../stores/settings'
import Icon from '../Icon.vue'

const settings = useSettingsStore()

const events = [
  { value: 'before-send', label: 'Before send (outgoing user message)' },
  { value: 'after-reply', label: 'After reply (incoming assistant message)' },
  { value: 'on-tool',     label: 'On tool call' },
  { value: 'on-error',    label: 'On error' }
]
</script>

<template>
  <div class="panel">
    <div class="panel-head">
      <div>
        <h2>Hooks</h2>
        <p class="muted">Run small scripts or transforms at well-defined moments in the conversation lifecycle.</p>
      </div>
      <button class="btn-primary" @click="settings.addHook">
        <Icon name="plus" :size="14" /> Add hook
      </button>
    </div>

    <ul class="list">
      <li v-for="h in settings.hooks" :key="h.id" class="row">
        <label class="switch">
          <input type="checkbox" v-model="h.enabled" @change="settings.persist()" />
          <span class="track"><span class="thumb"></span></span>
        </label>
        <div class="meta">
          <div class="row-line">
            <input v-model="h.name" class="input flex" placeholder="hook-name" @change="settings.persist()" />
            <select v-model="h.event" class="input" style="max-width: 240px;" @change="settings.persist()">
              <option v-for="e in events" :key="e.value" :value="e.value">{{ e.label }}</option>
            </select>
          </div>
          <textarea
            v-model="h.description" class="input" rows="2"
            placeholder="What does this hook do? When should it run?"
            @change="settings.persist()"
          />
        </div>
        <button class="icon-btn danger" @click="settings.removeHook(h.id)" title="Delete">
          <Icon name="trash" :size="14" />
        </button>
      </li>
      <li v-if="!settings.hooks.length" class="empty">No hooks configured — click "Add hook" to create one.</li>
    </ul>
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
.btn-primary { display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; font-size: 13px; }

.list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.row {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 12px 14px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}
.meta { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.row-line { display: flex; gap: 8px; }
.flex { flex: 1; }
.meta .input { font-size: 13px; }
.meta textarea { font-family: inherit; line-height: 1.5; }
.icon-btn.danger:hover { color: var(--danger); }

.empty {
  padding: 30px; text-align: center; color: var(--text-muted);
  border: 1px dashed var(--border); border-radius: var(--radius-lg); font-size: 13px;
}

.switch { display: inline-flex; cursor: pointer; padding-top: 4px; }
.switch input { display: none; }
.track {
  width: 34px; height: 20px; border-radius: 999px;
  background: var(--bg-elev-2); border: 1px solid var(--border);
  position: relative; transition: background 0.15s;
}
.thumb {
  position: absolute; top: 2px; left: 2px;
  width: 14px; height: 14px; border-radius: 50%;
  background: var(--text-dim);
  transition: transform 0.15s, background 0.15s;
}
.switch input:checked + .track { background: var(--accent); border-color: var(--accent); }
.switch input:checked + .track .thumb { transform: translateX(14px); background: #fff; }
</style>
