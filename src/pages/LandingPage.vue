<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <section class="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-32">
      <div class="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
        <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-tight">
          Not a store.<br />A portfolio-to-collaboration platform.
        </h1>
        <p class="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore university fashion designers' works and send a brief to start collaboration.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4">
          <RouterLink to="/discover" class="px-8 py-3 bg-accent text-accent-foreground rounded-lg">Browse Designs</RouterLink>
          <RouterLink to="/signup?role=designer" class="px-8 py-3 border border-border rounded-lg">I'm a Designer</RouterLink>
          <RouterLink to="/signup?role=company" class="px-8 py-3 border border-border rounded-lg">I'm a Company</RouterLink>
        </div>
      </div>
    </section>

    <section class="container mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-card/50">
      <div class="max-w-7xl mx-auto">
        <div class="flex items-center justify-between mb-12">
          <h2 class="text-3xl md:text-4xl font-medium">Latest uploads</h2>
          <RouterLink to="/discover" class="text-sm text-accent">View all</RouterLink>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          <DesignCard v-for="design in latestDesigns" :key="design.id" :design="design" />
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import DesignCard from '@/components/DesignCard.vue';
import { apiClient } from '@/services/api';
import type { Design } from '@/types/models';

const latestDesigns = ref<Design[]>([]);

onMounted(async () => {
  const designs = await apiClient.getDesigns();
  latestDesigns.value = designs.slice(0, 8);
});
</script>
