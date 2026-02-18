<template>
  <main class="dash-page">
    <section v-if="!authStore.isLoggedIn" class="empty">
      <h1>Please login</h1>
      <RouterLink to="/login">Login</RouterLink>
    </section>

    <DesignerDashboard v-else-if="authStore.isDesigner" />
    <CompanyDashboard v-else-if="authStore.isCompany" />
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import DesignerDashboard from '@/components/DesignerDashboard.vue';
import CompanyDashboard from '@/components/CompanyDashboard.vue';

const authStore = useAuthStore();
</script>

<style scoped>
.empty {
  min-height: calc(100vh - 64px);
  display: grid;
  place-items: center;
  gap: 8px;
}

h1 {
  margin: 0;
}

a {
  color: var(--color-accent);
}
</style>
