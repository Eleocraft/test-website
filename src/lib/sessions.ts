const store = new Map<string, Map<string, string>>;

export function getSession(id: string) {
  store.get(id)
}
