import initialData from "@/data/dashboard.json";
import type { DashboardData } from "./types";

const STORAGE_KEY = "cnapp-dashboard-v1";
const initial = initialData as unknown as DashboardData;

let state: DashboardData | null = null;
const listeners = new Set<() => void>();

/** No backend: the JSON file is the seed, localStorage keeps the user's edits. */
export function getSnapshot(): DashboardData {
  if (state === null) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state = raw ? (JSON.parse(raw) as DashboardData) : initial;
    } catch {
      state = initial;
    }
  }
  return state;
}

export const getServerSnapshot = () => initial;

export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function commit(next: DashboardData) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep in-memory state only */
  }
  listeners.forEach((l) => l());
}

export function setWidgetVisibility(visibility: Record<string, boolean>) {
  const data = getSnapshot();
  commit({
    ...data,
    categories: data.categories.map((c) => ({
      ...c,
      widgets: c.widgets.map((w) =>
        w.id in visibility ? { ...w, visible: visibility[w.id] } : w,
      ),
    })),
  });
}

export function removeWidget(widgetId: string) {
  setWidgetVisibility({ [widgetId]: false });
}

export function addWidget(categoryId: string, name: string, text: string) {
  const data = getSnapshot();
  commit({
    ...data,
    categories: data.categories.map((c) =>
      c.id === categoryId
        ? {
            ...c,
            widgets: [
              ...c.widgets,
              { id: crypto.randomUUID(), name, text, visible: true },
            ],
          }
        : c,
    ),
  });
}

export function resetDashboard() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  commit(initial);
}
