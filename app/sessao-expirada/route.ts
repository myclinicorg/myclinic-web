import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';
import { deleteSession } from '@/app/lib/session';

export async function GET(request: NextRequest) {
  await deleteSession();
  const callbackUrl = request.nextUrl.searchParams.get('callbackUrl');
  redirect(
    callbackUrl
      ? `/entrar?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : '/entrar',
  );
}
