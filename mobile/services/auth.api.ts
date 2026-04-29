import { api } from './api';
import { encodeBase64 } from '../utils/base64';

interface LoginResponse {
  success: boolean;
  token: string;
}

interface AnonymousLoginResponse {
  success: boolean;
  token: string;
  user: { id: string; displayName: string };
}

function toBasicToken(username: string, password: string): string {
  return encodeBase64(`${username}:${password}`);
}

export async function adminLogin(username: string, password: string): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/admin/login', { username, password });
  return {
    ...response,
    token: response.token || toBasicToken(username, password)
  };
}

export async function anonymousLogin(deviceId?: string): Promise<AnonymousLoginResponse> {
  return api.post<AnonymousLoginResponse>('/auth/anonymous', { deviceId });
}