import { getSession } from '#lib/sessions.ts';
import { z } from 'zod';

const API_HOST = 'https://api.bvsr27.dev';

const ERROR_SCHEMA = z.object({ code: z.string(), message: z.string() });
type Error = z.infer<typeof ERROR_SCHEMA>;

type RequestResult<S extends z.ZodType> =
  | { ok: true; value: z.infer<S> }
  | { ok: false; error: Error }

const Ok = <S extends z.ZodType>(value: z.infer<S>): RequestResult<S> => ({ ok: true, value });
const Err = (error: Error): RequestResult<never> => ({ ok: false, error });

async function api_request<S extends z.ZodType>(
  relativeUrl: string,
  schema: S,
  init: RequestInit,
): Promise<RequestResult<S>> {
  const endpoint = API_HOST + relativeUrl;

  const res = await fetch(endpoint, init);

  if (res.ok) {
    return Ok(schema.parse(await res.json()));
  } else {
    const resObj = z.object({ error: ERROR_SCHEMA }).parse(await res.json());
    return Err(resObj.error);
  }
}

export async function get<S extends z.ZodType>(
  relativeUrl: string,
  schema: S,
  sid?: string,
): Promise<RequestResult<S>> {

  const token = getSession(sid)?.token;

  const init = {
    method: 'GET',
    ...(token ? { headers: { Authorization: `Bearer ${token}`}} : {})
  };

  return await api_request(relativeUrl, schema, init);
}

export async function post<S extends z.ZodType>(
  relativeUrl: string,
  schema: S,
  body: BodyInit,
  sid?: string,
): Promise<RequestResult<S>> {

  const token = getSession(sid)?.token;

  const init = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body,
  };

  return await api_request(relativeUrl, schema, init);
}
