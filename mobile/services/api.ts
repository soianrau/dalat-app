import Constants from 'expo-constants';

const fallbackBase = 'https://api.dine.vn';

function getBaseUrl(): string {
  const extra = Constants.expoConfig?.extra as { apiBaseUrl?: string } | undefined;
  return extra?.apiBaseUrl || fallbackBase;
}

const BASE_URL = getBaseUrl();

async function request<T>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  path: string,
  options?: { body?: unknown; token?: string | null; basicToken?: string | null }
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  if (options?.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  if (options?.basicToken) {
    headers.Authorization = `Basic ${options.basicToken}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: options?.body ? JSON.stringify(options.body) : undefined
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error((payload as { error?: string }).error || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string, token?: string | null) => request<T>('GET', path, { token }),
  post: <T>(path: string, body: unknown, token?: string | null) => request<T>('POST', path, { body, token }),
  put: <T>(path: string, body: unknown, token?: string | null) => request<T>('PUT', path, { body, token }),
  del: <T>(path: string, token?: string | null) => request<T>('DELETE', path, { token }),
  postBasic: <T>(path: string, body: unknown, basicToken?: string | null) =>
    request<T>('POST', path, { body, basicToken })
};