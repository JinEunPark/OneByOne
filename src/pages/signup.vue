<template>
  <main class="page">
    <section class="card">
      <h1>Create account</h1>

      <form class="form" @submit.prevent="handleSignup">
        <fieldset>
          <legend>I am a</legend>
          <div class="role-grid">
            <button type="button" :class="role === 'designer' ? 'active' : ''" @click="role = 'designer'">Designer</button>
            <button type="button" :class="role === 'company' ? 'active' : ''" @click="role = 'company'">Company</button>
          </div>
        </fieldset>

        <label><span>Email</span><input v-model="email" type="email" required /></label>
        <label><span>Password</span><input v-model="password" type="password" required /></label>
        <label><span>Confirm Password</span><input v-model="confirmPassword" type="password" required /></label>
        <label class="check"><input v-model="agreedToTerms" type="checkbox" /><span>I agree to the Terms of Service and Privacy Policy</span></label>

        <button type="submit" class="submit">Create account</button>
        <p>Already have an account? <RouterLink to="/login">Log in</RouterLink></p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute, RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const initialRole = (route.query.role as 'designer' | 'company') || 'designer';

const role = ref<'designer' | 'company'>(initialRole);
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const agreedToTerms = ref(false);

async function handleSignup() {
  if (password.value !== confirmPassword.value) return alert('Passwords do not match');
  if (!agreedToTerms.value) return alert('Please agree to the terms and privacy policy');
  const success = await authStore.signup(role.value, email.value, password.value);
  if (success) await router.push(role.value === 'designer' ? '/dashboard' : '/discover');
}
</script>

<style scoped>
.page {
  min-height: calc(100vh - 64px);
  display: grid;
  place-items: center;
  padding: 24px 16px;
}

.card {
  width: min(480px, 100%);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  padding: 20px;
}

h1,
p {
  margin: 0;
}

h1 {
  margin-bottom: 14px;
}

.form {
  display: grid;
  gap: 10px;
}

fieldset {
  margin: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 10px;
}

legend,
span {
  font-size: 13px;
  color: var(--color-text-muted);
}

.role-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.role-grid button {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  padding: 9px;
}

.role-grid .active {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

label {
  display: grid;
  gap: 6px;
}

input {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 9px 10px;
}

.check {
  grid-template-columns: auto 1fr;
  align-items: start;
}

.submit {
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
  padding: 9px 12px;
}

p {
  color: var(--color-text-muted);
  font-size: 14px;
}

a {
  color: var(--color-accent);
}
</style>
