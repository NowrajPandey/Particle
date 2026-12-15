import { useMemo, useState } from "react";
import { ROOTS, VERBS } from "../data/verbs";
import type { ProgressApi } from "../lib/useProgress";
import { statusOf } from "../lib/srs";
import { Label } from "./ui";

const TRAPS: { root: string; note: string; items: [string, string][] }[] = [
  {
    root: "Break",
    note: "The #1 trap family. Picture a thief, a fire, a car and a meeting.",
    items: [
      ["into", "enters by force — the thief goes IN"],
      ["out", "bursts forth suddenly — war, fire, disease, riots"],
      ["down", "machine falls apart; a person collapses emotionally"],
      ["up", "ends — a meeting, a session, a relationship"],
      ["off", "stops a habit / ends abruptly"],
      ["away", "separates, becomes free of rules"],
    ],
  },
  {
    root: "Call",
    note: "Think of what the call is doing: cancelling, visiting, demanding.",
    items: [
      ["off", "cancel — switch the plan OFF"],
      ["on", "visit a person (call ON the Minister)"],
      ["for", "require / demand (call FOR an explanation)"],
      ["in", "summon a doctor / expert"],
      ["up", "recall a memory"],
      ["upon", "formally request someone to do something"],
    ],
  },
  {
    root: "Put",
    note: "Push things: later, away, onto the body, or tolerate them.",
    items: [
      ["off", "postpone — push it away to later"],
      ["out", "extinguish a fire or light"],
      ["up with", "tolerate (always three words!)"],
      ["on", "wear clothes"],
      ["down", "write down / suppress"],
      ["across", "convey an idea"],
    ],
  },
  {
    root: "Look",
    note: "Eyes with a purpose.",
    items: [
      ["after", "take care of"],
      ["for", "search for"],
      ["into", "investigate (look INSIDE a problem)"],
      ["up", "check in a dictionary / book"],
      ["down upon", "despise — view from above"],
      ["forward to", "await with pleasure — then verb+ing!"],
    ],
  },
  {
    root: "Give",
    note: "Six different endings, six different outcomes.",
    items: [
      ["in", "surrender, yield"],
      ["up", "quit / lose hope"],
      ["away", "distribute prizes; betray a secret"],
      ["way", "collapse under weight (a bridge)"],
      ["out", "be exhausted; announce"],
      ["off", "emit smoke, heat, smell"],
    ],
  },
  {
    root: "Get",
    note: "Get + direction of movement.",
    items: [
      ["over", "recover from shock or illness"],
      ["through", "pass an exam / survive"],
      ["along", "have a friendly relationship"],
      ["away", "escape — get away WITH something"],
      ["at", "reach the truth"],
      ["ahead", "make progress"],
    ],
  },
  {
    root: "Carry",
    note: "Keep going, finish it, or be swept off your feet.",
    items: [
      ["on", "continue"],
      ["out", "execute orders or plans"],
      ["through", "sustain through difficulties"],
      ["away", "get emotionally swept up"],
      ["over", "postpone"],
    ],
  },
  {
    root: "Come",
    note: "Arriving by accident, by event, or by print.",
    items: [
      ["across", "find by chance — never “come across WITH”"],
      ["about", "happen"],
      ["out", "be published; become known"],
      ["off", "take place (an event)"],
      ["by", "acquire with effort"],
      ["up to", "equal expectations"],
    ],
  },
  {
    root: "Set",
    note: "Beginnings and delays.",
    items: [
      ["in", "begin — rain, winter, gloom"],
      ["out", "start a journey"],
      ["up", "establish a business"],
      ["about", "begin a task"],
      ["back", "delay progress"],
      ["apart", "reserve for a purpose"],
    ],
  },
  {
    root: "Turn",
    note: "Reactions to offers and people.",
    items: [
      ["down", "reject an offer or request"],
      ["up", "arrive, appear"],
      ["out", "expel; prove to be"],
      ["against", "become hostile"],
      ["away", "refuse entry"],
    ],
  },
  {
    root: "Run",
    note: "Fast, finishing, or crashing.",
    items: [
      ["out", "be used up — money, time"],
      ["out of", "have none left — run out OF sugar"],
      ["over", "hit with a vehicle"],
      ["across", "meet by chance"],
      ["after", "chase"],
      ["up", "grow — bills, expenses"],
    ],
  },
  {
    root: "Pass",
    note: "Passing through life.",
    items: [
      ["away", "die (polite)"],
      ["through", "undergo a hard time"],
      ["off", "finish/happen — events, rain"],
      ["by", "go past or ignore"],
      ["on", "move forward; transmit"],
    ],
  },
];

