<template>
  <div class="min-h-screen bg-background">
    <AppHeader />
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-medium mb-6">For Designers</h1>
        <p class="text-xl text-muted-foreground mb-12">Share your portfolio works and connect with companies looking for collaboration.</p>

        <div class="space-y-8 text-muted-foreground">
          <p>1. Create your profile</p>
          <p>2. Upload your designs</p>
          <p>3. Receive collaboration briefs</p>
          <p>4. Chat and collaborate</p>
        </div>

        <div class="pt-8">
          <RouterLink to="/signup?role=designer" class="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground rounded-lg">
            Get started as a Designer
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
