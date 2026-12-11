import { get } from "#lib/api.ts";
import { getSession } from "#lib/sessions.ts";
import type { PageServerLoadEvent } from "../signin/$types";
import { z } from 'zod';

const responseSchema = z.object({ username: z.string(), email: z.email(), name: z.optional(z.string())})

export async function load({ cookies }: PageServerLoadEvent) {
  const session = getSession(cookies.get('sid'));

  const profileResponse = await get('/profile/info', responseSchema, session?.token);

  return profileResponse;
}
