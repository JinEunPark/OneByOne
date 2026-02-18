<template>
  <header class="header">
    <div class="header__inner">
      <RouterLink to="/" class="logo" :class="{ 'link--active': isActive('/', true) }">Portfolio×Brief</RouterLink>

      <nav class="nav nav--desktop">
        <RouterLink to="/discover" :class="{ 'link--active': isActive('/discover') }">Discover</RouterLink>
        <RouterLink to="/for-companies" :class="{ 'link--active': isActive('/for-companies') }">For Companies</RouterLink>
        <RouterLink to="/for-designers" :class="{ 'link--active': isActive('/for-designers') }">For Designers</RouterLink>
      </nav>

      <div class="actions actions--desktop">
        <template v-if="authStore.isLoggedIn">
          <RouterLink to="/messages" :class="{ 'link--active': isActive('/messages') }">Messages</RouterLink>
          <RouterLink to="/dashboard" class="btn btn--accent" :class="{ 'btn--active': isActive('/dashboard') }">Dashboard</RouterLink>
        </template>
        <template v-else>
          <RouterLink to="/login" :class="{ 'link--active': isActive('/login') }">Login</RouterLink>
          <RouterLink to="/discover" class="btn btn--accent" :class="{ 'btn--active': isActive('/discover') }">Browse Designs</RouterLink>
        </template>
      </div>

      <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen">
        <component :is="mobileMenuOpen ? XIcon : MenuIcon" class="icon" />
      </button>
    </div>

    <nav v-if="mobileMenuOpen" class="nav nav--mobile">
      <RouterLink to="/discover" :class="{ 'link--active': isActive('/discover') }" @click="mobileMenuOpen = false">Discover</RouterLink>
      <RouterLink to="/for-companies" :class="{ 'link--active': isActive('/for-companies') }" @click="mobileMenuOpen = false">For Companies</RouterLink>
      <RouterLink to="/for-designers" :class="{ 'link--active': isActive('/for-designers') }" @click="mobileMenuOpen = false">For Designers</RouterLink>
      <template v-if="authStore.isLoggedIn">
        <RouterLink to="/messages" :class="{ 'link--active': isActive('/messages') }" @click="mobileMenuOpen = false">Messages</RouterLink>
        <RouterLink to="/dashboard" class="btn btn--accent" :class="{ 'btn--active': isActive('/dashboard') }" @click="mobileMenuOpen = false">Dashboard</RouterLink>
      </template>
      <template v-else>
        <RouterLink to="/login" :class="{ 'link--active': isActive('/login') }" @click="mobileMenuOpen = false">Login</RouterLink>
        <RouterLink to="/discover" class="btn btn--accent" :class="{ 'btn--active': isActive('/discover') }" @click="mobileMenuOpen = false">Browse Designs</RouterLink>
      </template>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { Menu as MenuIcon, X as XIcon } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const route = useRoute();
const mobileMenuOpen = ref(false);

function isActive(path: string, exact = false) {
  return exact ? route.path === path : route.path.startsWith(path);
}
</script>

<style scoped>
.header {
  --header-bg: color-mix(in srgb, var(--color-surface) 94%, white);
  position: sticky;
  top: 0;
  z-index: 30;
  border-bottom: 1px solid var(--color-border);
  background: var(--header-bg);
  backdrop-filter: blur(8px);
}

.header__inner {
  width: min(100% - 32px, var(--container));
  height: 64px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.logo {
  font-weight: 700;
}

.nav,
.actions {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 14px;
}

.nav a,
.actions a {
  color: var(--color-text-muted);
}

.link--active {
  color: var(--color-accent) !important;
  font-weight: 700;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
}

.btn--accent {
  background: var(--color-accent);
  color: var(--color-accent-contrast) !important;
}

.btn--active {
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-accent) 35%, white);
}

.mobile-toggle {
  display: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  width: 36px;
  height: 36px;
}

.icon {
  width: 16px;
  height: 16px;
}

.nav--mobile {
  display: none;
  width: min(100% - 32px, var(--container));
  margin: 0 auto 12px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

@media (max-width: 900px) {
  .nav--desktop,
  .actions--desktop {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .nav--mobile {
    display: flex;
  }
}
</style>
