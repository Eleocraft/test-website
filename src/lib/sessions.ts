
export interface Session {
  token?: string,
}

const store = new Map<string, Session>;

export function getSession(id: string | undefined): Session | undefined {
  if (!id) {
    return undefined;
  }
  let session = store.get(id);
  return session;
}

export function setSession(id: string | undefined, session: Session) {
  if (id) {
    store.set(id, session)
  }
}
