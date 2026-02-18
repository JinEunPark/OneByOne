import {
  getDesignById,
  getDesignerById,
  getDesigns,
  getMessagesByThread,
  getThreads,
  mockDesigns,
  mockCompanies,
  mockDesigners
} from '@/mocks/mockData';
import type { Company, Designer, Design, Message, Thread } from '@/types/models';

type HttpMethod = 'GET' | 'POST';
type QueryParams = Record<string, string | number | boolean | undefined>;
type ApiResponse<T> = T;
type ApiEnvelope<T> = {
  success?: boolean;
  data?: T;
  result?: T;
  items?: T;
  message?: string;
  error?: string;
};

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const API_PATH_PREFIX = (import.meta.env.VITE_API_PATH_PREFIX || '').replace(/\/$/, '');

function buildUrl(path: string, params?: QueryParams): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const prefixedPath = API_PATH_PREFIX ? `${API_PATH_PREFIX}${normalizedPath}` : normalizedPath;
  const url = API_BASE_URL ? `${API_BASE_URL}${prefixedPath}` : prefixedPath;

  if (!params) return url;

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    searchParams.set(key, String(value));
  });

  const queryString = searchParams.toString();
  return queryString ? `${url}?${queryString}` : url;
}

async function request<T>(
  method: HttpMethod,
  path: string,
  options?: {
    params?: QueryParams;
    body?: Record<string, unknown>;
    unwrap?: boolean;
  }
): Promise<ApiResponse<T>> {
  const unwrap = options?.unwrap ?? true;
  if (!API_BASE_URL) {
    const mockData = await mockRequest<T>(method, path, options);
    return unwrap ? unwrapResponse<T>(mockData) : mockData;
  }

  const url = buildUrl(path, options?.params);

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: method === 'POST' ? JSON.stringify(options?.body ?? {}) : undefined
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const json = (await response.json()) as ApiResponse<T>;
    return unwrap ? unwrapResponse<T>(json) : json;
  } catch {
    const mockData = await mockRequest<T>(method, path, options);
    return unwrap ? unwrapResponse<T>(mockData) : mockData;
  }
}

function normalizePath(path: string): string {
  return path.startsWith('/') ? path : `/${path}`;
}

function parseBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value === 'true';
  return false;
}

function mockRequest<T>(
  method: HttpMethod,
  path: string,
  options?: {
    params?: QueryParams;
    body?: Record<string, unknown>;
    unwrap?: boolean;
  }
): Promise<ApiResponse<T>> {
  const normalizedPath = normalizePath(path);

  if (method === 'GET' && normalizedPath === '/designs') {
    const filters = options?.params || {};
    const data = getDesigns({
      category: filters.category as string | undefined,
      styleTag: filters.styleTag as string | undefined,
      outputPurpose: filters.outputPurpose as string | undefined,
      search: filters.search as string | undefined,
      designerId: filters.designerId as string | undefined,
      openOnly: parseBoolean(filters.openOnly)
    });
    return Promise.resolve(data as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath === '/designers') {
    return Promise.resolve(mockDesigners as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath === '/companies') {
    return Promise.resolve(mockCompanies as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath.startsWith('/designs/')) {
    const id = normalizedPath.split('/')[2];
    const data = getDesignById(id) || null;
    return Promise.resolve(data as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath.startsWith('/designers/')) {
    const id = normalizedPath.split('/')[2];
    const data = getDesignerById(id) || null;
    return Promise.resolve(data as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath.startsWith('/companies/')) {
    const id = normalizedPath.split('/')[2];
    const data = mockCompanies.find((company) => company.id === id) || null;
    return Promise.resolve(data as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath === '/threads') {
    const userId = options?.params?.userId as string | undefined;
    const data = getThreads(userId);
    return Promise.resolve(data as ApiResponse<T>);
  }

  if (method === 'GET' && normalizedPath.startsWith('/messages/')) {
    const threadId = normalizedPath.split('/')[2];
    const data = getMessagesByThread(threadId);
    return Promise.resolve(data as ApiResponse<T>);
  }

  if (method === 'POST' && normalizedPath === '/auth/login') {
    const userType = options?.body?.userType as string | undefined;
    if (userType === 'designer') return Promise.resolve({ success: true, user: mockDesigners[0] } as ApiResponse<T>);
    if (userType === 'company') return Promise.resolve({ success: true, user: mockCompanies[0] } as ApiResponse<T>);
    return Promise.resolve({ success: false } as ApiResponse<T>);
  }

  if (method === 'POST' && normalizedPath === '/auth/signup') {
    const role = options?.body?.role as string | undefined;
    if (role === 'designer') return Promise.resolve({ success: true, user: mockDesigners[0] } as ApiResponse<T>);
    if (role === 'company') return Promise.resolve({ success: true, user: mockCompanies[0] } as ApiResponse<T>);
    return Promise.resolve({ success: false } as ApiResponse<T>);
  }

  if (method === 'POST' && normalizedPath === '/messages/send') {
    return Promise.resolve({ success: true } as ApiResponse<T>);
  }

  if (method === 'POST' && normalizedPath === '/briefs/send') {
    return Promise.resolve({ success: true } as ApiResponse<T>);
  }

  if (method === 'POST' && normalizedPath === '/designs') {
    const now = Date.now();
    const body = options?.body ?? {};
    const created: Design = {
      id: `design${now}`,
      designerId: String(body.designerId || ''),
      title: String(body.title || ''),
      category: (body.category as Design['category']) || 'Other',
      tags: Array.isArray(body.tags) ? (body.tags as string[]) : [],
      styleTags: Array.isArray(body.styleTags) ? (body.styleTags as string[]) : [],
      outputPurpose: Array.isArray(body.outputPurpose) ? (body.outputPurpose as string[]) : [],
      year: Number(body.year) || new Date().getFullYear(),
      images: Array.isArray(body.images) ? (body.images as string[]) : [],
      concept: body.concept ? String(body.concept) : undefined,
      materials: body.materials ? String(body.materials) : undefined,
      construction: body.construction ? String(body.construction) : undefined,
      silhouette: body.silhouette ? String(body.silhouette) : undefined,
      isPublic: Boolean(body.isPublic)
    };

    mockDesigns.unshift(created);
    return Promise.resolve(created as ApiResponse<T>);
  }

  return Promise.reject(new Error(`No mock handler for ${method} ${normalizedPath}`));
}

function unwrapResponse<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (!payload || typeof payload !== 'object') return payload;
  const envelope = payload as ApiEnvelope<T>;
  if (envelope.success === false) {
    throw new Error(envelope.message || envelope.error || 'API request failed');
  }
  if (envelope.data !== undefined) return envelope.data;
  if (envelope.result !== undefined) return envelope.result;
  if (envelope.items !== undefined) return envelope.items;
  return payload;
}

export async function apiGet<T>(path: string, params?: QueryParams): Promise<ApiResponse<T>> {
  return request<T>('GET', path, { params, unwrap: true });
}

export async function apiPost<T>(
  path: string,
  body?: Record<string, unknown>,
  options?: { unwrap?: boolean }
): Promise<ApiResponse<T>> {
  return request<T>('POST', path, { body, unwrap: options?.unwrap ?? true });
}

export type { Company, Designer, Design, Message, Thread };
