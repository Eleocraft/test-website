import type { PageServerLoadEvent } from "./$types";
import { error, redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';
import { setSession } from "#lib/sessions.ts";

const RESPONSE_SCHEMA = z.object({ token: z.string() });

export async function load({ url, cookies }: PageServerLoadEvent) {
  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code");
  const txn = cookies.get('txn');

  let body = JSON.stringify({ state, code, txn });

  const oidcCallbackResponse = await post('/auth/oidc/callback', RESPONSE_SCHEMA, body);

  if (!oidcCallbackResponse.ok) {
    error(400, oidcCallbackResponse.error.message)
  }

  // Create new session
  const id = crypto.randomUUID();
  setSession(id, { token: oidcCallbackResponse.value.token });
  cookies.set('sid', id);
  
  redirect(303, '/profile');
}
