import { computed, reactive } from 'vue';
import type { Company, Designer } from '@/types/models';
import { apiPost } from '@/composables/apiClient';

interface AuthState {
  currentUser: Designer | Company | null;
}

const state = reactive<AuthState>({
  currentUser: null
});

const isLoggedIn = computed(() => state.currentUser !== null);
const userRole = computed(() => state.currentUser?.role ?? 'guest');
const isDesigner = computed(() => state.currentUser?.role === 'designer');
const isCompany = computed(() => state.currentUser?.role === 'company');

function extractAuthResponse(
  payload: { success?: boolean; user?: Designer | Company; data?: { user?: Designer | Company } } | null
) {
  if (!payload) return { success: false };
  if (payload.data?.user) return { success: payload.success ?? true, user: payload.data.user };
  if (payload.user) return { success: payload.success ?? true, user: payload.user };
  return { success: Boolean(payload.success) };
}

async function login(userType: 'designer' | 'company', email: string, password: string) {
  const data = await apiPost<{ success: boolean; user?: Designer | Company }>(
    '/auth/login',
    { userType, email, password },
    { unwrap: false }
  );

  const result = extractAuthResponse(data);
  if (result.success && result.user) {
    state.currentUser = result.user as Designer | Company;
    return true;
  }
  return false;
}

async function signup(role: 'designer' | 'company', email: string, password: string) {
  const data = await apiPost<{ success: boolean; user?: Designer | Company }>(
    '/auth/signup',
    { role, email, password },
    { unwrap: false }
  );

  const result = extractAuthResponse(data);
  if (result.success && result.user) {
    state.currentUser = result.user as Designer | Company;
    return true;
  }
  return false;
}

function logout() {
  state.currentUser = null;
}

export function useAuthStore() {
  return {
    get currentUser() {
      return state.currentUser;
    },
    set currentUser(value: Designer | Company | null) {
      state.currentUser = value;
    },
    get isLoggedIn() {
      return isLoggedIn.value;
    },
    get userRole() {
      return userRole.value;
    },
    get isDesigner() {
      return isDesigner.value;
    },
    get isCompany() {
      return isCompany.value;
    },
    login,
    signup,
    logout
  };
}