type Tab = "all" | "traps";
type Filter = "all" | "important" | "extra" | "new" | "learning" | "mastered";

export default function Library({ api }: { api: ProgressApi }) {
  const { p } = api;
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filter>("all");
  const [root, setRoot] = useState<string>("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return VERBS.filter((v) => {
      if (root && v.root !== root) return false;
      if (f === "important" && !v.important) return false;
      if (f === "extra" && !v.extra) return false;
      if (["new", "learning", "mastered"].includes(f) && statusOf(p.cards[v.id]) !== f) return false;
      if (s && !(v.phrase.toLowerCase().includes(s) || v.meaning.toLowerCase().includes(s))) return false;
      return true;
    });
  }, [q, f, root, p.cards]);

  const groups = ROOTS.map((r) => ({ r, items: list.filter((v) => v.root === r) })).filter((g) => g.items.length);

  const dot = (id: number) => {
    const s = statusOf(p.cards[id]);
    return s === "mastered" ? "●" : s === "learning" ? "◐" : "○";
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pb-32 pt-10 md:pt-16">
      <Label>Library</Label>
      <h1 className="font-display text-6xl md:text-8xl leading-[0.95] mt-4 mb-10">Every verb.</h1>

      <div className="flex gap-2 mb-8">
        <button className="chip" data-on={tab === "all"} onClick={() => setTab("all")}>All {VERBS.length}</button>
        <button className="chip" data-on={tab === "traps"} onClick={() => setTab("traps")}>Traps &amp; mnemonics</button>
      </div>

      {tab === "traps" ? (
        <div className="grid gap-12">
          <p className="text-mute max-w-xl">
            ISC deliberately tests <b className="text-fg">similar particles</b>. For each root verb, link the particle to a mental
            image — then you'll never mix them up.
          </p>
          {TRAPS.map((t) => (
            <div key={t.root} className="border-t border-fg pt-5">
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <h2 className="font-display text-5xl">{t.root}</h2>
                <span className="font-display italic text-mute text-xl">{t.note}</span>
              </div>
              <dl className="mt-5 divide-y divide-line">
                {t.items.map(([k, d]) => (
                  <div key={k} className="grid grid-cols-[8.5rem_1fr] md:grid-cols-[11rem_1fr] gap-4 py-3 items-baseline">
                    <dt className="font-display text-3xl">
                      <span className="text-faint">{t.root.toLowerCase()}</span> {k}
                    </dt>
                    <dd className="text-sm text-mute">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      ) : (
        <>
          <input className="search" placeholder="Search a phrase or meaning…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="flex flex-wrap gap-2 mt-4">
            {(["all", "important", "extra", "new", "learning", "mastered"] as Filter[]).map((x) => (
              <button key={x} className="chip" data-on={f === x} onClick={() => setF(x)}>
                {x === "important" ? "★ important" : x}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <button className="chip !py-1" data-on={root === ""} onClick={() => setRoot("")}>every root</button>
            {ROOTS.map((r) => (
              <button key={r} className="chip !py-1" data-on={root === r} onClick={() => setRoot(root === r ? "" : r)}>
                {r}
              </button>
            ))}
          </div>

          <p className="label mt-8">{list.length} results · ○ new ◐ learning ● mastered</p>

          <div className="mt-6 grid gap-12">
            {groups.map((g) => (
              <section key={g.r}>
                <h2 className="font-display text-5xl border-b border-fg pb-2 mb-1">{g.r}</h2>
                <ul className="divide-y divide-line">
                  {g.items.map((v) => (
                    <li key={v.id} className="py-4 grid grid-cols-[1.5rem_1fr] gap-3">
                      <span className="text-sm pt-1.5 text-mute">{dot(v.id)}</span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          <span className="font-display text-3xl">{v.phrase}</span>
                          {v.important && <span className="label">★</span>}
                          {v.extra && <span className="label">+ extra</span>}
                          <span className="text-sm text-mute">{v.meaning}</span>
                        </div>
                        <p className="font-display italic text-xl text-mute mt-1 leading-snug">
                          {v.before}
                          <span className="text-fg underline underline-offset-4 decoration-2 not-italic">{v.answer}</span>
                          {v.after}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            {groups.length === 0 && <p className="text-mute">Nothing matches that.</p>}
          </div>
        </>
      )}
    </div>
  );
}
