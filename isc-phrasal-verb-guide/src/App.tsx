import { useEffect, useState } from "react";
import { useProgress } from "./lib/useProgress";
import Today from "./components/Today";
import Practice from "./components/Practice";
import Mock from "./components/Mock";
import Library from "./components/Library";
import Session from "./components/Session";

const TABS = [
  { id: "today", label: "Today" },
  { id: "practice", label: "Practice" },
  { id: "mock", label: "Mock" },
  { id: "library", label: "Library" },
];

export default function App() {
  const api = useProgress();
  const [tab, setTab] = useState("today");
  const [session, setSession] = useState<{ ids: number[]; title: string } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab, session]);

  if (session) {
    return (
      <Session
        key={session.title + session.ids.join(",")}
        ids={session.ids}
        title={session.title}
        api={api}
        onExit={() => setSession(null)}
      />
    );
  }

  const start = (ids: number[], title: string) => setSession({ ids, title });

  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-20 bg-bg/90 backdrop-blur border-b border-fg">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={() => setTab("today")} className="font-display text-2xl leading-none tracking-tight">
            Particle<span className="italic">.</span>
          </button>
          <div className="flex gap-1 sm:gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                data-on={tab === t.id}
                className="font-mono text-[11px] tracking-[0.12em] uppercase px-2.5 sm:px-3 py-1.5 text-mute hover:text-fg data-[on=true]:bg-fg data-[on=true]:text-bg transition-colors"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main>
        {tab === "today" && <Today api={api} onStart={start} onGo={setTab} />}
        {tab === "practice" && <Practice api={api} onStart={start} />}
        {tab === "mock" && <Mock api={api} />}
        {tab === "library" && <Library api={api} />}
      </main>

      <footer className="border-t border-line mt-10">
        <div className="max-w-5xl mx-auto px-6 py-8 flex justify-between label">
          <span>Particle — ISC Class 12 English Language</span>
          <span>Progress saved on this device</span>
        </div>
      </footer>
    </div>
  );
}
