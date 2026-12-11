import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';

const REDIRECT_URL = 'https://login.bvsr27.dev/auth/callback';

const RESPONSE_SCHEMA = z.object({ auth_url: z.url(), txn: z.string() });

export const actions = {
	login_oidc: async ({ cookies }) => {
    const body = JSON.stringify({
      redirect_url: REDIRECT_URL
    });

    const oidcLoginResponse = await post('/auth/oidc/login', RESPONSE_SCHEMA, body);

    if (!oidcLoginResponse.ok) {
      return fail(400, oidcLoginResponse.error);
    }

    cookies.set('txn', oidcLoginResponse.value.txn);
    
    redirect(303, oidcLoginResponse.value.auth_url, { external: true });
  },
  login_local: async (_) => {
  },
} satisfies Actions;
