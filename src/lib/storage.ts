// localStorage-backed persistence. All data stays on device (spec section 2.3).

export interface ChecklistSession {
  sessionId: string;
  sceneType: string;
  moduleId: string;
  moduleTitle: string;
  caseRef: string;
  location: string;
  startedAt: string;
  updatedAt: string;
  status: "in_progress" | "completed";
  items: Record<string, { done: boolean; note?: string; doneAt?: string }>;
  notes: string;
}

const PREFIX = "dpk:";
const SESSIONS_KEY = `${PREFIX}sessions`;
const BOOKMARKS_KEY = `${PREFIX}bookmarks`;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
}

export function getSessions(): ChecklistSession[] {
  return read<ChecklistSession[]>(SESSIONS_KEY, []).sort(
    (a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt),
  );
}

export function getSession(id: string): ChecklistSession | undefined {
  return getSessions().find((s) => s.sessionId === id);
}

export function saveSession(session: ChecklistSession) {
  const all = read<ChecklistSession[]>(SESSIONS_KEY, []);
  const idx = all.findIndex((s) => s.sessionId === session.sessionId);
  const next = { ...session, updatedAt: new Date().toISOString() };
  if (idx >= 0) all[idx] = next;
  else all.push(next);
  write(SESSIONS_KEY, all);
}

export function deleteSession(id: string) {
  write(
    SESSIONS_KEY,
    read<ChecklistSession[]>(SESSIONS_KEY, []).filter((s) => s.sessionId !== id),
  );
}

export function clearAllData() {
  if (typeof window === "undefined") return;
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => window.localStorage.removeItem(k));
}

// Bookmarks: store module ids (or arbitrary ref keys).
export function getBookmarks(): string[] {
  return read<string[]>(BOOKMARKS_KEY, []);
}

export function isBookmarked(id: string): boolean {
  return getBookmarks().includes(id);
}

export function toggleBookmark(id: string): boolean {
  const all = getBookmarks();
  const exists = all.includes(id);
  write(BOOKMARKS_KEY, exists ? all.filter((x) => x !== id) : [...all, id]);
  return !exists;
}

export function uid(): string {
  return "s_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}
