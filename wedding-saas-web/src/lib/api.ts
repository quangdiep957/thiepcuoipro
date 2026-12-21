function normalizeUrl(raw: string | undefined, fallback: string) {
  const val = (raw || '').trim();
  if (!val) return fallback;
  const withProto = /^https?:\/\//i.test(val) ? val : `https://${val}`;
  return withProto.replace(/\/+$/, '');
}

const DEFAULT_API_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://thiepcuoipro-api.onrender.com'
    : 'http://localhost:4000';

const DEFAULT_SITE_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://thiepcuoipro-web.onrender.com'
    : 'http://localhost:3000';

export const API_URL = normalizeUrl(process.env.NEXT_PUBLIC_API_URL, DEFAULT_API_URL);

export const SITE_URL = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL);

export const BRAND_NAME =
  process.env.NEXT_PUBLIC_BRAND_NAME || 'ThiepCuoiPro';

export const BRAND_DOMAIN =
  process.env.NEXT_PUBLIC_BRAND_DOMAIN || 'thiepcuoipro.vn';

const TOKEN_KEY = 'thiepcuoipro_token';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  errors?: Array<{ path: string; message: string }>;

  constructor(message: string, status: number, errors?: Array<{ path: string; message: string }>) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token, headers, ...rest } = options;
  const authToken = token !== undefined ? token : getToken();

  const finalHeaders: Record<string, string> = {
    ...(headers as Record<string, string>),
  };

  if (!(rest.body instanceof FormData) && !finalHeaders['Content-Type']) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  if (authToken) {
    finalHeaders.Authorization = `Bearer ${authToken}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: finalHeaders,
    cache: 'no-store',
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    throw new ApiError(
      data?.message || `Lỗi kết nối (${res.status})`,
      res.status,
      data?.errors
    );
  }

  return data as T;
}

export async function uploadMediaFile(file: File, weddingId: number, type: 'image' | 'audio' = 'image') {
  const form = new FormData();
  form.append('file', file);
  form.append('weddingId', String(weddingId));

  const endpoint = type === 'audio' ? '/api/media/upload-audio' : '/api/media/upload';
  const result = await apiFetch<{ url: string }>(endpoint, {
    method: 'POST',
    body: form,
  });
  return result.url;
}

export async function uploadTemplateThumbnail(file: File, templateId: number) {
  const form = new FormData();
  form.append('file', file);
  form.append('targetType', 'template');
  form.append('templateId', String(templateId));

  const result = await apiFetch<{ url: string }>('/api/media/upload', {
    method: 'POST',
    body: form,
  });
  return result.url;
}
