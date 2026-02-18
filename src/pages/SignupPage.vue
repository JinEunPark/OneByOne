<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div class="max-w-md mx-auto">
        <h1 class="text-3xl md:text-4xl font-medium text-center mb-8">Create account</h1>

        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div class="space-y-3">
            <label class="block text-sm font-medium">I am a</label>
            <div class="grid grid-cols-2 gap-3">
              <button type="button" class="p-4 rounded-xl border-2 text-left" :class="role === 'designer' ? 'border-accent bg-accent/5' : 'border-border'" @click="role = 'designer'">Designer</button>
              <button type="button" class="p-4 rounded-xl border-2 text-left" :class="role === 'company' ? 'border-accent bg-accent/5' : 'border-border'" @click="role = 'company'">Company</button>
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

          <div class="space-y-2">
            <label class="block text-sm font-medium">Confirm Password</label>
            <input v-model="confirmPassword" type="password" required class="w-full px-4 py-3 border border-border rounded-lg bg-input-background" />
          </div>

          <label class="flex items-start gap-3 cursor-pointer">
            <input v-model="agreedToTerms" type="checkbox" class="mt-1 w-4 h-4" />
            <span class="text-sm text-muted-foreground">I agree to the Terms of Service and Privacy Policy.</span>
          </label>

          <button type="submit" class="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg">Create account</button>
          <p class="text-center text-sm text-muted-foreground">Already have an account? <RouterLink to="/login" class="text-accent">Log in</RouterLink></p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import { useSession } from '@/composables/useSession';

const route = useRoute();
const router = useRouter();
const { signup } = useSession();

const role = ref<'designer' | 'company'>('designer');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const agreedToTerms = ref(false);

onMounted(() => {
  const routeRole = route.query.role;
  if (routeRole === 'designer' || routeRole === 'company') {
    role.value = routeRole;
  }
});

async function handleSubmit() {
  if (password.value !== confirmPassword.value) {
    alert('Passwords do not match');
    return;
  }
  if (!agreedToTerms.value) {
    alert('Please agree to the terms and privacy policy');
    return;
  }

  await signup(role.value, email.value, password.value);
  await router.push(role.value === 'designer' ? '/dashboard' : '/discover');
}
</script>
