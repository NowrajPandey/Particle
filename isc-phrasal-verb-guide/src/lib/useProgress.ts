import { useCallback, useEffect, useState } from "react";
import { applyGrade, dayKey, dayNumber, emptyProgress, type Grade, type Progress } from "./srs";

const KEY = "phrasal-progress-v1";

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    const base = emptyProgress();
    return { ...base, ...parsed, settings: { ...base.settings, ...(parsed.settings || {}) } };
  } catch {
    return emptyProgress();
  }
}

export function useProgress() {
  const [p, setP] = useState<Progress>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* ignore */
    }
    document.documentElement.classList.toggle("dark", p.settings.dark);
  }, [p]);

  const review = useCallback((id: number, grade: Grade) => {
    setP((prev) => {
      const today = dayNumber();
      const was = prev.cards[id];
      const k = dayKey();
      const l = prev.log[k] ?? { reviews: 0, correct: 0, fresh: 0 };
      return {
        ...prev,
        cards: { ...prev.cards, [id]: applyGrade(was, grade, today) },
        log: {
          ...prev.log,
          [k]: {
            reviews: l.reviews + 1,
            correct: l.correct + (grade > 0 ? 1 : 0),
            fresh: l.fresh + (was ? 0 : 1),
          },
        },
      };
    });
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => setP(fn), []);
  const reset = useCallback(() => setP(emptyProgress()), []);

  return { p, review, update, reset };
}

export type ProgressApi = ReturnType<typeof useProgress>;
