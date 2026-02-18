<template>
  <section class="dash">
    <h1>Dashboard</h1>

    <div class="dash__layout">
      <aside class="tabs">
        <button :class="activeTab === 'profile' ? 'tab tab--active' : 'tab'" @click="activeTab = 'profile'">Company Profile</button>
        <button :class="activeTab === 'briefs' ? 'tab tab--active' : 'tab'" @click="activeTab = 'briefs'">Sent Briefs <span v-if="myThreads.length" class="count">{{ myThreads.length }}</span></button>
      </aside>

      <div class="panel" v-if="activeTab === 'profile'">
        <h2>Company Profile</h2>
        <form class="form" @submit.prevent>
          <label><span>Company Name</span><input v-model="localCompany.companyName" /></label>
          <label><span>Contact Name</span><input v-model="localCompany.contactName" /></label>
          <label><span>Contact Email</span><input v-model="localCompany.email" /></label>
          <label><span>Industry</span><input v-model="localCompany.industry" /></label>
          <label><span>Company Bio</span><textarea v-model="localCompany.bio" rows="4" /></label>
          <button class="btn btn--accent" type="submit">Save Changes</button>
        </form>
      </div>

      <div class="panel" v-else>
        <h2>Sent Briefs</h2>
        <RouterLink v-for="thread in myThreads" :key="thread.id" :to="`/messages/${thread.id}`" class="thread-item">
          <div>
            <h3>{{ getDesignerName(thread.designerId) }}</h3>
            <small>{{ thread.lastMessage }}</small>
          </div>
          <time>{{ formatDate(thread.lastMessageTime) }}</time>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useDesigners, useThreads } from '@/composables/useApi';
import type { Company, Designer, Thread } from '@/types/models';

const authStore = useAuthStore();
const currentUser = computed(() => authStore.currentUser as Company | null);
const localCompany = reactive<Company>({ ...(currentUser.value || ({} as Company)) });
const activeTab = ref<'profile' | 'briefs'>('profile');

const threads = ref<Thread[]>([]);
const designers = ref<Designer[]>([]);

const loadDashboardData = async (userId: string) => {
  const [threadData, designerData] = await Promise.all([useThreads(userId), useDesigners()]);
  threads.value = threadData;
  designers.value = designerData;
};

onMounted(async () => {
  if (currentUser.value?.id) await loadDashboardData(currentUser.value.id);
});

watch(
  () => authStore.currentUser,
  (user) => {
    if (user?.role === 'company') {
      Object.assign(localCompany, user);
      void loadDashboardData(user.id);
    }
  },
  { immediate: true }
);

const myThreads = computed(() => {
  const userId = currentUser.value?.id;
  return userId ? threads.value.filter((t) => t.companyId === userId) : [];
});

function getDesignerName(designerId: string) {
  return designers.value.find((item) => item.id === designerId)?.name || 'Unknown Designer';
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString();
}
</script>

<style scoped>
.dash {
  width: min(100% - 32px, var(--container));
  margin: 28px auto;
}

h1,
h2,
h3,
small {
  margin: 0;
}

.dash__layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 18px;
}

.tabs {
  display: grid;
  gap: 8px;
}

.tab {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  text-align: left;
  padding: 10px;
}

.tab--active {
  border-color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 10%, white);
}

.count {
  margin-left: 6px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.panel {
  display: grid;
  gap: 12px;
}

.form,
.thread-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  padding: 14px;
}

.form {
  display: grid;
  gap: 10px;
}

label {
  display: grid;
  gap: 6px;
}

label span {
  font-size: 13px;
  color: var(--color-text-muted);
}

input,
textarea {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 8px 10px;
}

.thread-item {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

small,
time {
  color: var(--color-text-muted);
}

time {
  font-size: 12px;
}

.btn {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 8px 12px;
}

.btn--accent {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

@media (max-width: 900px) {
  .dash__layout {
    grid-template-columns: 1fr;
  }
}
</style>
