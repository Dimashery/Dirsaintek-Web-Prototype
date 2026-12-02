type Entry = { count: number; resetAt: number };

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 menit

// Sementara disimpan di memori server. Nanti diganti Redis/database.
const attempts = new Map<string, Entry>();

function prune(now: number) {
  if (attempts.size < 1000) return; // cegah memori membengkak
  for (const [key, entry] of attempts) {
    if (entry.resetAt <= now) attempts.delete(key);
  }
}

export function checkRateLimit(key: string) {
  const now = Date.now();
  prune(now);

  const entry = attempts.get(key);
  if (!entry || entry.resetAt <= now) return { allowed: true, retryAfterMin: 0 };

  if (entry.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterMin: Math.ceil((entry.resetAt - now) / 60000) };
  }
  return { allowed: true, retryAfterMin: 0 };
}

export function registerFailure(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || entry.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearAttempts(key: string) {
  attempts.delete(key);
}