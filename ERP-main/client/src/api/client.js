// Shared authenticated HTTP client for the ERP API.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
let accessToken = null;

export function setAccessToken(token) {
  accessToken = token;
}

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');

  let response = await fetch(`${API_URL}${path}`, { ...options, headers, credentials: 'include' });
  if (response.status === 401 && accessToken && !path.startsWith('/auth/')) {
    const refresh = await fetch(`${API_URL}/auth/refresh`, { method: 'POST', credentials: 'include' });
    if (refresh.ok) {
      const session = await refresh.json();
      setAccessToken(session.accessToken);
      headers.set('Authorization', `Bearer ${session.accessToken}`);
      response = await fetch(`${API_URL}${path}`, { ...options, headers, credentials: 'include' });
    }
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.error?.message || 'The request could not be completed.');
    error.status = response.status;
    error.code = body.error?.code;
    error.details = body.error?.details;
    throw error;
  }
  return body;
}
