<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div class="max-w-md mx-auto">
        <h1 class="text-3xl md:text-4xl font-medium text-center mb-8">Login</h1>

        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div class="p-4 bg-muted/50 rounded-lg space-y-2">
            <label class="block text-xs text-muted-foreground">Demo: Select user type</label>
            <div class="flex gap-2">
              <button type="button" class="flex-1 px-3 py-2 text-sm rounded-lg" :class="role === 'designer' ? 'bg-accent text-accent-foreground' : 'bg-card border border-border'" @click="role = 'designer'">Designer</button>
              <button type="button" class="flex-1 px-3 py-2 text-sm rounded-lg" :class="role === 'company' ? 'bg-accent text-accent-foreground' : 'bg-card border border-border'" @click="role = 'company'">Company</button>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Email</label>
            <input v-model="email" type="email" required class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium">Password</label>
            <input v-model="password" type="password" required class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
          </div>

          <button type="submit" class="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg">Login</button>
          <p class="text-center text-sm text-muted-foreground">Don't have an account? <RouterLink to="/signup" class="text-accent">Create account</RouterLink></p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import { useSession } from '@/composables/useSession';

const router = useRouter();
const { login } = useSession();

const role = ref<'designer' | 'company'>('designer');
const email = ref('');
const password = ref('');

async function handleSubmit() {
  await login(role.value, email.value, password.value);
  await router.push('/dashboard');
}
</script>
