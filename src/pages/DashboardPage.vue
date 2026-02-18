<template>
  <DesignerDashboardPage v-if="currentUser?.role === 'designer'" />
  <CompanyDashboardPage v-else-if="currentUser?.role === 'company'" />
  <div v-else class="min-h-screen bg-background">
    <AppHeader />
    <div class="container mx-auto px-4 py-20 text-center">
      <h1 class="text-2xl font-medium mb-4">Please login</h1>
      <RouterLink to="/login" class="text-accent">Login</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import DesignerDashboardPage from './DesignerDashboardPage.vue';
import CompanyDashboardPage from './CompanyDashboardPage.vue';
import { useSession } from '@/composables/useSession';

const { currentUser } = useSession();
</script>
