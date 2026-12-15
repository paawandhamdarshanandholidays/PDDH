import { API_BASE_URL, LOCAL_API_BASE_URL } from '../config/api.config';

export function getApiBaseUrl(): string {
  const hostname = typeof window === 'undefined' ? '' : window.location.hostname;
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  if (isLocal) {
    return LOCAL_API_BASE_URL;
  }

  const configuredUrl = (globalThis as typeof globalThis & { PDDH_API_URL?: string }).PDDH_API_URL;
  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, '');
  }

  return API_BASE_URL;
}
