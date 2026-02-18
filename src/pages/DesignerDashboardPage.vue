<template>
  <div class="min-h-screen bg-background">
    <AppHeader />
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12" v-if="designer">
      <h1 class="text-3xl font-medium mb-8">Dashboard</h1>

      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <nav class="bg-card border border-border rounded-xl overflow-hidden">
            <button class="w-full px-6 py-3 text-left" :class="tab === 'profile' ? 'bg-accent text-accent-foreground' : ''" @click="tab = 'profile'">My Profile</button>
            <button class="w-full px-6 py-3 text-left border-t border-border" :class="tab === 'designs' ? 'bg-accent text-accent-foreground' : ''" @click="tab = 'designs'">My Designs</button>
            <button class="w-full px-6 py-3 text-left border-t border-border" :class="tab === 'inbox' ? 'bg-accent text-accent-foreground' : ''" @click="tab = 'inbox'">Inbox</button>
          </nav>
        </aside>

        <div class="flex-1 space-y-6">
          <template v-if="tab === 'profile'">
            <AvailabilityCard :designer="designer" :editable="true" @update="saveDesigner" />
            <div class="bg-card border border-border rounded-xl p-6 space-y-4">
              <input v-model="designer.name" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background" />
              <input v-model="designer.school" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background" />
              <textarea v-model="designer.bio" rows="3" class="w-full px-4 py-2 border border-border rounded-lg bg-input-background resize-none" />
              <button class="px-6 py-2 bg-accent text-accent-foreground rounded-lg" @click="saveDesigner(designer)">Save Changes</button>
            </div>
          </template>

          <template v-if="tab === 'designs'">
            <div v-for="design in myDesigns" :key="design.id" class="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
              <img :src="design.images[0]" :alt="design.title" class="w-20 h-24 object-cover rounded-lg" />
              <div class="flex-1">
                <h3 class="font-medium">{{ design.title }}</h3>
                <p class="text-sm text-muted-foreground">{{ design.category }}</p>
              </div>
              <button class="p-2 border border-border rounded-lg" @click="toggleVisibility(design)">{{ design.isPublic ? 'Public' : 'Private' }}</button>
            </div>
          </template>

          <template v-if="tab === 'inbox'">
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
      <RouterLink to="/login" class="text-accent">Login as Designer</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import AppHeader from '@/components/AppHeader.vue';
import AvailabilityCard from '@/components/AvailabilityCard.vue';
import { apiClient } from '@/services/api';
import { asDesigner, useSession } from '@/composables/useSession';
import type { Design, Designer, Thread } from '@/types/models';

const { currentUser, setCurrentUser } = useSession();
const designer = ref<Designer | null>(null);
const myDesigns = ref<Design[]>([]);
const threads = ref<Thread[]>([]);
const tab = ref<'profile' | 'designs' | 'inbox'>('profile');

onMounted(async () => {
  designer.value = asDesigner(currentUser.value);
  if (!designer.value) return;

  myDesigns.value = await apiClient.getDesignsByDesigner(designer.value.id, true);
  threads.value = await apiClient.getThreadsForCurrentUser();
});

async function saveDesigner(payload: Partial<Designer>) {
  if (!designer.value) return;
  designer.value = await apiClient.updateDesignerProfile(designer.value.id, payload);
  setCurrentUser(designer.value);
}

async function toggleVisibility(design: Design) {
  const updated = await apiClient.updateDesign(design.id, { isPublic: !design.isPublic });
  const index = myDesigns.value.findIndex((item) => item.id === design.id);
  if (index >= 0) myDesigns.value[index] = updated;
}
</script>
