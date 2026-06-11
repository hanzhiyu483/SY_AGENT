<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import ReasoningSteps from './ReasoningSteps.vue'

const props = defineProps({
  message: { type: Object, required: true }
})

const isUser = computed(() => props.message.role === 'user')
const isAssistant = computed(() => props.message.role === 'assistant')
</script>

<template>
  <div :class="['row', message.role]">
    <!-- AI avatar -->
    <div v-if="isAssistant" class="avatar ai" aria-hidden="true">
      <span>SY</span>
    </div>

    <div :class="['bubble', message.role]">
      <ReasoningSteps v-if="isAssistant && message.steps?.length" :steps="message.steps" />

      <p v-if="message.content" class="content">{{ message.content }}</p>

      <!-- Source citations (right side pill, like the design) -->
      <div v-if="isAssistant && message.sources?.length" class="sources">
        <div v-for="s in message.sources" :key="s.id" class="source-pill" :title="s.label">
          <span class="src-id">{{ s.id }}</span>
          <button class="icon-btn" style="width:22px;height:22px;" title="Open source">
            <Icon name="download" :size="12" />
          </button>
        </div>
      </div>
    </div>

    <!-- User avatar (right side) -->
    <div v-if="isUser" class="avatar user" aria-hidden="true">U</div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 18px 0;
}
.row.user { justify-content: flex-end; }

.avatar {
  width: 30px; height: 30px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700;
  flex-shrink: 0;
  color: #fff;
}
.avatar.ai { background: var(--accent-gradient); }
.avatar.user { background: var(--bg-elev-2); border: 1px solid var(--border); color: var(--text-muted); }

.bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 14px;
  line-height: 1.55;
  font-size: 14px;
  word-break: break-word;
  white-space: pre-wrap;
  position: relative;
}
.bubble.assistant {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-top-left-radius: 4px;
  color: var(--text);
}
.bubble.user {
  background: var(--accent-gradient);
  color: #fff;
  border-top-right-radius: 4px;
}

.content { margin: 0; }

.sources {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  justify-content: flex-end;
}
.source-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 4px 3px 10px;
  background: var(--bg-elev-2);
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 11px;
  color: var(--text-muted);
}
.src-id { font-family: var(--mono); }
</style>
