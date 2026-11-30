import 'server-only';
import { headers } from 'next/headers';
import createClient from 'openapi-fetch';
import type { paths } from '@/app/lib/api-schema';
import { getSessionToken } from '@/app/lib/session';

export const api = createClient<paths>({ baseUrl: process.env.API_URL });

api.use({
  async onRequest({ request }) {
    const token = await getSessionToken();
    if (token) {
      request.headers.set('Cookie', `__Host-sid=${token}`);
    }
    const secret = process.env.PROXY_SECRET;
    const clientIp = (await headers())
      .get('x-forwarded-for')
      ?.split(',')[0]
      .trim();
    if (secret && clientIp) {
      request.headers.set('X-Forwarded-For', clientIp);
      request.headers.set('X-Proxy-Secret', secret);
    }
    return request;
  },
});
