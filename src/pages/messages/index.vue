<template>
  <main>
    <section v-if="!authStore.isLoggedIn" class="empty"><h1>Please login</h1><RouterLink to="/login">Login</RouterLink></section>

    <section v-else class="messages shell">
      <h1>Messages</h1>
      <div class="board">
        <aside>
          <RouterLink v-for="thread in userThreads" :key="thread.id" :to="`/messages/${thread.id}`" class="thread">
            <h3>{{ getOtherUserName(thread) }}</h3>
            <small>{{ thread.lastMessage }}</small>
          </RouterLink>
          <p v-if="!userThreads.length" class="hint">No messages yet</p>
        </aside>

        <section class="placeholder"><p>Select a conversation to start messaging</p></section>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useCompanies, useDesigners, useThreads } from '@/composables/useApi';
import type { Company, Designer, Thread } from '@/types/models';

const authStore = useAuthStore();
const threads = ref<Thread[]>([]);
const designers = ref<Designer[]>([]);
const companies = ref<Company[]>([]);

const loadThreads = async (userId: string) => {
  threads.value = await useThreads(userId);
};

const loadDirectory = async () => {
  designers.value = await useDesigners();
  companies.value = await useCompanies();
};

onMounted(async () => {
  const userId = authStore.currentUser?.id || '';
  await Promise.all([loadThreads(userId), loadDirectory()]);
});

watch(
  () => authStore.currentUser?.id,
  (userId) => {
    if (userId) {
      void loadThreads(userId);
      void loadDirectory();
    } else {
      threads.value = [];
      designers.value = [];
      companies.value = [];
    }
  }
);

const userThreads = computed(() => threads.value);

function getOtherUserName(thread: Thread) {
  const userId = authStore.currentUser?.id;
  const otherId = thread.designerId === userId ? thread.companyId : thread.designerId;
  const designer = designers.value.find((item) => item.id === otherId);
  if (designer) return designer.name;
  const company = companies.value.find((item) => item.id === otherId);
  return company?.companyName || company?.name || 'Unknown';
}
</script>

<style scoped>
.shell {
  width: min(100% - 32px, var(--container));
  margin: 24px auto;
}

h1,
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
  grid-template-columns: 340px 1fr;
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

small,
.hint,
.placeholder p,
a {
  color: var(--color-text-muted);
}

.placeholder {
  display: grid;
  place-items: center;
  padding: 18px;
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

  .placeholder {
    display: none;
  }
}
</style>
