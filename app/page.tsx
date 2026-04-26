"use client";

import { useEffect, useState } from "react";
import { LizardCard } from "@/components/LizardCard";
import { Toast } from "@/components/Toast";
import { loadLizards, saveLizards, seedLizards } from "@/lib/storage";
import type { Lizard, LogKind } from "@/lib/types";

export default function HomePage() {
  const [lizards, setLizards] = useState<Lizard[]>(seedLizards);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setLizards(loadLizards());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveLizards(lizards);
  }, [lizards, hydrated]);

  const appendLog = (id: string, kind: LogKind) => {
    const stamp = new Date().toISOString();
    setLizards((prev) =>
      prev.map((l) =>
        l.id !== id
          ? l
          : kind === "feeding"
            ? { ...l, feedings: [...l.feedings, stamp] }
            : { ...l, sheddings: [...l.sheddings, stamp] },
      ),
    );
    const target = lizards.find((l) => l.id === id);
    setToast(
      kind === "feeding"
        ? `${target?.name ?? "도마뱀"} 급여 기록 완료`
        : `${target?.name ?? "도마뱀"} 탈피 기록 완료`,
    );
  };

  const today = new Date().toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
  });

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-stone-200/70 bg-sand-50/85 px-5 pb-3 pt-6 backdrop-blur">
        <p className="text-xs font-medium text-moss-600">{today}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
          내 도마뱀 목록
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          오늘의 급여와 탈피를 한 번의 터치로 기록하세요.
        </p>
      </header>

      <main className="flex-1 px-4 py-4">
        <ul className="flex flex-col gap-3">
          {lizards.map((lizard) => (
            <li key={lizard.id}>
              <LizardCard
                lizard={lizard}
                onLogFeeding={(id) => appendLog(id, "feeding")}
                onLogShedding={(id) => appendLog(id, "shedding")}
              />
            </li>
          ))}
        </ul>
      </main>

      <footer className="px-5 pb-6 pt-2 text-center text-[11px] text-stone-400">
        모든 기록은 이 기기에만 저장됩니다 · LocalStorage v1
      </footer>

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
