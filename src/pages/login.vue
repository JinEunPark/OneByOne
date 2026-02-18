<template>
  <main class="page">
    <section class="card">
      <h1>Login</h1>

      <form class="form" @submit.prevent="handleLogin">
        <fieldset>
          <legend>Demo: Select user type</legend>
          <div class="toggle">
            <button type="button" :class="userType === 'designer' ? 'active' : ''" @click="userType = 'designer'">Designer</button>
            <button type="button" :class="userType === 'company' ? 'active' : ''" @click="userType = 'company'">Company</button>
          </div>
        </fieldset>

        <label><span>Email</span><input v-model="email" type="email" required /></label>
        <label><span>Password</span><input v-model="password" type="password" required /></label>

        <button type="submit" class="submit">Login</button>
        <p>Don't have an account? <RouterLink to="/signup">Create account</RouterLink></p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const userType = ref<'designer' | 'company'>('designer');
const email = ref('');
const password = ref('');

async function handleLogin() {
  const success = await authStore.login(userType.value, email.value, password.value);
  if (success) await router.push('/dashboard');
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
  width: min(460px, 100%);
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

legend {
  font-size: 12px;
  color: var(--color-text-muted);
}

.toggle {
  display: flex;
  gap: 8px;
}

.toggle button {
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 8px;
  background: var(--color-surface);
}

.toggle .active {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
}

label {
  display: grid;
  gap: 6px;
}

span {
  font-size: 13px;
  color: var(--color-text-muted);
}

input {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 9px 10px;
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
