import { getSession } from '#lib/sessions.ts';
import { z } from 'zod';

const API_HOST = 'https://api.bvsr27.dev';

export async function get<T extends z.ZodType>(
  relativeUrl: string,
  schema: T,
  sid?: string,
): Promise<z.infer<T>> {

  const endpoint = API_HOST + relativeUrl;

  const token = getSession(sid)?.token;

  const res = await fetch(endpoint, {
    method: 'GET',
    ...(token ? { headers: { Authorization: `Bearer ${token}`}} : {})
  });
  
  return schema.parse(await res.json());
}

export async function post<T extends z.ZodType>(
  relativeUrl: string,
  schema: T,
  body: BodyInit,
  sid?: string,
): Promise<z.infer<T>> {

  const endpoint = API_HOST + relativeUrl;

  const token = getSession(sid)?.token;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body,
  });

  return schema.parse(await res.json());
}
