<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import ReasoningSteps from './ReasoningSteps.vue'
import ThinkingIndicator from './ThinkingIndicator.vue'

const props = defineProps({
  message: { type: Object, required: true }
})

const isUser = computed(() => props.message.role === 'user')
const isAssistant = computed(() => props.message.role === 'assistant')

// Assistant message lifecycle:
//   pending   → no content yet, show ThinkingIndicator
//   streaming → partial content + blinking caret
//   done      → full content
//   error     → optional partial content + red error banner
const status = computed(() => props.message.status || (isAssistant.value ? 'done' : 'done'))
const isPending   = computed(() => isAssistant.value && status.value === 'pending')
const isStreaming = computed(() => isAssistant.value && status.value === 'streaming')
const isError     = computed(() => isAssistant.value && status.value === 'error')

function retry() {
  // Re-send by emitting up — for now we just re-run via the store.
  // (Wiring this to a real "regenerate" call is a follow-up.)
  // eslint-disable-next-line no-alert
  alert('Retry — wire to your real /api/chat endpoint in stores/chat.js → sendMessage()')
}
</script>

<template>
  <div :class="['row', message.role]">
    <!-- AI avatar -->
    <div v-if="isAssistant" class="avatar ai" :class="{ pulsing: isPending }" aria-hidden="true">
      <span>SY</span>
    </div>

    <div :class="['bubble', message.role, { 'bubble-error': isError }]">
      <ReasoningSteps v-if="isAssistant && message.steps?.length" :steps="message.steps" />

      <!-- Thinking state: dots inside the bubble. -->
      <ThinkingIndicator v-if="isPending" />

      <!-- Real content (shown once streaming starts; may be partial). -->
      <p v-if="message.content" class="content">
        {{ message.content }}<span v-if="isStreaming" class="caret" aria-hidden="true">▍</span>
      </p>

      <!-- Empty assistant bubble (e.g. error with no partial content) -->
      <p v-else-if="isError && !message.content" class="content muted-line">No response generated.</p>

      <!-- Error banner: red box below the bubble content. -->
      <div v-if="isError" class="error-banner" role="alert">
        <span class="error-icon">
          <Icon name="close" :size="12" />
        </span>
        <div class="error-text">
          <div class="error-title">Something went wrong</div>
          <div class="error-body">{{ message.error || 'Unknown error.' }}</div>
        </div>
        <button class="error-retry" @click="retry">Retry</button>
      </div>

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
  transition: box-shadow 0.3s;
}
.avatar.ai { background: var(--accent-gradient); }
.avatar.ai.pulsing {
  box-shadow: 0 0 0 0 rgba(123, 140, 255, 0.6);
  animation: pulse 1.6s infinite;
}
@keyframes pulse {
  0%   { box-shadow: 0 0 0 0   rgba(123, 140, 255, 0.55); }
  70%  { box-shadow: 0 0 0 10px rgba(123, 140, 255, 0);    }
  100% { box-shadow: 0 0 0 0   rgba(123, 140, 255, 0);    }
}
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
.bubble-error {
  border-color: rgba(248, 113, 113, 0.45);
  background: rgba(248, 113, 113, 0.06);
}

.content { margin: 0; }
.muted-line { color: var(--text-muted); font-style: italic; }

.caret {
  display: inline-block;
  margin-left: 1px;
  color: var(--accent);
  animation: blink 1s steps(1) infinite;
}
@keyframes blink {
  50% { opacity: 0; }
}

.error-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 10px;
  padding: 10px 12px;
  background: rgba(248, 113, 113, 0.10);
  border: 1px solid rgba(248, 113, 113, 0.30);
  border-radius: var(--radius);
  color: var(--danger);
}
.error-icon {
  width: 18px; height: 18px;
  border-radius: 50%;
  background: var(--danger);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}
.error-text { flex: 1; min-width: 0; }
.error-title { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }
.error-body  { font-size: 13px; margin-top: 2px; color: var(--text); word-break: break-word; }
.error-retry {
  flex-shrink: 0;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  background: transparent;
  color: var(--danger);
  border: 1px solid rgba(248, 113, 113, 0.45);
  border-radius: var(--radius);
  transition: background 0.12s;
  align-self: center;
}
.error-retry:hover { background: rgba(248, 113, 113, 0.10); }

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
