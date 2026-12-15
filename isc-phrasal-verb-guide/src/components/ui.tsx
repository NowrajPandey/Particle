import type { ReactNode } from "react";
import type { Verb } from "../data/verbs";

export function Sentence({
  v,
  reveal,
  className = "",
}: {
  v: Verb;
  reveal?: boolean;
  className?: string;
}) {
  return (
    <p className={`font-display leading-[1.15] ${className}`}>
      {v.before}
      {reveal ? (
        <mark className="bg-fg text-bg px-[0.25em] mx-[0.1em] not-italic">{v.answer}</mark>
      ) : (
        <span className="blank-line" aria-label="blank">
          &nbsp;
        </span>
      )}
      {v.after}
    </p>
  );
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`label ${className}`}>{children}</span>;
}

export function Stat({ n, label }: { n: ReactNode; label: string }) {
  return (
    <div>
      <div className="font-display text-6xl md:text-7xl leading-none tabular-nums">{n}</div>
      <div className="label mt-2">{label}</div>
    </div>
  );
}

export function Section({
  no,
  title,
  children,
  right,
}: {
  no: string;
  title: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <section className="border-t border-fg pt-6 mt-16">
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <div className="flex items-baseline gap-4">
          <span className="label">{no}</span>
          <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}
