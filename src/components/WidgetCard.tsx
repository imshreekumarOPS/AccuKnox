import type { Widget } from "@/lib/types";
import { ChartView } from "./Charts";
import { CloseIcon, PlusIcon } from "./icons";

export function WidgetCard({ widget, onRemove }: { widget: Widget; onRemove: () => void }) {
  return (
    <article className="group relative flex min-h-64 flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">{widget.name}</h3>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${widget.name}`}
          title="Remove widget"
          className="-mr-1 -mt-1 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-indigo-500"
        >
          <CloseIcon />
        </button>
      </header>
      <div className="flex-1">
        {widget.chart ? (
          <ChartView chart={widget.chart} />
        ) : (
          <p className="text-base leading-relaxed text-slate-600">{widget.text}</p>
        )}
      </div>
    </article>
  );
}

export function AddWidgetCard({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
      <button
        type="button"
        onClick={onClick}
        className="flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-600 transition hover:border-indigo-400 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-500"
      >
        <PlusIcon width={14} height={14} /> Add Widget
      </button>
    </div>
  );
}
