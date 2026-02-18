import type { ApiClient, LoginInput, SendBriefInput, SignupInput } from './types';
import type { Brief, Company, Design, DesignFilters, Designer, Message, Thread, User } from '@/types/models';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    ...init
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const realApiClient: ApiClient = {
  getCurrentUser: () => request<User | null>('/auth/me'),
  login: (input: LoginInput) => request<User>('/auth/login', { method: 'POST', body: JSON.stringify(input) }),
  signup: (input: SignupInput) => request<User>('/auth/signup', { method: 'POST', body: JSON.stringify(input) }),
  logout: () => request<void>('/auth/logout', { method: 'POST' }),

  getDesigns: (filters?: DesignFilters) => request<Design[]>('/designs', { method: 'POST', body: JSON.stringify(filters ?? {}) }),
  getDesignById: (id: string) => request<Design | null>(`/designs/${id}`),
  getDesignerById: (id: string) => request<Designer | null>(`/designers/${id}`),
  getDesignsByDesigner: (designerId: string, includePrivate?: boolean) =>
    request<Design[]>(`/designers/${designerId}/designs?includePrivate=${includePrivate ? '1' : '0'}`),

  getThreadsForCurrentUser: () => request<Thread[]>('/messages/threads'),
  getThreadById: (id: string) => request<Thread | null>(`/messages/threads/${id}`),
  getMessagesByThread: (threadId: string) => request<Message[]>(`/messages/threads/${threadId}/messages`),
  sendMessage: (threadId: string, content: string) =>
    request<Message>(`/messages/threads/${threadId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content })
    }),
  sendBrief: (input: SendBriefInput) => request<{ brief: Brief; threadId: string }>('/briefs', { method: 'POST', body: JSON.stringify(input) }),

  updateDesignerProfile: (id: string, updates: Partial<Designer>) =>
    request<Designer>(`/designers/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  updateCompanyProfile: (id: string, updates: Partial<Company>) =>
    request<Company>(`/companies/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  updateDesign: (id: string, updates: Partial<Design>) =>
    request<Design>(`/designs/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  getUserById: (id: string) => request<User | null>(`/users/${id}`)
};
