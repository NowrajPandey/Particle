import { useMemo } from "react";
import { VERBS } from "../data/verbs";
import type { ProgressApi } from "../lib/useProgress";
import {
  buildDailyQueue,
  dayKey,
  dayNumber,
  keyFromDayNumber,
  newRemainingToday,
  statusOf,
  streak,
  dueIds,
} from "../lib/srs";
import { Section, Stat, Label } from "./ui";

const METHOD = [
  {
    t: "Spaced repetition",
    d: "Every card returns just before you'd forget it — 1 day, 3, 7, 16, 40… Each successful recall pushes the next review further out. This is the single most proven way to move facts into long-term memory.",
  },
  {
    t: "Active recall",
    d: "You never just re-read. You are shown a sentence with the particle missing and must produce it. Retrieval — not recognition — is what strengthens the memory trace.",
  },
  {
    t: "Desirable difficulty",
    d: "New cards start as multiple choice. Once you get one right twice, it graduates to typing from scratch, exactly like the exam. Using the meaning hint caps your grade, so you can't cheat yourself.",
  },
  {
    t: "Interleaving",
    d: "Break, Call, Put, Get are mixed together instead of drilled in blocks. It feels harder, but it trains you to choose the right particle — the real skill ISC tests.",
  },
  {
    t: "Elaboration & the production effect",
    d: "Say each sentence aloud and picture it. The Traps tab gives each particle a mental image (into = enters, out = bursts forth), so meaning attaches to the particle itself.",
  },
  {
    t: "Test, then fix",
    d: "Timed mock passages show where you actually stand. Every miss goes straight back into your review queue and the Weak Spots drill.",
  },
];

