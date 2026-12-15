import { VERBS } from "../data/verbs";

export interface CardState {
  reps: number;
  ease: number;
  interval: number; // days
  due: number; // day number
  lapses: number;
  right: number;
  wrong: number;
  last: number; // day number last seen
}

export interface DayLog {
  reviews: number;
  correct: number;
  fresh: number;
}

export interface Settings {
  newPerDay: number;
  dark: boolean;
}

export interface Progress {
  cards: Record<number, CardState>;
  log: Record<string, DayLog>;
  settings: Settings;
  passages: Record<string, number>; // best % per passage
  mocks: { date: string; score: number; total: number }[];
}

export const emptyProgress = (): Progress => ({
  cards: {},
  log: {},
  settings: { newPerDay: 8, dark: false },
  passages: {},
  mocks: [],
});

export type Grade = 0 | 1 | 2 | 3; // again, hard, good, easy

const pad = (n: number) => String(n).padStart(2, "0");
export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dayNumber = (d = new Date()) =>
  Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
export const keyFromDayNumber = (n: number) => {
  const d = new Date(n * 86400000);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
};

export function applyGrade(prev: CardState | undefined, g: Grade, today: number): CardState {
  const c: CardState = prev
    ? { ...prev }
    : { reps: 0, ease: 2.4, interval: 0, due: today, lapses: 0, right: 0, wrong: 0, last: today };
  c.last = today;
  if (g === 0) {
    c.lapses += 1;
    c.wrong += 1;
    c.reps = 0;
    c.interval = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = today;
    return c;
  }
  c.right += 1;
  c.reps += 1;
  if (g === 1) c.ease = Math.max(1.3, c.ease - 0.12);
  if (g === 3) c.ease += 0.12;
  let next: number;
  if (c.reps === 1) next = g === 3 ? 3 : 1;
  else if (c.reps === 2) next = g === 1 ? 2 : g === 3 ? 5 : 3;
  else {
    const mult = g === 1 ? 1.2 : g === 3 ? c.ease * 1.3 : c.ease;
    next = Math.max(c.interval + 1, Math.round(c.interval * mult));
  }
  c.interval = next;
  c.due = today + next;
  return c;
}

export type Status = "new" | "learning" | "mastered";
export const statusOf = (c?: CardState): Status =>
  !c ? "new" : c.interval >= 21 ? "mastered" : "learning";

/** probability-ish strength 0..1 used for display */
export const strength = (c?: CardState) =>
  !c ? 0 : Math.min(1, c.interval / 30) * 0.8 + (c.reps > 0 ? 0.2 : 0);

export function dueIds(p: Progress, today: number): number[] {
  return VERBS.filter((v) => {
    const c = p.cards[v.id];
    return c && c.due <= today;
  })
    .sort((a, b) => p.cards[a.id].due - p.cards[b.id].due)
    .map((v) => v.id);
}

export function newIds(p: Progress): number[] {
  const fresh = VERBS.filter((v) => !p.cards[v.id]);
  // important first, then in book order
  return [...fresh.filter((v) => v.important), ...fresh.filter((v) => !v.important)].map((v) => v.id);
}

export function newRemainingToday(p: Progress): number {
  const done = p.log[dayKey()]?.fresh ?? 0;
  return Math.max(0, p.settings.newPerDay - done);
}

export function buildDailyQueue(p: Progress): number[] {
  const today = dayNumber();
  const due = dueIds(p, today);
  const fresh = newIds(p).slice(0, newRemainingToday(p));
  // interleave: mix new items among reviews so the topics don't come in blocks
  const q = [...due];
  fresh.forEach((id, i) => {
    const pos = Math.min(q.length, Math.round(((i + 1) * (q.length + 1)) / (fresh.length + 1)));
    q.splice(pos, 0, id);
  });
  return q;
}

export function weakIds(p: Progress): number[] {
  return VERBS.filter((v) => {
    const c = p.cards[v.id];
    return c && (c.lapses > 0 || c.wrong > c.right);
  })
    .sort((a, b) => p.cards[b.id].lapses - p.cards[a.id].lapses)
    .map((v) => v.id);
}

export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export function streak(p: Progress): number {
  let n = 0;
  const d = new Date();
  // today may not be done yet – don't break the streak for that
  if (!(p.log[dayKey(d)]?.reviews > 0)) d.setDate(d.getDate() - 1);
  while (p.log[dayKey(d)]?.reviews > 0) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
