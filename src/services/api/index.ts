import { mockApiClient } from './mockApi';
import { realApiClient } from './realApi';

const source = import.meta.env.VITE_API_SOURCE || 'mock';

export const apiClient = source === 'real' ? realApiClient : mockApiClient;
