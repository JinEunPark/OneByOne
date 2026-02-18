<template>
  <div class="min-h-screen bg-background">
    <AppHeader />
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-medium mb-6">For Companies</h1>
        <p class="text-xl text-muted-foreground mb-12">Discover talented university fashion designers and start meaningful collaborations.</p>

        <div class="space-y-8 text-muted-foreground">
          <p>1. Browse design portfolios</p>
          <p>2. Send collaboration briefs</p>
          <p>3. Collaborate directly</p>
        </div>

        <div class="pt-8">
          <RouterLink to="/signup?role=company" class="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground rounded-lg">
            Get started as a Company
          </RouterLink>
        </div>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
</script>
