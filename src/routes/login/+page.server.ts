import type { PageServerLoadEvent } from "./$types";
import { redirect } from '@sveltejs/kit';
import { z } from 'zod';

const OidcLoginResponse = z.object({ auth_url: z.string(), txn: z.string() });
type OidcLoginResponse = z.infer<typeof OidcLoginResponse>;

export async function load({ cookies }: PageServerLoadEvent) {
  const res = await fetch('https://login.bvsr27.dev/auth/oidc/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ redirect_url: 'https://test.bvsr27.dev/callback' }),
  });
  const oidcLoginResponse = OidcLoginResponse.parse(await res.json());

  cookies.set('txn', oidcLoginResponse.txn);
  
  redirect(302, oidcLoginResponse.auth_url, { external: true });
}
