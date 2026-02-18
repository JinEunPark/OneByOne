<template>
  <header class="sticky top-0 z-50 bg-card border-b border-border">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="text-xl font-medium text-foreground">Portfolio×Brief</RouterLink>

        <nav class="hidden md:flex items-center gap-8">
          <RouterLink to="/discover" class="text-sm text-foreground/80 hover:text-foreground">Discover</RouterLink>
          <RouterLink to="/for-companies" class="text-sm text-foreground/80 hover:text-foreground">For Companies</RouterLink>
          <RouterLink to="/for-designers" class="text-sm text-foreground/80 hover:text-foreground">For Designers</RouterLink>
        </nav>

        <div class="hidden md:flex items-center gap-3">
          <template v-if="currentUser">
            <RouterLink to="/messages" class="text-sm text-foreground/80 hover:text-foreground">Messages</RouterLink>
            <RouterLink to="/dashboard" class="px-4 py-2 text-sm bg-accent text-accent-foreground rounded-lg">Dashboard</RouterLink>
            <button class="px-3 py-2 text-sm border border-border rounded-lg" @click="handleLogout">Logout</button>
          </template>
          <template v-else>
            <RouterLink to="/login" class="text-sm text-foreground/80 hover:text-foreground">Login</RouterLink>
            <RouterLink to="/discover" class="px-4 py-2 text-sm bg-accent text-accent-foreground rounded-lg">Browse Designs</RouterLink>
          </template>
        </div>

        <button class="md:hidden p-2" @click="mobileMenuOpen = !mobileMenuOpen">
          {{ mobileMenuOpen ? '✕' : '☰' }}
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="md:hidden border-t border-border bg-card">
      <nav class="container mx-auto px-4 py-4 space-y-3">
        <RouterLink to="/discover" class="block py-2 text-sm text-foreground/80" @click="mobileMenuOpen = false">Discover</RouterLink>
        <RouterLink to="/for-companies" class="block py-2 text-sm text-foreground/80" @click="mobileMenuOpen = false">For Companies</RouterLink>
        <RouterLink to="/for-designers" class="block py-2 text-sm text-foreground/80" @click="mobileMenuOpen = false">For Designers</RouterLink>
        <div class="pt-3 border-t border-border space-y-2">
          <template v-if="currentUser">
            <RouterLink to="/messages" class="block py-2 text-sm text-foreground/80" @click="mobileMenuOpen = false">Messages</RouterLink>
            <RouterLink to="/dashboard" class="block w-full px-4 py-2 text-sm text-center bg-accent text-accent-foreground rounded-lg" @click="mobileMenuOpen = false">Dashboard</RouterLink>
            <button class="block w-full px-4 py-2 text-sm text-center border border-border rounded-lg" @click="handleLogout">Logout</button>
          </template>
          <template v-else>
            <RouterLink to="/login" class="block py-2 text-sm text-foreground/80" @click="mobileMenuOpen = false">Login</RouterLink>
            <RouterLink to="/discover" class="block w-full px-4 py-2 text-sm text-center bg-accent text-accent-foreground rounded-lg" @click="mobileMenuOpen = false">Browse Designs</RouterLink>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useSession } from '@/composables/useSession';

const mobileMenuOpen = ref(false);
const router = useRouter();
const { currentUser, logout } = useSession();

async function handleLogout() {
  await logout();
  mobileMenuOpen.value = false;
  await router.push('/');
}
</script>
