<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <div v-if="currentUser" class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-3xl font-medium mb-6">Messages</h1>
      <div class="bg-card border border-border rounded-xl overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-3 h-[calc(100vh-16rem)]">
          <div class="border-r border-border overflow-y-auto" :class="threadId ? 'hidden lg:block' : ''">
            <RouterLink
              v-for="thread in threads"
              :key="thread.id"
              :to="`/messages/${thread.id}`"
              class="block p-4 border-b border-border hover:bg-secondary/50"
              :class="thread.id === threadId ? 'bg-secondary' : ''"
            >
              <h3 class="font-medium text-sm">{{ counterpartName(thread) }}</h3>
              <p class="text-xs text-muted-foreground line-clamp-1">{{ thread.lastMessage }}</p>
            </RouterLink>
          </div>

          <div class="lg:col-span-2 flex flex-col">
            <template v-if="activeThread">
              <div class="p-4 border-b border-border">
                <h2 class="font-medium">{{ counterpartName(activeThread) }}</h2>
              </div>

              <div class="flex-1 overflow-y-auto p-4 space-y-4">
                <div v-for="message in messages" :key="message.id" class="flex" :class="message.senderId === currentUser.id ? 'justify-end' : 'justify-start'">
                  <div class="max-w-md px-4 py-3 rounded-lg" :class="message.senderId === currentUser.id ? 'bg-accent text-accent-foreground' : 'bg-muted text-foreground'">
                    <p class="text-sm">{{ message.content }}</p>
                    <p class="text-xs mt-2 opacity-70">{{ message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}</p>
                  </div>
                </div>
              </div>

              <form class="p-4 border-t border-border" @submit.prevent="send">
                <div class="flex gap-2">
                  <input v-model="messageInput" type="text" placeholder="Type a message..." class="flex-1 px-4 py-2 border border-border rounded-lg bg-input-background" />
                  <button type="submit" :disabled="!messageInput.trim()" class="px-4 py-2 bg-accent text-accent-foreground rounded-lg disabled:opacity-50">Send</button>
                </div>
              </form>
            </template>

            <div v-else class="flex-1 flex items-center justify-center text-center p-8">
              <p class="text-muted-foreground">Select a conversation to start messaging</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="container mx-auto px-4 py-20 text-center">
      <h1 class="text-2xl font-medium mb-4">Please login</h1>
      <RouterLink to="/login" class="text-accent">Login</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import { apiClient } from '@/services/api';
import { useSession } from '@/composables/useSession';
import type { Message, Thread } from '@/types/models';

const route = useRoute();
const { currentUser } = useSession();

const threads = ref<Thread[]>([]);
const messages = ref<Message[]>([]);
const users = ref<Record<string, string>>({});
const messageInput = ref('');

const threadId = computed(() => route.params.threadId as string | undefined);
const activeThread = computed(() => threads.value.find((item) => item.id === threadId.value));

onMounted(async () => {
  if (!currentUser.value) return;
  threads.value = await apiClient.getThreadsForCurrentUser();
  await preloadUsers();
});

watch(threadId, async (id) => {
  if (!id) {
    messages.value = [];
    return;
  }
  messages.value = await apiClient.getMessagesByThread(id);
}, { immediate: true });

async function preloadUsers() {
  for (const thread of threads.value) {
    const ids = [thread.companyId, thread.designerId];
    for (const id of ids) {
      if (!users.value[id]) {
        const user = await apiClient.getUserById(id);
        users.value[id] = user?.name || 'Unknown';
      }
    }
  }
}

function counterpartName(thread: Thread) {
  if (!currentUser.value) return '';
  const id = thread.designerId === currentUser.value.id ? thread.companyId : thread.designerId;
  return users.value[id] || 'Unknown';
}

async function send() {
  if (!threadId.value || !messageInput.value.trim()) return;
  await apiClient.sendMessage(threadId.value, messageInput.value.trim());
  messages.value = await apiClient.getMessagesByThread(threadId.value);
  threads.value = await apiClient.getThreadsForCurrentUser();
  messageInput.value = '';
}
</script>
