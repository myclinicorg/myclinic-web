import 'server-only';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { cache } from 'react';
import { api } from '@/app/lib/api';
import { getSessionToken } from '@/app/lib/session';

export async function redirectToSessionExpired(): Promise<never> {
  const callbackUrl = (await headers()).get('x-callback-url');
  redirect(
    callbackUrl
      ? `/sessao-expirada?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : '/sessao-expirada',
  );
}

export const verifySession = cache(async () => {
  const token = await getSessionToken();
  if (!token) {
    redirect('/entrar');
  }
  return { isAuth: true };
});

export const getCurrentUser = cache(async () => {
  await verifySession();
  await connection();
  const { data, response } = await api.GET('/me');
  if (response.status === 401) {
    await redirectToSessionExpired();
  }
  if (!data) {
    throw new Error('Falha ao carregar o usuário.');
  }
  return data;
});

export const requireClinic = cache(async () => {
  const user = await getCurrentUser();
  if (!user.clinicId) {
    redirect('/painel/clinica');
  }
  return user;
});
