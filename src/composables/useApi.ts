import { apiGet, apiPost } from '@/composables/apiClient';
import type { Company, Design, Designer, Message, Thread } from '@/types/models';

type DesignFilters = Record<string, string | boolean | undefined>;

function toDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }
  return undefined;
}

function normalizeDesign(input: Design): Design {
  return {
    ...input,
    year: typeof input.year === 'string' ? Number(input.year) : input.year,
    images: Array.isArray(input.images) ? input.images : [],
    tags: Array.isArray(input.tags) ? input.tags : [],
    styleTags: Array.isArray(input.styleTags) ? input.styleTags : [],
    outputPurpose: Array.isArray(input.outputPurpose) ? input.outputPurpose : [],
    isPublic: Boolean(input.isPublic)
  };
}

function normalizeDesigner(input: Designer): Designer {
  return {
    ...input,
    capabilities: Array.isArray(input.capabilities) ? input.capabilities : [],
    preferredTypes: Array.isArray(input.preferredTypes) ? input.preferredTypes : [],
    availabilityStatus: Boolean(input.availabilityStatus)
  };
}

function normalizeCompany(input: Company): Company {
  return { ...input };
}

function normalizeThread(input: Thread): Thread {
  return {
    ...input,
    lastMessageTime: toDate(input.lastMessageTime) || new Date(),
    unread: Boolean(input.unread)
  };
}

function normalizeMessage(input: Message): Message {
  return {
    ...input,
    timestamp: toDate(input.timestamp) || new Date()
  };
}

function extractArray<T>(input: unknown, key: string): T[] {
  if (Array.isArray(input)) return input as T[];
  if (input && typeof input === 'object' && key in (input as Record<string, unknown>)) {
    const value = (input as Record<string, unknown>)[key];
    return Array.isArray(value) ? (value as T[]) : [];
  }
  return [];
}

function extractObject<T>(input: unknown, key: string): T | null {
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    if (key in (input as Record<string, unknown>)) return (input as Record<string, unknown>)[key] as T;
  }
  if (Array.isArray(input)) return null;
  return (input as T) ?? null;
}

export async function useDesigns(filters?: DesignFilters) {
  const data = await apiGet<Design[] | { designs: Design[] }>('/designs', filters);
  return extractArray<Design>(data, 'designs').map(normalizeDesign);
}

export async function useDesignDetail(id: string) {
  const data = await apiGet<Design | { design: Design } | null>(`/designs/${id}`);
  const design = extractObject<Design>(data, 'design');
  return design ? normalizeDesign(design) : null;
}

export async function useDesignerProfile(id: string) {
  const data = await apiGet<Designer | { designer: Designer } | null>(`/designers/${id}`);
  const designer = extractObject<Designer>(data, 'designer');
  return designer ? normalizeDesigner(designer) : null;
}

export async function useDesigners() {
  const data = await apiGet<Designer[] | { designers: Designer[] }>('/designers');
  return extractArray<Designer>(data, 'designers').map(normalizeDesigner);
}

export async function useCompanies() {
  const data = await apiGet<Company[] | { companies: Company[] }>('/companies');
  return extractArray<Company>(data, 'companies').map(normalizeCompany);
}

export async function useCompanyProfile(id: string) {
  const data = await apiGet<Company | { company: Company } | null>(`/companies/${id}`);
  const company = extractObject<Company>(data, 'company');
  return company ? normalizeCompany(company) : null;
}

export async function useThreads(userId: string) {
  const data = await apiGet<Thread[] | { threads: Thread[] }>('/threads', { userId });
  return extractArray<Thread>(data, 'threads').map(normalizeThread);
}

export async function useMessages(threadId: string) {
  const data = await apiGet<Message[] | { messages: Message[] }>(`/messages/${threadId}`);
  return extractArray<Message>(data, 'messages').map(normalizeMessage);
}

export async function sendMessage(threadId: string, senderId: string, content: string) {
  return apiPost('/messages/send', { threadId, senderId, content });
}

export async function sendBrief(briefData: Record<string, unknown>) {
  return apiPost('/briefs/send', briefData);
}

export async function createDesign(designData: {
  designerId: string;
  title: string;
  category: Design['category'];
  tags: string[];
  styleTags: string[];
  outputPurpose: string[];
  year: number;
  images: string[];
  concept?: string;
  materials?: string;
  construction?: string;
  silhouette?: string;
  isPublic: boolean;
}) {
  const data = await apiPost<Design>('/designs', designData);
  return normalizeDesign(data);
}
