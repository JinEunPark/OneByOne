import { computed, ref } from 'vue';
import { apiClient } from '@/services/api';
import type { Company, Designer, User } from '@/types/models';

const currentUser = ref<User | null>(null);
const isHydrating = ref(false);

export function useSession() {
  const isLoggedIn = computed(() => !!currentUser.value);

  async function hydrateSession() {
    isHydrating.value = true;
    try {
      currentUser.value = await apiClient.getCurrentUser();
    } finally {
      isHydrating.value = false;
    }
  }

  async function login(role: 'designer' | 'company', email?: string, password?: string) {
    currentUser.value = await apiClient.login({ role, email, password });
    return currentUser.value;
  }

  async function signup(role: 'designer' | 'company', email: string, password: string) {
    currentUser.value = await apiClient.signup({ role, email, password });
    return currentUser.value;
  }

  async function logout() {
    await apiClient.logout();
    currentUser.value = null;
  }

  function setCurrentUser(user: User | null) {
    currentUser.value = user;
  }

  const isDesigner = computed(() => currentUser.value?.role === 'designer');
  const isCompany = computed(() => currentUser.value?.role === 'company');

  return {
    currentUser,
    isHydrating,
    isLoggedIn,
    isDesigner,
    isCompany,
    hydrateSession,
    login,
    signup,
    logout,
    setCurrentUser
  };
}

export function asDesigner(user: User | null): Designer | null {
  return user?.role === 'designer' ? (user as Designer) : null;
}

export function asCompany(user: User | null): Company | null {
  return user?.role === 'company' ? (user as Company) : null;
}
