<script setup>
import { computed, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useChatStore } from '../stores/chat'
import ChatHeader from '../components/ChatHeader.vue'
import MessageBubble from '../components/MessageBubble.vue'
import ChatInput from '../components/ChatInput.vue'
import WelcomeScreen from '../components/WelcomeScreen.vue'

const route = useRoute()
const chat = useChatStore()

// Route param :id selects the conversation. Falls back to current store id.
watch(
  () => route.params.id,
  (id) => { if (id) chat.select(id) },
  { immediate: true }
)

const messages = computed(() => chat.current?.messages || [])
const hasMessages = computed(() => messages.value.length > 0)
</script>

<template>
  <section class="chat-view">
    <ChatHeader />

    <div class="chat-body">
      <div class="chat-scroll">
        <WelcomeScreen v-if="!hasMessages" :title="chat.current?.title || 'friend'" />
        <template v-else>
          <div class="messages">
            <MessageBubble v-for="m in messages" :key="m.id" :message="m" />
          </div>
        </template>
      </div>

      <ChatInput />
    </div>
  </section>
</template>

<style scoped>
.chat-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--bg);
  min-width: 0;
}
.chat-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.chat-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 24px 28px 8px;
}
.messages {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}
</style>
