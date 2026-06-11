<script setup>
import { useSettingsStore } from '../../stores/settings'
import Icon from '../Icon.vue'

const settings = useSettingsStore()
</script>

<template>
  <div class="panel">
    <div class="panel-head">
      <div>
        <h2>MCP Servers</h2>
        <p class="muted">Model Context Protocol servers the agent can connect to (stdio or http transport).</p>
      </div>
      <button class="btn-primary" @click="settings.addMcp">
        <Icon name="plus" :size="14" /> Add server
      </button>
    </div>

    <ul class="list">
      <li v-for="m in settings.mcpServers" :key="m.id" class="row">
        <label class="switch">
          <input type="checkbox" v-model="m.enabled" @change="settings.persist()" />
          <span class="track"><span class="thumb"></span></span>
        </label>

        <div class="meta">
          <div class="row-line">
            <input v-model="m.name" class="input" placeholder="server-name" @change="settings.persist()" style="max-width: 200px;" />
            <select v-model="m.transport" class="input" style="max-width: 120px;" @change="settings.persist()">
              <option value="stdio">stdio</option>
              <option value="http">http</option>
              <option value="sse">sse</option>
            </select>
          </div>

          <textarea
            v-if="m.transport === 'stdio'"
            v-model="m.command" class="input" rows="2"
            placeholder="npx -y @modelcontextprotocol/server-filesystem ./data"
            @change="settings.persist()"
          />
          <input
            v-else
            v-model="m.url" class="input" placeholder="https://mcp.example.com/mcp"
            @change="settings.persist()"
          />
        </div>

        <button class="icon-btn danger" @click="settings.removeMcp(m.id)" title="Delete">
          <Icon name="trash" :size="14" />
        </button>
      </li>
      <li v-if="!settings.mcpServers.length" class="empty">No MCP servers configured — click "Add server" to create one.</li>
    </ul>

    <div class="docs">
      <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener" class="doc-link">
        <Icon name="bookmark" :size="14" /> What is MCP?
      </a>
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
.row-line { display: flex; gap: 8px; flex-wrap: wrap; }
.meta .input { font-size: 13px; }
.meta textarea { font-family: var(--mono); line-height: 1.5; }
.icon-btn.danger:hover { color: var(--danger); }

.empty {
  padding: 30px; text-align: center; color: var(--text-muted);
  border: 1px dashed var(--border); border-radius: var(--radius-lg); font-size: 13px;
}

.docs { margin-top: 18px; }
.doc-link {
  display: inline-flex; align-items: center; gap: 6px;
  color: var(--accent); text-decoration: none; font-size: 13px;
}
.doc-link:hover { text-decoration: underline; }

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
