import type { Actions } from './$types';
import { redirect } from '@sveltejs/kit';
import { post } from '#lib/api.ts';
import { z } from 'zod';

const responseSchema = z.object({ auth_url: z.string(), txn: z.string() });

export const actions = {
	login_oidc: async ({ cookies }) => {
    const body = JSON.stringify({
      redirect_url: 'https://login.bvsr27.dev/auth/callback'
    });

    const oidcLoginResponse = await post('/auth/oidc/login', responseSchema, body);

    cookies.set('txn', oidcLoginResponse.txn);
    
    redirect(303, oidcLoginResponse.auth_url, { external: true });
  },
  login_local: async (_) => {
  },
} satisfies Actions;
