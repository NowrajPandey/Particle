import { useState } from "react";
import { ROOTS, VERBS } from "../data/verbs";
import type { ProgressApi } from "../lib/useProgress";
import { shuffle, weakIds } from "../lib/srs";
import { Label } from "./ui";

export default function Practice({
  api,
  onStart,
}: {
  api: ProgressApi;
  onStart: (ids: number[], title: string) => void;
}) {
  const { p } = api;
  const [root, setRoot] = useState<string | null>(null);
  const weak = weakIds(p);
  const seen = VERBS.filter((v) => p.cards[v.id]).map((v) => v.id);
  const important = VERBS.filter((v) => v.important).map((v) => v.id);
  const extras = VERBS.filter((v) => v.extra).map((v) => v.id);

  const modes = [
    {
      no: "A",
      t: "Weak spots",
      d: "Cards you've missed or struggle with. The fastest way to improve.",
      n: weak.length,
      go: () => onStart(shuffle(weak).slice(0, 20), "Weak spots"),
    },
    {
      no: "B",
      t: "Important 15",
      d: "A random set of [IMPORTANT]-tagged verbs — highest chance of appearing.",
      n: Math.min(15, important.length),
      go: () => onStart(shuffle(important).slice(0, 15), "Important 15"),
    },
    {
      no: "C",
      t: "Mixed review",
      d: "20 random cards you've already seen. Interleaved on purpose.",
      n: Math.min(20, seen.length),
      go: () => onStart(shuffle(seen).slice(0, 20), "Mixed review"),
    },
    {
      no: "D",
      t: "Extra verbs",
      d: "look forward to, keep up with, run out of, take over, find out, figure out, catch up with, ask for.",
      n: extras.length,
      go: () => onStart(shuffle(extras), "Extra verbs"),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 pb-32 pt-10 md:pt-16">
      <Label>Practice</Label>
      <h1 className="font-display text-6xl md:text-8xl leading-[0.95] mt-4 mb-4">Go further.</h1>
      <p className="text-mute max-w-lg mb-12">
        Already finished today's session? These drills use the same spaced-repetition engine, so
        every answer still counts.
      </p>

      <div className="border-t border-fg">
        {modes.map((m) => (
          <button
            key={m.no}
            disabled={m.n === 0}
            onClick={m.go}
            className="group w-full flex items-baseline gap-6 text-left py-6 border-b border-line hover:bg-fg hover:text-bg px-2 -mx-2 transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-fg"
          >
            <span className="label group-hover:text-bg w-6">{m.no}</span>
            <span className="flex-1">
              <span className="font-display text-4xl md:text-5xl block">{m.t}</span>
              <span className="text-sm text-mute group-hover:text-bg/70 block mt-1 max-w-xl">{m.d}</span>
            </span>
            <span className="font-display text-4xl tabular-nums">{m.n}</span>
          </button>
        ))}
      </div>

      <div className="mt-16">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-4xl">Drill a root verb</h2>
          <Label>E</Label>
        </div>
        <p className="text-sm text-mute mt-2 mb-6">Break, call, put, get… pick one and master every particle that goes with it.</p>
        <div className="flex flex-wrap gap-2">
          {ROOTS.map((r) => {
            const n = VERBS.filter((v) => v.root === r).length;
            return (
              <button key={r} className="chip" data-on={root === r} onClick={() => setRoot(root === r ? null : r)}>
                {r} · {n}
              </button>
            );
          })}
        </div>
        {root && (
          <button
            className="btn btn-solid mt-8"
            onClick={() =>
              onStart(
                shuffle(VERBS.filter((v) => v.root === root).map((v) => v.id)),
                `Drill · ${root}`
              )
            }
          >
            Start “{root}” drill →
          </button>
        )}
      </div>
    </div>
  );
}
