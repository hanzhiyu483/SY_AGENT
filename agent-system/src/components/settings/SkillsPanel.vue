<script setup>
import { useSettingsStore } from '../../stores/settings'
import Icon from '../Icon.vue'

const settings = useSettingsStore()
</script>

<template>
  <div class="panel">
    <div class="panel-head">
      <div>
        <h2>Skills</h2>
        <p class="muted">Tools the agent can invoke mid-conversation. Disabled skills won't appear in the tool menu.</p>
      </div>
      <button class="btn-primary" @click="settings.addSkill">
        <Icon name="plus" :size="14" /> Add skill
      </button>
    </div>

    <ul class="list">
      <li v-for="s in settings.skills" :key="s.id" class="row">
        <label class="switch">
          <input type="checkbox" v-model="s.enabled" @change="settings.persist()" />
          <span class="track"><span class="thumb"></span></span>
        </label>
        <div class="meta">
          <input v-model="s.name" class="input" placeholder="skill-name" @change="settings.persist()" />
          <textarea
            v-model="s.description" class="input" rows="2"
            placeholder="What does this skill do? When should the agent use it?"
            @change="settings.persist()"
          />
        </div>
        <button class="icon-btn danger" @click="settings.removeSkill(s.id)" title="Delete">
          <Icon name="trash" :size="14" />
        </button>
      </li>
      <li v-if="!settings.skills.length" class="empty">No skills yet — click "Add skill" to create one.</li>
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
.meta .input { font-size: 13px; }
.meta textarea { font-family: inherit; line-height: 1.5; }
.icon-btn.danger:hover { color: var(--danger); }

.empty {
  padding: 30px;
  text-align: center;
  color: var(--text-muted);
  border: 1px dashed var(--border);
  border-radius: var(--radius-lg);
  font-size: 13px;
}

/* Reuse toggle styling */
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
