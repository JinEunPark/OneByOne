<template>
  <div class="min-h-screen bg-background">
    <AppHeader />
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12" v-if="company">
      <h1 class="text-3xl font-medium mb-8">Dashboard</h1>
      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <nav class="bg-card border border-border rounded-xl overflow-hidden">
            <button class="w-full px-6 py-3 text-left" :class="tab === 'profile' ? 'bg-accent text-accent-foreground' : ''" @click="tab = 'profile'">Company Profile</button>
            <button class="w-full px-6 py-3 text-left border-t border-border" :class="tab === 'briefs' ? 'bg-accent text-accent-foreground' : ''" @click="tab = 'briefs'">Sent Briefs</button>
          </nav>
        </aside>

        <div class="flex-1 space-y-6">
          <template v-if="tab === 'profile'">
            <div class="bg-card border border-border rounded-xl p-6 space-y-4">
              <input v-model="company.companyName" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background" />
              <input v-model="company.contactName" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background" />
              <input v-model="company.email" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background" />
              <input v-model="company.industry" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background" />
              <textarea v-model="company.bio" rows="3" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background resize-none" />
              <button class="px-6 py-2 bg-accent text-accent-foreground rounded-lg" @click="saveCompany">Save Changes</button>
            </div>
          </template>

          <template v-if="tab === 'briefs'">
            <RouterLink v-for="thread in threads" :key="thread.id" :to="`/messages/${thread.id}`" class="block bg-card border border-border rounded-xl p-4">
              <p class="font-medium">{{ thread.lastMessage || 'No message yet' }}</p>
              <p class="text-xs text-muted-foreground mt-1">{{ thread.lastMessageTime.toLocaleDateString() }}</p>
            </RouterLink>
          </template>
        </div>
      </div>
    </div>
    <div v-else class="container mx-auto px-4 py-20 text-center">
      <h1 class="text-2xl font-medium mb-4">Access Denied</h1>
      <RouterLink to="/login" class="text-accent">Login as Company</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import AppHeader from '@/components/AppHeader.vue';
import { apiClient } from '@/services/api';
import { asCompany, useSession } from '@/composables/useSession';
import type { Company, Thread } from '@/types/models';

const { currentUser, setCurrentUser } = useSession();
const company = ref<Company | null>(null);
const threads = ref<Thread[]>([]);
const tab = ref<'profile' | 'briefs'>('profile');

onMounted(async () => {
  company.value = asCompany(currentUser.value);
  if (!company.value) return;
  threads.value = await apiClient.getThreadsForCurrentUser();
});

async function saveCompany() {
  if (!company.value) return;
  company.value = await apiClient.updateCompanyProfile(company.value.id, company.value);
  setCurrentUser(company.value);
}
</script>
