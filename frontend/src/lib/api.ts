const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
}

export function setTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
}

export function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
}

export function setUser(user: object) {
  localStorage.setItem('user', JSON.stringify(user));
}

export function getUser<T>(): T | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem('user');
  return data ? JSON.parse(data) : null;
}

interface ApiWrapper<T> {
  status: number;
  message: string;
  data: T;
  errors?: string[];
}

export async function api<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const json = await res.json().catch(() => ({
    message: 'Erro desconhecido',
    data: null,
  }));

  if (!res.ok) {
    const msg =
      json.message ||
      (Array.isArray(json.errors) ? json.errors.join(', ') : null) ||
      `Erro ${res.status}`;
    throw new Error(msg);
  }

  if (json && typeof json === 'object' && 'data' in json) {
    return (json as ApiWrapper<T>).data;
  }

  return json as T;
}
