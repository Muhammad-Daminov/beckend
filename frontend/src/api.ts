import type { ApiResponse } from './types';

const API_ROOT = '/api/v1';
const NO_REFRESH_PATHS = ['/auth/signin', '/auth/refresh', '/auth/signout'];

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
  canRefresh = true,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(`${API_ROOT}${path}`, {
      ...init,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new Error('Serverga ulanib bo‘lmadi. Backend ishga tushganini tekshiring.');
  }

  if (response.status === 401 && canRefresh && !NO_REFRESH_PATHS.includes(path)) {
    const refreshed = await fetch(`${API_ROOT}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    }).catch(() => null);
    if (refreshed?.ok) return apiRequest<T>(path, init, false);
  }

  const result = (await response.json().catch(() => ({}))) as
    | ApiResponse<T>
    | { message?: string | string[] };
  if (!response.ok) {
    const message = 'message' in result
      ? Array.isArray(result.message)
        ? result.message.join(', ')
        : result.message
      : undefined;
    throw new Error(message || `So‘rov bajarilmadi (${response.status})`);
  }

  return (result as ApiResponse<T>).data;
}
