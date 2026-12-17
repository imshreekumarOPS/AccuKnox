import type { Widget } from "./types";

export function matchesQuery(w: Widget, query: string) {
  const q = query.trim().toLowerCase();
  return !q || w.name.toLowerCase().includes(q) || w.text.toLowerCase().includes(q);
}

/** A widget "has data" when it shows a chart with values, or has non-empty text. */
export function hasData(w: Widget) {
  if (w.chart) return w.chart.type !== "empty";
  return w.text.trim().length > 0;
}
