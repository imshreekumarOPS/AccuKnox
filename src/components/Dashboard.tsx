"use client";

import { useState, useSyncExternalStore } from "react";
import {
  addWidget,
  getServerSnapshot,
  getSnapshot,
  removeWidget,
  resetDashboard,
  setWidgetVisibility,
  subscribe,
} from "@/lib/store";
import { hasData, matchesQuery } from "@/lib/search";
import type { Widget } from "@/lib/types";
import { AddWidgetPanel } from "./AddWidgetPanel";
import { ConfirmDialog } from "./ConfirmDialog";
import { TimeRangeSelect } from "./TimeRangeSelect";
import { ManageDrawer } from "./ManageDrawer";
import { AddWidgetCard, WidgetCard } from "./WidgetCard";
import { BellIcon, MoreIcon, PlusIcon, RefreshIcon, SearchIcon } from "./icons";

const RANGES = ["Last 2 days", "Last 7 days", "Last 30 days"];

export function Dashboard() {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [query, setQuery] = useState("");
  const [range, setRange] = useState(RANGES[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<string | null>(null);
  const [panelCat, setPanelCat] = useState<string | null>(null);
  const [pendingRemove, setPendingRemove] = useState<Widget | null>(null);

  const searching = query.trim().length > 0;
  const panelCategory = data.categories.find((c) => c.id === panelCat);

  // widgets holding data/values ask for confirmation; empty ones are removed straight away
  const requestRemove = (w: Widget) => (hasData(w) ? setPendingRemove(w) : removeWidget(w.id));
  const sections = data.categories
    .map((c) => ({ ...c, shown: c.widgets.filter((w) => w.visible && matchesQuery(w, query)) }))
    .filter((c) => !searching || c.shown.length > 0);

  return (
    <div className="min-h-screen bg-[#e9eef6] text-slate-900">
      <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-6 py-2.5">
        <nav className="text-sm text-slate-500">
          Home <span className="mx-1">&gt;</span> <span className="font-semibold text-[#0f1b4d]">Dashboard V2</span>
        </nav>
        <div className="relative mx-auto w-full max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" width={14} height={14} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything..."
            aria-label="Search widgets"
            className="w-full rounded-md border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>
        <BellIcon className="text-slate-500" />
        <div className="size-7 rounded-full bg-slate-300" aria-hidden />
      </header>

      <main className="mx-auto max-w-[1400px] px-6 py-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">{data.title}</h1>
          <div className="relative flex items-center gap-2">
            <button
              onClick={() => setDrawerTab(data.categories[0].id)}
              className="flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:border-indigo-400"
            >
              Add Widget <PlusIcon width={13} height={13} />
            </button>
            <button onClick={() => location.reload()} aria-label="Refresh" className="flex size-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:border-indigo-400">
              <RefreshIcon width={14} height={14} />
            </button>
            <button onClick={() => setMenuOpen((o) => !o)} aria-label="More options" aria-expanded={menuOpen} className="flex size-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:border-indigo-400">
              <MoreIcon width={14} height={14} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-12 z-20 w-48 rounded-lg border border-slate-200 bg-white py-1 text-sm shadow-lg">
                <button
                  onClick={() => {
                    resetDashboard();
                    setMenuOpen(false);
                  }}
                  className="block w-full px-3 py-2 text-left hover:bg-slate-50"
                >
                  Reset to default
                </button>
              </div>
            )}
            <TimeRangeSelect value={range} options={RANGES} onChange={setRange} />
          </div>
        </div>

        {sections.map((cat) => (
          <section key={cat.id} className="mb-6" aria-labelledby={`cat-${cat.id}`}>
            <h2 id={`cat-${cat.id}`} className="mb-3 text-base font-semibold text-slate-800">{cat.name}</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {cat.shown.map((w) => (
                <WidgetCard key={w.id} widget={w} onRemove={() => requestRemove(w)} />
              ))}
              {!searching && <AddWidgetCard onClick={() => setPanelCat(cat.id)} />}
            </div>
          </section>
        ))}

        {searching && sections.length === 0 && (
          <p className="py-16 text-center text-sm text-slate-500">No widgets match “{query}”.</p>
        )}
      </main>

      {drawerTab && (
        <ManageDrawer
          data={data}
          initialTab={drawerTab}
          onClose={() => setDrawerTab(null)}
          onConfirm={(v) => {
            setWidgetVisibility(v);
            setDrawerTab(null);
          }}
        />
      )}
      {panelCategory && (
        <AddWidgetPanel
          categoryName={panelCategory.name}
          onClose={() => setPanelCat(null)}
          onAdd={(name, text) => {
            addWidget(panelCategory.id, name, text);
            setPanelCat(null);
          }}
        />
      )}
      {pendingRemove && (
        <ConfirmDialog
          title="Remove widget?"
          message={`"${pendingRemove.name}" contains data. It will be removed from the dashboard, and you can add it back later from the Add Widget panel.`}
          confirmLabel="Remove"
          onCancel={() => setPendingRemove(null)}
          onConfirm={() => {
            removeWidget(pendingRemove.id);
            setPendingRemove(null);
          }}
        />
      )}
    </div>
  );
}
