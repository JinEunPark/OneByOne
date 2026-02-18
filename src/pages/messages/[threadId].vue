<template>
  <main>
    <section v-if="!authStore.isLoggedIn" class="empty"><h1>Please login</h1><RouterLink to="/login">Login</RouterLink></section>

    <section v-else class="messages shell">
      <h1>Messages</h1>
      <div class="board">
        <aside>
          <RouterLink v-for="thread in userThreads" :key="thread.id" :to="`/messages/${thread.id}`" :class="thread.id === threadId ? 'thread thread--active' : 'thread'">
            <h3>{{ getOtherUserName(thread) }}</h3>
            <small>{{ thread.lastMessage }}</small>
          </RouterLink>
        </aside>

        <section class="chat">
          <header>
            <RouterLink class="back" to="/messages"><ChevronLeftIcon class="icon" /></RouterLink>
            <div><h2>{{ otherUserName }}</h2><p v-if="activeThread?.designId">Re: {{ getDesignTitle(activeThread.designId) }}</p></div>
          </header>

          <div class="feed">
            <article v-for="message in threadMessages" :key="message.id" :class="message.senderId === authStore.currentUser?.id ? 'bubble bubble--mine' : 'bubble'">
              <p>{{ message.content }}</p>
              <small>{{ formatTime(message.timestamp) }}</small>
            </article>
          </div>

          <form class="composer" @submit.prevent="handleSendMessage">
            <input v-model="messageInput" placeholder="Type a message..." />
            <button :disabled="!messageInput.trim()"><SendIcon class="icon" /></button>
          </form>
        </section>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { ChevronLeft as ChevronLeftIcon, Send as SendIcon } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';
import { sendMessage, useCompanies, useDesigners, useDesigns, useMessages, useThreads } from '@/composables/useApi';
import type { Company, Design, Designer, Message, Thread } from '@/types/models';

const route = useRoute();
const authStore = useAuthStore();
const threadId = computed(() => route.params.threadId as string);

const threads = ref<Thread[]>([]);
const messages = ref<Message[]>([]);
const designers = ref<Designer[]>([]);
const companies = ref<Company[]>([]);
const designs = ref<Design[]>([]);

const loadThreads = async (userId: string) => {
  threads.value = await useThreads(userId);
};

const loadDirectory = async () => {
  const [designerData, companyData, designData] = await Promise.all([useDesigners(), useCompanies(), useDesigns()]);
  designers.value = designerData;
  companies.value = companyData;
  designs.value = designData;
};

const loadThreadMessages = async (id: string) => {
  messages.value = await useMessages(id);
};

onMounted(async () => {
  const userId = authStore.currentUser?.id || '';
  await Promise.all([loadThreads(userId), loadDirectory()]);
});

watch(threadId, (id) => id && void loadThreadMessages(id), { immediate: true });

watch(
  () => authStore.currentUser?.id,
  (userId) => {
    if (!userId) return;
    void loadThreads(userId);
    void loadDirectory();
  }
);

const userThreads = computed(() => threads.value);
const activeThread = computed(() => userThreads.value.find((t) => t.id === threadId.value));
const threadMessages = computed(() => messages.value);
const messageInput = ref('');

const otherUserName = computed(() => {
  if (!activeThread.value) return '';
  const userId = authStore.currentUser?.id;
  const otherId = activeThread.value.designerId === userId ? activeThread.value.companyId : activeThread.value.designerId;
  const designer = designers.value.find((item) => item.id === otherId);
  if (designer) return designer.name;
  const company = companies.value.find((item) => item.id === otherId);
  return company?.companyName || company?.name || 'Unknown';
});

const getOtherUserName = (thread: Thread) => {
  const userId = authStore.currentUser?.id;
  const otherId = thread.designerId === userId ? thread.companyId : thread.designerId;
  return designers.value.find((item) => item.id === otherId)?.name || companies.value.find((item) => item.id === otherId)?.name || 'Unknown';
};

const getDesignTitle = (designId: string) => designs.value.find((item) => item.id === designId)?.title || '';
const formatTime = (timestamp: Date | string) => new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

async function handleSendMessage() {
  if (!messageInput.value.trim() || !authStore.currentUser) return;
  await sendMessage(threadId.value, authStore.currentUser.id, messageInput.value);
  messageInput.value = '';
  await loadThreadMessages(threadId.value);
}
</script>

<style scoped>
.shell {
  width: min(100% - 32px, var(--container));
  margin: 24px auto;
}

h1,
h2,
h3,
p,
small {
  margin: 0;
}

.board {
  margin-top: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  display: grid;
  grid-template-columns: 320px 1fr;
  min-height: 68vh;
}

aside {
  border-right: 1px solid var(--color-border);
  padding: 12px;
  display: grid;
  gap: 8px;
  align-content: start;
}

.thread {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 10px;
  display: grid;
  gap: 4px;
}

.thread--active {
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 8%, white);
}

small,
header p {
  color: var(--color-text-muted);
}

.chat {
  display: grid;
  grid-template-rows: auto 1fr auto;
}

.chat > header {
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--color-border);
  padding: 10px;
}

.back {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  width: 30px;
  height: 30px;
  display: none;
  place-items: center;
}

.feed {
  padding: 12px;
  display: grid;
  gap: 8px;
  align-content: start;
}

.bubble {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface-soft);
  padding: 8px 10px;
  max-width: 70%;
  display: grid;
  gap: 4px;
}

.bubble--mine {
  justify-self: end;
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 13%, white);
}

.composer {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  border-top: 1px solid var(--color-border);
  padding: 10px;
}

input {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 9px 10px;
}

button {
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
  padding: 8px 12px;
}

.icon {
  width: 14px;
  height: 14px;
}

.empty {
  min-height: calc(100vh - 64px);
  display: grid;
  place-items: center;
  gap: 8px;
}

.empty a {
  color: var(--color-accent);
}

@media (max-width: 980px) {
  .board {
    grid-template-columns: 1fr;
  }

  aside {
    display: none;
  }

  .back {
    display: inline-grid;
  }

  .bubble {
    max-width: 92%;
  }
}
</style>
