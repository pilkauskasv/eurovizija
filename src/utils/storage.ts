import { DEMO_USERS, UserAccount, VoteMap } from '../data/eurovision';

const memStore: { local: Record<string, string>; session: Record<string, string> } = {
  local: {},
  session: {},
};

function storageGet(type: 'local' | 'session', key: string): string | null {
  try {
    const s = type === 'local' ? window.localStorage : window.sessionStorage;
    return s.getItem(key);
  } catch {
    return key in memStore[type] ? memStore[type][key] : null;
  }
}

function storageSet(type: 'local' | 'session', key: string, val: string): void {
  try {
    const s = type === 'local' ? window.localStorage : window.sessionStorage;
    s.setItem(key, val);
  } catch {
    memStore[type][key] = val;
  }
}

function storageRemove(type: 'local' | 'session', key: string): void {
  try {
    const s = type === 'local' ? window.localStorage : window.sessionStorage;
    s.removeItem(key);
  } catch {
    delete memStore[type][key];
  }
}

export function getUsers(): UserAccount[] {
  let stored: UserAccount[] = [];
  try {
    const raw = storageGet('local', 'users');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) stored = parsed;
    }
  } catch {
    stored = [];
  }
  return DEMO_USERS.concat(stored);
}

export function getUserRecord(email: string): UserAccount | undefined {
  return getUsers().find((u) => u.email === email);
}

export function registerUser(user: UserAccount): void {
  let stored: UserAccount[] = [];
  try {
    const raw = storageGet('local', 'users');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) stored = parsed;
    }
  } catch {
    stored = [];
  }
  stored.push(user);
  storageSet('local', 'users', JSON.stringify(stored));
}

export function getCurrentUser(): string | null {
  return storageGet('session', 'user');
}

export function setCurrentUser(email: string): void {
  storageSet('session', 'user', email);
}

export function clearCurrentUser(): void {
  storageRemove('session', 'user');
}

export function getVotes(): Record<string, VoteMap> {
  try {
    const raw = storageGet('local', 'votes');
    return raw ? (JSON.parse(raw) as Record<string, VoteMap>) : {};
  } catch {
    return {};
  }
}

export function saveVote(email: string, voteMap: VoteMap): void {
  const votes = getVotes();
  votes[email] = voteMap;
  storageSet('local', 'votes', JSON.stringify(votes));
}

export function resetDemoData(): void {
  storageRemove('local', 'votes');
  storageRemove('local', 'users');
  storageRemove('session', 'user');
}
