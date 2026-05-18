// Auto-generated API client
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BASE_URL: string = (globalThis as any)['API_BASE_URL'] ?? '/api';

export interface RequestConfig {
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

async function request<T>(method: string, path: string, body?: unknown, config?: RequestConfig): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(config?.headers || {}),
  };

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    signal: config?.signal,
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export const api = {
  get:    <T>(path: string, config?: RequestConfig) => request<T>('GET', path, undefined, config),
  post:   <T>(path: string, body: unknown, config?: RequestConfig) => request<T>('POST', path, body, config),
  put:    <T>(path: string, body: unknown, config?: RequestConfig) => request<T>('PUT', path, body, config),
  patch:  <T>(path: string, body: unknown, config?: RequestConfig) => request<T>('PATCH', path, body, config),
  delete: <T>(path: string, config?: RequestConfig) => request<T>('DELETE', path, undefined, config),
};

export default api;
