import { useMemo, useState } from "react";
import { VERBS, isCorrect, normalize } from "../data/verbs";
import { PASSAGES, parsePassage, type Passage } from "../data/passages";
import type { ProgressApi } from "../lib/useProgress";
import { dayKey, shuffle } from "../lib/srs";
import { Label } from "./ui";

type View = { k: "menu" } | { k: "passage"; p: Passage } | { k: "test" };

export default function Mock({ api }: { api: ProgressApi }) {
  const [view, setView] = useState<View>({ k: "menu" });
  const { p } = api;

  if (view.k === "passage")
    return <PassageTest passage={view.p} api={api} onBack={() => setView({ k: "menu" })} />;
  if (view.k === "test") return <SentenceTest api={api} onBack={() => setView({ k: "menu" })} />;

  return (
    <div className="max-w-4xl mx-auto px-6 pb-32 pt-10 md:pt-16">
      <Label>Mock exam</Label>
      <h1 className="font-display text-6xl md:text-8xl leading-[0.95] mt-4 mb-4">Exam conditions.</h1>
      <p className="text-mute max-w-lg mb-12">
        No hints, no multiple choice. Fill the blanks like it's the real paper, then see exactly where
        marks leak.
      </p>

      <div className="border-t border-fg">
        <button
          onClick={() => setView({ k: "test" })}
          className="group w-full flex items-baseline gap-6 text-left py-6 border-b border-line hover:bg-fg hover:text-bg px-2 -mx-2 transition-colors"
        >
          <span className="label group-hover:text-bg w-6">10</span>
          <span className="flex-1">
            <span className="font-display text-4xl md:text-5xl block">The 10-mark test</span>
            <span className="text-sm text-mute group-hover:text-bg/70 block mt-1">
              10 fresh sentences, one mark each. Mostly [IMPORTANT] verbs. Wrong answers return to your queue.
            </span>
          </span>
          <span className="font-display text-3xl">→</span>
        </button>
        {PASSAGES.map((ps, k) => {
          const best = p.passages[ps.id];
          return (
            <button
              key={ps.id}
              onClick={() => setView({ k: "passage", p: ps })}
              className="group w-full flex items-baseline gap-6 text-left py-6 border-b border-line hover:bg-fg hover:text-bg px-2 -mx-2 transition-colors"
            >
              <span className="label group-hover:text-bg w-6">P{k + 1}</span>
              <span className="flex-1">
                <span className="font-display text-4xl md:text-5xl block">{ps.title}</span>
                <span className="text-sm text-mute group-hover:text-bg/70 block mt-1">
                  Connected passage · {parsePassage(ps).filter((c) => c.t === "blank").length} blanks · supply the correct phrasal verb in the right tense
                </span>
              </span>
              <span className="font-display text-3xl tabular-nums">{best === undefined ? "→" : `${best}%`}</span>
            </button>
          );
        })}
      </div>

      {p.mocks.length > 0 && (
        <div className="mt-16">
          <Label>Recent 10-mark tests</Label>
          <div className="flex items-end gap-3 mt-5 h-32">
            {p.mocks.slice(-12).map((m, k) => (
              <div key={k} className="flex flex-col items-center gap-2 flex-1 max-w-12" title={m.date}>
                <div className="font-display text-xl">{m.score}</div>
                <div className="w-full bg-fg" style={{ height: `${(m.score / m.total) * 80}px` }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Passage ---------- */
function PassageTest({ passage, api, onBack }: { passage: Passage; api: ProgressApi; onBack: () => void }) {
  const chunks = useMemo(() => parsePassage(passage), [passage]);
  const blanks = chunks.filter((c) => c.t === "blank").map((c) => (c as any).b);
  const [vals, setVals] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);

  const ok = (b: (typeof blanks)[number]) => {
    const n = normalize(vals[b.n] ?? "");
    return [b.answer, ...b.alts].some((a: string) => normalize(a) === n);
  };
  const score = blanks.filter(ok).length;

  function submit() {
    setDone(true);
    const pct = Math.round((score / blanks.length) * 100);
    api.update((q) => ({ ...q, passages: { ...q.passages, [passage.id]: Math.max(q.passages[passage.id] ?? 0, pct) } }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="max-w-3xl mx-auto px-6 pb-32 pt-8">
      <div className="flex justify-between mb-10">
        <Label>Connected passage</Label>
        <button className="label underline underline-offset-4 hover:text-fg" onClick={onBack}>Back</button>
      </div>
      <h1 className="font-display text-5xl md:text-7xl mb-3">{passage.title}</h1>
      {done ? (
        <div className="my-8 border-y border-fg py-6 flex items-baseline gap-4 rise">
          <span className="font-display text-8xl leading-none">{score}</span>
          <span className="font-display text-4xl text-mute">/ {blanks.length}</span>
          <span className="label ml-auto">{Math.round((score / blanks.length) * 100)}%</span>
        </div>
      ) : (
        <p className="text-sm text-mute mb-10">
          Fill each blank with the correct phrasal verb. The base verb is given in brackets — change its form if the sentence needs it.
        </p>
      )}

      <div className="font-display text-2xl md:text-[1.9rem] leading-[2.4] md:leading-[2.5]">
        {chunks.map((c, k) => {
          if (c.t === "text") return <span key={k}>{c.s}</span>;
          const b = c.b;
          if (done) {
            const right = ok(b);
            return (
              <span key={k} className="whitespace-nowrap">
                <sup className="font-mono text-[10px] text-mute mr-1">{b.n}</sup>
                {right ? (
                  <mark className="bg-fg text-bg px-2">{b.answer}</mark>
                ) : (
                  <>
                    <span className="line-through text-mute mr-1">{vals[b.n] || "—"}</span>
                    <mark className="bg-fg text-bg px-2">{b.answer}</mark>
                  </>
                )}
              </span>
            );
          }
          return (
            <span key={k} className="whitespace-nowrap">
              <sup className="font-mono text-[10px] text-mute mr-1">{b.n}</sup>
              <span className="font-mono text-[11px] text-mute mr-1">({b.verb})</span>
              <input
                value={vals[b.n] ?? ""}
                onChange={(e) => setVals({ ...vals, [b.n]: e.target.value })}
                style={{ width: `${Math.max(9, b.answer.length + 3)}ch` }}
                className="bg-transparent border-0 border-b-2 border-fg outline-none font-display text-2xl md:text-[1.7rem] text-center focus:bg-soft"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
            </span>
          );
        })}
      </div>

      <div className="mt-14 flex gap-3">
        {!done ? (
          <button className="btn btn-solid" onClick={submit}>Check answers</button>
        ) : (
          <>
            <button className="btn btn-solid" onClick={() => { setVals({}); setDone(false); }}>Retry</button>
            <button className="btn" onClick={onBack}>Back to mocks</button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- 10-mark test ---------- */
function SentenceTest({ api, onBack }: { api: ProgressApi; onBack: () => void }) {
  const qs = useMemo(() => {
    const imp = shuffle(VERBS.filter((v) => v.important));
    const rest = shuffle(VERBS.filter((v) => !v.important));
    return shuffle([...imp.slice(0, 7), ...rest.slice(0, 3)]);
  }, []);
  const [vals, setVals] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);
  const score = qs.filter((v) => isCorrect(v, vals[v.id] ?? "")).length;

  function submit() {
    setDone(true);
    qs.forEach((v) => {
      if (!isCorrect(v, vals[v.id] ?? "")) api.review(v.id, 0);
    });
    api.update((q) => ({ ...q, mocks: [...q.mocks, { date: dayKey(), score, total: qs.length }] }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="max-w-3xl mx-auto px-6 pb-32 pt-8">
      <div className="flex justify-between mb-10">
        <Label>10-mark test</Label>
        <button className="label underline underline-offset-4 hover:text-fg" onClick={onBack}>Back</button>
      </div>
      {done ? (
        <div className="mb-10 border-y border-fg py-6 rise">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-9xl leading-none">{score}</span>
            <span className="font-display text-5xl text-mute">/ 10</span>
          </div>
          <p className="font-display italic text-2xl text-mute mt-3">
            {score === 10 ? "Full marks." : score >= 8 ? "Nearly there. Fix the misses below." : "Keep going — the misses are now in your queue."}
          </p>
        </div>
      ) : (
        <>
          <h1 className="font-display text-5xl md:text-7xl mb-3">Fill in the blanks.</h1>
          <p className="text-sm text-mute mb-10">Write the missing preposition / adverb particle. The verb is in the sentence; its root is shown in capitals.</p>
        </>
      )}

      <ol className="divide-y divide-line border-y border-line">
        {qs.map((v, k) => {
          const right = isCorrect(v, vals[v.id] ?? "");
          return (
            <li key={v.id} className="py-6 flex gap-5">
              <span className="font-mono text-xs text-mute pt-2 w-6">{String(k + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <p className="font-display text-2xl md:text-3xl leading-snug">
                  {v.before}
                  {done ? (
                    <mark className="bg-fg text-bg px-2 mx-1">{v.answer}</mark>
                  ) : (
                    <input
                      value={vals[v.id] ?? ""}
                      onChange={(e) => setVals({ ...vals, [v.id]: e.target.value })}
                      style={{ width: `${Math.max(8, v.answer.length + 3)}ch` }}
                      className="bg-transparent border-0 border-b-2 border-fg outline-none font-display text-2xl md:text-3xl text-center mx-1 focus:bg-soft"
                      autoComplete="off"
                      autoCapitalize="off"
                      spellCheck={false}
                    />
                  )}
                  {v.after}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase border border-line px-1.5 py-0.5 text-mute">{v.root}</span>
                  {done && (
                    <span className="label">
                      {right ? "● correct" : <>○ you wrote <s>{vals[v.id] || "nothing"}</s> — {v.phrase}: {v.meaning}</>}
                    </span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-12 flex gap-3">
        {!done ? (
          <button className="btn btn-solid" onClick={submit}>Submit test</button>
        ) : (
          <>
            <button className="btn btn-solid" onClick={onBack}>Done</button>
          </>
        )}
      </div>
    </div>
  );
}
