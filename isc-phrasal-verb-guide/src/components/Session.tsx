import { useEffect, useMemo, useRef, useState } from "react";
import { VERB_BY_ID, distractors, isCorrect } from "../data/verbs";
import type { ProgressApi } from "../lib/useProgress";
import type { Grade } from "../lib/srs";
import { shuffle } from "../lib/srs";
import { Label, Sentence } from "./ui";

type Phase = "intro" | "ask" | "result";
interface Res {
  correct: boolean;
  given: string;
}

export default function Session({
  ids,
  title,
  api,
  onExit,
}: {
  ids: number[];
  title: string;
  api: ProgressApi;
  onExit: () => void;
}) {
  const { p, review } = api;
  const [queue, setQueue] = useState<number[]>(ids);
  const [i, setI] = useState(0);
  const seen = useRef<Set<number>>(new Set());
  const [phase, setPhase] = useState<Phase>(() =>
    ids.length && !p.cards[ids[0]] ? "intro" : "ask"
  );
  const [res, setRes] = useState<Res | null>(null);
  const [hint, setHint] = useState(false);
  const [typed, setTyped] = useState("");
  const [stats, setStats] = useState({ done: 0, right: 0, fresh: 0 });
  const [missed, setMissed] = useState<number[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const finished = i >= queue.length;
  const id = queue[i];
  const verb = finished ? undefined : VERB_BY_ID[id];
  const card = verb ? p.cards[verb.id] : undefined;
  const mode: "mc" | "type" = !card || card.reps < 2 ? "mc" : "type";

  const options = useMemo(() => {
    if (!verb) return [];
    return shuffle([verb.answer.toLowerCase(), ...distractors(verb, 3)]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verb?.id, i]);

  useEffect(() => {
    if (phase === "ask" && mode === "type") inputRef.current?.focus();
  }, [phase, mode, i]);

  function check(given: string) {
    if (!verb) return;
    const correct = isCorrect(verb, given);
    setRes({ correct, given });
    setPhase("result");
  }

  function grade(g: Grade) {
    if (!verb) return;
    seen.current.add(verb.id);
    const wasNew = !p.cards[verb.id];
    review(verb.id, g);
    setStats((s) => ({
      done: s.done + 1,
      right: s.right + (g > 0 ? 1 : 0),
      fresh: s.fresh + (wasNew ? 1 : 0),
    }));
    let q = queue;
    if (g === 0) {
      setMissed((m) => (m.includes(verb.id) ? m : [...m, verb.id]));
      q = [...queue];
      q.splice(Math.min(q.length, i + 4), 0, verb.id);
      setQueue(q);
    }
    const ni = i + 1;
    setI(ni);
    setRes(null);
    setHint(false);
    setTyped("");
    if (ni < q.length) {
      const nid = q[ni];
      setPhase(!p.cards[nid] && !seen.current.has(nid) ? "intro" : "ask");
    }
  }

  const defaultGrade: Grade = res?.correct ? (hint ? 1 : 2) : 0;

  // keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || finished) return;
      if (phase === "intro" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        setPhase("ask");
      } else if (phase === "ask" && mode === "mc") {
        const n = Number(e.key);
        if (n >= 1 && n <= options.length) check(options[n - 1]);
      } else if (phase === "result") {
        if (e.key === "Enter") {
          e.preventDefault();
          grade(defaultGrade);
        } else if (res?.correct && !hint) {
          if (e.key === "1") grade(1);
          if (e.key === "2") grade(2);
          if (e.key === "3") grade(3);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!ids.length) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center rise">
        <h2 className="font-display text-6xl mb-6">Nothing to do.</h2>
        <p className="text-mute mb-10">You're all caught up. Come back tomorrow — spacing is the whole point.</p>
        <button className="btn btn-solid" onClick={onExit}>Back</button>
      </div>
    );
  }

  if (finished) {
    const acc = stats.done ? Math.round((stats.right / stats.done) * 100) : 0;
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 rise">
        <Label>{title} · complete</Label>
        <h2 className="font-display text-7xl md:text-9xl mt-4 leading-none">{acc}%</h2>
        <p className="font-display italic text-3xl text-mute mt-4">
          {acc >= 90 ? "Clean. This is what mastery looks like." : acc >= 70 ? "Solid. The misses are where you grow." : "Good — struggle is how memory forms. Again tomorrow."}
        </p>
        <div className="grid grid-cols-3 gap-6 mt-14 border-t border-fg pt-6">
          <div><div className="font-display text-5xl">{stats.done}</div><Label>answers</Label></div>
          <div><div className="font-display text-5xl">{stats.fresh}</div><Label>new learned</Label></div>
          <div><div className="font-display text-5xl">{missed.length}</div><Label>to revisit</Label></div>
        </div>
        {missed.length > 0 && (
          <div className="mt-12">
            <Label>Tricky ones — these return sooner</Label>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {missed.map((m) => (
                <li key={m} className="py-3 flex justify-between gap-4 items-baseline">
                  <span className="font-display text-3xl">{VERB_BY_ID[m].phrase}</span>
                  <span className="text-mute text-sm text-right">{VERB_BY_ID[m].meaning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-14 flex gap-3">
          <button className="btn btn-solid" onClick={onExit}>Done</button>
        </div>
      </div>
    );
  }

  const v = verb!;
  const pct = Math.min(100, Math.round((stats.done / Math.max(queue.length, 1)) * 100));

  return (
    <div className="max-w-3xl mx-auto px-6 pt-8 pb-24">
      <div className="flex items-center justify-between gap-6 mb-2">
        <Label>{title}</Label>
        <div className="flex items-center gap-6">
          <Label>{String(Math.min(i + 1, queue.length)).padStart(2, "0")} / {String(queue.length).padStart(2, "0")}</Label>
          <button className="label hover:text-fg underline underline-offset-4" onClick={onExit}>Exit</button>
        </div>
      </div>
      <div className="h-px bg-line mb-14"><div className="h-px bg-fg transition-all duration-500" style={{ width: `${pct}%` }} /></div>

      <div key={`${i}-${phase === "intro"}`} className="rise">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase border border-fg px-2 py-1">{v.root}</span>
          {v.important && <Label>★ Important</Label>}
          {v.extra && <Label>+ Extra</Label>}
          {!card && !seen.current.has(v.id) && <Label>· New</Label>}
        </div>

        {phase === "intro" && (
          <div>
            <h2 className="font-display text-6xl md:text-8xl leading-[0.95] mb-6">{v.phrase}</h2>
            <p className="font-display italic text-3xl md:text-4xl text-mute mb-10">{v.meaning}</p>
            <div className="border-l-4 border-fg pl-6 mb-10">
              <Sentence v={v} reveal className="text-3xl md:text-4xl" />
            </div>
            <div className="bg-soft border border-line p-5 mb-10 text-sm leading-relaxed">
              <Label className="block mb-2">Make it stick</Label>
              Read the sentence <b>aloud once</b>, then picture the scene. Saying it out loud and
              imagining it roughly doubles recall compared with silent reading.
            </div>
            <button className="btn btn-solid" onClick={() => setPhase("ask")}>
              Test me <span className="opacity-60">⏎</span>
            </button>
          </div>
        )}

        {phase === "ask" && (
          <div>
            <Sentence v={v} className="text-4xl md:text-6xl mb-10" />
            <div className="min-h-[3rem] mb-10">
              {hint ? (
                <p className="font-display italic text-2xl text-mute rise">“{v.meaning}”</p>
              ) : (
                <button className="label underline underline-offset-4 hover:text-fg" onClick={() => setHint(true)}>
                  Show meaning (caps score at "hard")
                </button>
              )}
            </div>

            {mode === "mc" ? (
              <div className="grid sm:grid-cols-2 gap-3">
                {options.map((o, k) => (
                  <button key={o} className="opt" onClick={() => check(o)}>
                    <span className="font-mono text-[11px] text-faint">{k + 1}</span>
                    {v.root.toLowerCase()} {o}
                  </button>
                ))}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (typed.trim()) check(typed);
                }}
              >
                <Label className="block mb-2">Type the missing particle(s)</Label>
                <input
                  ref={inputRef}
                  className="field"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="e.g. up with"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
                <div className="flex gap-3 mt-8">
                  <button type="submit" className="btn btn-solid" disabled={!typed.trim()}>Check <span className="opacity-60">⏎</span></button>
                  <button type="button" className="btn" onClick={() => check("")}>I don't know</button>
                </div>
              </form>
            )}
          </div>
        )}

        {phase === "result" && res && (
          <div>
            <div className={`label mb-4 ${res.correct ? "text-fg" : ""}`}>
              {res.correct ? "● Correct" : "○ Not quite"}
              {!res.correct && res.given && (
                <span className="ml-3 line-through text-mute normal-case tracking-normal">{res.given}</span>
              )}
            </div>
            <Sentence v={v} reveal className={`text-4xl md:text-6xl mb-8 ${res.correct ? "" : "shake"}`} />
            <div className="border-t border-line pt-5 mb-10">
              <div className="font-display text-3xl">{v.phrase}</div>
              <div className="text-mute mt-1">{v.meaning}</div>
              {!res.correct && (
                <p className="text-sm mt-4 bg-soft border border-line p-4">
                  Say the full sentence <b>aloud</b> once, correctly. This card will return shortly.
                </p>
              )}
            </div>
            {res.correct ? (
              <div className="flex flex-wrap gap-3">
                <button className="btn" onClick={() => grade(1)}>Hard <span className="opacity-50">1</span></button>
                <button className="btn btn-solid" onClick={() => grade(hint ? 1 : 2)}>
                  {hint ? "Continue" : "Good"} <span className="opacity-60">⏎</span>
                </button>
                {!hint && <button className="btn" onClick={() => grade(3)}>Easy <span className="opacity-50">3</span></button>}
              </div>
            ) : (
              <button className="btn btn-solid" onClick={() => grade(0)}>
                Got it, continue <span className="opacity-60">⏎</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
