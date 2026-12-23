let query = "";
const listeners = new Set<() => void>();

export function getProjectQuery() {
  return query;
}

export function setProjectQuery(next: string) {
  query = next;
  listeners.forEach((listener) => listener());
}

export function subscribeProjectQuery(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
