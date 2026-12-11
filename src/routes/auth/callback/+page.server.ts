import type { PageServerLoadEvent } from "./$types";
import { redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';
import { setSession } from "#lib/sessions.ts";

const responseSchema = z.object({ token: z.string() });

export async function load({ url, cookies }: PageServerLoadEvent) {
  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code");
  const txn = cookies.get('txn');

  let body = JSON.stringify({ state, code, txn });

  const oidcCallbackResponse = await post('/auth/oidc/callback', responseSchema, body);

  // Create new session
  const id = crypto.randomUUID();
  setSession(id, { token: oidcCallbackResponse.token });
  cookies.set('sid', id);
  
  redirect(303, '/profile');
}
