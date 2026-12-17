"use client";

import { useMemo, useState } from "react";
import type { DashboardData } from "@/lib/types";
import { matchesQuery } from "@/lib/search";
import { CloseIcon, SearchIcon } from "./icons";

export function ManageDrawer({
  data,
  initialTab,
  onClose,
  onConfirm,
}: {
  data: DashboardData;
  initialTab: string;
  onClose: () => void;
  onConfirm: (visibility: Record<string, boolean>) => void;
}) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState("");
  // draft copy: nothing changes on the dashboard until Confirm
  const [draft, setDraft] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.categories.flatMap((c) => c.widgets.map((w) => [w.id, w.visible]))),
  );

  const searching = query.trim().length > 0;
  const rows = useMemo(() => {
    if (searching) {
      return data.categories.flatMap((c) =>
        c.widgets.filter((w) => matchesQuery(w, query)).map((w) => ({ w, label: c.tab })),
      );
    }
    const cat = data.categories.find((c) => c.id === tab) ?? data.categories[0];
    return cat.widgets.map((w) => ({ w, label: "" }));
  }, [data, tab, query, searching]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40" onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <aside role="dialog" aria-modal="true" aria-label="Add Widget" className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#0f1b4d] px-5 py-3 text-white">
          <h2 className="text-base font-semibold">Add Widget</h2>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 hover:bg-white/10"><CloseIcon /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="mb-4 text-base text-slate-700">Personalise your dashboard by adding the following widget</p>

          <div className="relative mb-3">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" width={14} height={14} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all widgets…"
              aria-label="Search all widgets"
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />
          </div>

          {!searching && (
            <div role="tablist" className="mb-4 flex gap-6 border-b border-slate-200">
              {data.categories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={tab === c.id}
                  onClick={() => setTab(c.id)}
                  className={`-mb-px border-b-2 pb-2 text-base ${
                    tab === c.id ? "border-[#0f1b4d] font-semibold text-[#0f1b4d]" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {c.tab}
                </button>
              ))}
            </div>
          )}

          <ul className="space-y-2">
            {rows.map(({ w, label }) => (
              <li key={w.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-300 px-3 py-3 text-base text-slate-800 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={draft[w.id]}
                    onChange={(e) => setDraft({ ...draft, [w.id]: e.target.checked })}
                    className="size-4 accent-[#0f1b4d]"
                  />
                  <span className="flex-1">{w.name}</span>
                  {label && <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">{label}</span>}
                </label>
              </li>
            ))}
            {rows.length === 0 && <li className="py-6 text-center text-sm text-slate-500">No widgets found.</li>}
          </ul>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-200 px-5 py-4">
          <button onClick={onClose} className="rounded-lg border border-[#0f1b4d] px-6 py-2.5 text-base font-medium text-[#0f1b4d] hover:bg-slate-50">Cancel</button>
          <button onClick={() => onConfirm(draft)} className="rounded-lg bg-[#0f1b4d] px-6 py-2.5 text-base font-medium text-white hover:bg-[#1a2a6c]">Confirm</button>
        </div>
      </aside>
    </div>
  );
}
