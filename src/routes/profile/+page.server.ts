import { get } from "#lib/api.ts";
import type { PageServerLoadEvent } from "../login/$types";
import { z } from 'zod';

const responseSchema = z.object({ username: z.string(), email: z.email(), name: z.optional(z.string())})

export async function load({ cookies }: PageServerLoadEvent) {
  const sid = cookies.get('sid');

  const profileResponse = await get('/profile/info', responseSchema, sid);

  return profileResponse;
}
