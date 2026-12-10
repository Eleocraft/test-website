import type { PageServerLoadEvent } from "./$types";

import { z } from 'zod';

const OidcCallbackResponse = z.object({ token: z.string() });
type OidcCallbackResponse = z.infer<typeof OidcCallbackResponse>;

export async function load({ url, cookies }: PageServerLoadEvent) {
  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code");
  const txn = cookies.get('txn');

  const res = await fetch('https://login.bvsr27.dev/auth/oidc/callback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ state, code, txn }),
  });
  
  const oidcCallbackResponse = OidcCallbackResponse.parse(await res.json());
  
  return { token: oidcCallbackResponse.token };
}