export default function Today({
  api,
  onStart,
  onGo,
}: {
  api: ProgressApi;
  onStart: (ids: number[], title: string) => void;
  onGo: (tab: string) => void;
}) {
  const { p, update, reset } = api;
  const today = dayNumber();
  const due = dueIds(p, today).length;
  const fresh = Math.min(newRemainingToday(p), VERBS.filter((v) => !p.cards[v.id]).length);
  const total = due + fresh;
  const reviewedToday = p.log[dayKey()]?.reviews ?? 0;
  const st = streak(p);

  const counts = useMemo(() => {
    let m = 0,
      l = 0,
      n = 0;
    for (const v of VERBS) {
      const s = statusOf(p.cards[v.id]);
      if (s === "mastered") m++;
      else if (s === "learning") l++;
      else n++;
    }
    return { m, l, n };
  }, [p.cards]);

  const impTotal = VERBS.filter((v) => v.important).length;
  const impMastered = VERBS.filter((v) => v.important && statusOf(p.cards[v.id]) === "mastered").length;
  const impSeen = VERBS.filter((v) => v.important && p.cards[v.id]).length;

  // last 7 days accuracy
  let r = 0, c = 0;
  for (let k = 0; k < 7; k++) {
    const l = p.log[keyFromDayNumber(today - k)];
    if (l) { r += l.reviews; c += l.correct; }
  }
  const acc = r ? Math.round((c / r) * 100) : null;

  // heatmap: 16 weeks
  const WEEKS = 16;
  const dow = (new Date().getDay() + 6) % 7; // Mon=0
  const start = today - (WEEKS * 7 - 1) - (6 - dow);
  const cells = Array.from({ length: WEEKS * 7 }, (_, k) => {
    const dn = start + k;
    return { dn, future: dn > today, n: p.log[keyFromDayNumber(dn)]?.reviews ?? 0 };
  });
  const shade = (n: number) =>
    n === 0 ? "transparent" : `color-mix(in srgb, var(--fg) ${n < 8 ? 25 : n < 20 ? 55 : 100}%, var(--bg))`;

  const dateStr = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const pct = (x: number) => `${(x / VERBS.length) * 100}%`;

  return (
    <div className="max-w-5xl mx-auto px-6 pb-32">
      {/* hero */}
      <header className="pt-10 md:pt-20 rise">
        <Label>{dateStr}</Label>
        <h1 className="font-display text-[3.4rem] sm:text-7xl md:text-[9rem] leading-[0.9] mt-6 tracking-tight">
          Ten marks.
          <br />
          <span className="italic text-mute">One particle</span> at a time.
        </h1>
        <p className="mt-8 max-w-xl text-mute leading-relaxed">
          {VERBS.length} phrasal verbs from your ISC list, trained with spaced repetition. Show up for
          ten focused minutes every day — that's all it takes.
        </p>
      </header>

      {/* today's queue */}
      <div className="mt-16 grid grid-cols-3 gap-6 border-t border-fg pt-8 rise">
        <Stat n={due} label="Due for review" />
        <Stat n={fresh} label="New today" />
        <Stat n={st} label={st === 1 ? "Day streak" : "Day streak"} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 rise">
        <button
          className="btn btn-solid !py-5 !px-10 !text-sm"
          disabled={total === 0}
          onClick={() => onStart(buildDailyQueue(p), "Daily session")}
        >
          {total === 0 ? "All done for today ✓" : `Begin today's session — ${total} cards`}
        </button>
        {total > 0 && <Label>≈ {Math.max(2, Math.round(total * 0.35))} min</Label>}
        {total === 0 && (
          <>
            <button className="btn" onClick={() => onGo("practice")}>Extra practice</button>
            <button className="btn" onClick={() => onGo("mock")}>Take a mock</button>
          </>
        )}
      </div>
      {reviewedToday > 0 && <p className="label mt-4">{reviewedToday} answers logged today</p>}

      {/* progress */}
      <Section no="01" title="Mastery" right={<Label>{Math.round((counts.m / VERBS.length) * 100)}% mastered</Label>}>
        <div className="flex h-5 border border-fg">
          <div className="bg-fg" style={{ width: pct(counts.m) }} />
          <div className="hatch" style={{ width: pct(counts.l) }} />
        </div>
        <div className="grid grid-cols-3 gap-6 mt-5">
          <div><div className="font-display text-4xl">{counts.m}</div><Label>■ Mastered (21d+)</Label></div>
          <div><div className="font-display text-4xl">{counts.l}</div><Label>▨ Learning</Label></div>
          <div><div className="font-display text-4xl">{counts.n}</div><Label>□ Not yet seen</Label></div>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          <div className="border border-line p-6">
            <Label>★ Important verbs</Label>
            <div className="font-display text-5xl mt-3">{impMastered}<span className="text-faint"> / {impTotal}</span></div>
            <div className="h-px bg-line mt-4"><div className="h-px bg-fg" style={{ width: `${(impSeen / impTotal) * 100}%` }} /></div>
            <p className="text-sm text-mute mt-3">{impSeen} started · these are most likely in your paper.</p>
          </div>
          <div className="border border-line p-6">
            <Label>7-day accuracy</Label>
            <div className="font-display text-5xl mt-3">{acc === null ? "—" : `${acc}%`}</div>
            <div className="h-px bg-line mt-4"><div className="h-px bg-fg" style={{ width: `${acc ?? 0}%` }} /></div>
            <p className="text-sm text-mute mt-3">{r} answers this week. Aim for 80–90%; 100% means you're not challenged enough.</p>
          </div>
        </div>
      </Section>

      {/* heatmap */}
      <Section no="02" title="Consistency" right={<Label>last {WEEKS} weeks</Label>}>
        <div className="overflow-x-auto">
          <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-max">
            {cells.map((c) => (
              <div
                key={c.dn}
                title={`${keyFromDayNumber(c.dn)} · ${c.n} answers`}
                className={`w-4 h-4 md:w-5 md:h-5 ${c.future ? "opacity-0" : "border border-line"} ${c.dn === today ? "outline outline-1 outline-fg outline-offset-1" : ""}`}
                style={{ background: shade(c.n) }}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-mute mt-5 max-w-lg">
          Memory loves rhythm. A short session every day beats a long one before the exam.
        </p>
      </Section>

      {/* method */}
      <Section no="03" title="Why this works">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {METHOD.map((m, k) => (
            <div key={m.t} className="flex gap-5">
              <span className="font-display text-4xl text-faint leading-none">{k + 1}</span>
              <div>
                <h3 className="font-display text-2xl mb-2">{m.t}</h3>
                <p className="text-sm text-mute leading-relaxed">{m.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 border border-fg p-6 md:p-8">
          <Label>Your daily routine</Label>
          <ol className="mt-4 space-y-2 font-display text-2xl md:text-3xl">
            <li>1. Clear your daily session <span className="text-mute text-lg font-sans">— 8–10 min</span></li>
            <li>2. Drill Weak Spots <span className="text-mute text-lg font-sans">— 3 min</span></li>
            <li>3. Once a week, take a Mock passage <span className="text-mute text-lg font-sans">— 10 min</span></li>
          </ol>
        </div>
      </Section>

      {/* settings */}
      <Section no="04" title="Settings">
        <div className="grid sm:grid-cols-2 gap-10">
          <div>
            <Label>New cards per day</Label>
            <div className="flex gap-2 mt-3 flex-wrap">
              {[5, 8, 12, 20].map((n) => (
                <button
                  key={n}
                  className="chip"
                  data-on={p.settings.newPerDay === n}
                  onClick={() => update((q) => ({ ...q, settings: { ...q.settings, newPerDay: n } }))}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="text-sm text-mute mt-3">
              At {p.settings.newPerDay}/day you'll have seen everything in ~{Math.ceil(VERBS.length / p.settings.newPerDay)} days.
            </p>
          </div>
          <div>
            <Label>Appearance</Label>
            <div className="flex gap-2 mt-3">
              <button className="chip" data-on={!p.settings.dark} onClick={() => update((q) => ({ ...q, settings: { ...q.settings, dark: false } }))}>White</button>
              <button className="chip" data-on={p.settings.dark} onClick={() => update((q) => ({ ...q, settings: { ...q.settings, dark: true } }))}>Black</button>
            </div>
            <button
              className="label underline underline-offset-4 mt-8 hover:text-fg"
              onClick={() => {
                if (confirm("Erase all progress? This cannot be undone.")) reset();
              }}
            >
              Reset all progress
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
