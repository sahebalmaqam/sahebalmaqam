const DEFAULT_TIMEOUT_MS = 30_000;

export async function api<T = unknown>(
  method: string,
  path: string,
  body?: Record<string, unknown>,
  signal?: AbortSignal
): Promise<{ data?: T; error?: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
  try {
    const mergedSignal = signal
      ? AbortSignal.any([signal, controller.signal])
      : controller.signal;

    const opts: RequestInit = {
      method,
      headers: { 'Content-Type': 'application/json' },
      signal: mergedSignal,
    };
    if (body && method !== 'GET') opts.body = JSON.stringify(body);
    const res = await fetch(path, opts);
    const text = await res.text();
    let json: Record<string, unknown>;
    try {
      json = JSON.parse(text);
    } catch {
      return { error: 'استجابة غير صالحة من الخادم' };
    }
    if (!res.ok) return { error: (json.error as string) || (json.message as string) || 'خطأ في الاتصال' };
    return { data: json as T };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') return {};
    return { error: 'تعذر الاتصال بالخادم' };
  } finally {
    clearTimeout(timeout);
  }
}

export function get<T>(path: string, signal?: AbortSignal) {
  return api<T>('GET', path, undefined, signal);
}

export function post<T>(path: string, body: Record<string, unknown>, signal?: AbortSignal) {
  return api<T>('POST', path, body, signal);
}

export function put<T>(path: string, body: Record<string, unknown>, signal?: AbortSignal) {
  return api<T>('PUT', path, body, signal);
}

export function del<T>(path: string, body?: Record<string, unknown>, signal?: AbortSignal) {
  return api<T>('DELETE', path, body, signal);
}
