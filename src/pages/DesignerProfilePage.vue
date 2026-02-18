<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <div v-if="designer" class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <RouterLink to="/discover" class="inline-flex items-center gap-2 text-sm text-muted-foreground mb-8">Back to Discover</RouterLink>

      <div class="max-w-4xl mb-12">
        <div class="flex items-start gap-6 mb-6">
          <div class="w-24 h-24 rounded-full bg-muted overflow-hidden flex-shrink-0">
            <img v-if="designer.avatar" :src="designer.avatar" :alt="designer.name" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-3xl text-muted-foreground">{{ designer.name.charAt(0) }}</div>
          </div>

          <div class="flex-1">
            <h1 class="text-3xl font-medium mb-2">{{ designer.name }}</h1>
            <p v-if="designer.school" class="text-muted-foreground mb-3">{{ designer.school }}</p>
            <p v-if="designer.bio" class="text-foreground/80">{{ designer.bio }}</p>
            <div v-if="designer.availabilityStatus" class="mt-4"><Chips variant="collaboration" /></div>
          </div>
        </div>
      </div>

      <div class="max-w-4xl mb-12">
        <AvailabilityCard :designer="designer" />
      </div>

      <div class="mb-12">
        <h2 class="text-2xl font-medium mb-6">Designs by {{ designer.name }}</h2>
        <div v-if="designs.length" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          <DesignCard v-for="design in designs" :key="design.id" :design="design" />
        </div>
        <div v-else class="text-center py-12 bg-card border border-border rounded-xl">
          <p class="text-muted-foreground">No public designs yet</p>
        </div>
      </div>
    </div>

    <div v-else class="container mx-auto px-4 py-20 text-center">
      <h1 class="text-2xl font-medium mb-4">Designer not found</h1>
      <RouterLink to="/discover" class="text-accent">Back to Discover</RouterLink>
    </div>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import Chips from '@/components/Chips.vue';
import DesignCard from '@/components/DesignCard.vue';
import AvailabilityCard from '@/components/AvailabilityCard.vue';
import { apiClient } from '@/services/api';
import type { Design, Designer } from '@/types/models';

const route = useRoute();
const designer = ref<Designer | null>(null);
const designs = ref<Design[]>([]);

onMounted(async () => {
  const id = route.params.id as string;
  designer.value = await apiClient.getDesignerById(id);
  if (designer.value) {
    designs.value = await apiClient.getDesignsByDesigner(designer.value.id);
  }
});
</script>
