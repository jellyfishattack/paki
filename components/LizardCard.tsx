"use client";

import type { Lizard } from "@/lib/types";
import { formatRelative } from "@/lib/format";

const accentMap: Record<Lizard["accent"], { ring: string; chip: string; tag: string }> = {
  moss: {
    ring: "from-moss-400 to-moss-600",
    chip: "bg-moss-100 text-moss-700",
    tag: "bg-moss-500",
  },
  sand: {
    ring: "from-sand-200 to-amber-400",
    chip: "bg-sand-100 text-amber-800",
    tag: "bg-amber-500",
  },
  amber: {
    ring: "from-amber-300 to-amber-600",
    chip: "bg-amber-100 text-amber-800",
    tag: "bg-amber-600",
  },
  stone: {
    ring: "from-stone-300 to-stone-600",
    chip: "bg-stone-100 text-stone-700",
    tag: "bg-stone-500",
  },
};

type Props = {
  lizard: Lizard;
  onLogFeeding: (id: string) => void;
  onLogShedding: (id: string) => void;
};

export function LizardCard({ lizard, onLogFeeding, onLogShedding }: Props) {
  const accent = accentMap[lizard.accent];
  const lastFeed = lizard.feedings[lizard.feedings.length - 1];
  const lastShed = lizard.sheddings[lizard.sheddings.length - 1];
  const initial = lizard.name.charAt(0);

  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70">
      <header className="flex items-center gap-3">
        <div
          className={`flex size-12 items-center justify-center rounded-full bg-gradient-to-br ${accent.ring} text-lg font-bold text-white shadow-inner`}
          aria-hidden
        >
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-semibold text-stone-900">{lizard.name}</h2>
          <p className="truncate text-sm text-stone-500">{lizard.species}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${accent.chip}`}
        >
          #{lizard.id.split("-")[0]}
        </span>
      </header>

      <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-stone-50 px-3 py-2">
          <dt className="text-stone-500">최근 급여</dt>
          <dd className="mt-0.5 font-semibold text-stone-800">{formatRelative(lastFeed)}</dd>
        </div>
        <div className="rounded-xl bg-stone-50 px-3 py-2">
          <dt className="text-stone-500">최근 탈피</dt>
          <dd className="mt-0.5 font-semibold text-stone-800">{formatRelative(lastShed)}</dd>
        </div>
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onLogFeeding(lizard.id)}
          className="flex h-12 items-center justify-center rounded-xl bg-moss-600 px-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] active:bg-moss-700"
        >
          먹이 급여 완료
        </button>
        <button
          type="button"
          onClick={() => onLogShedding(lizard.id)}
          className="flex h-12 items-center justify-center rounded-xl bg-white px-3 text-sm font-semibold text-moss-700 shadow-sm ring-1 ring-moss-600/40 transition active:scale-[0.98] active:bg-moss-50"
        >
          탈피 기록
        </button>
      </div>
    </article>
  );
}
