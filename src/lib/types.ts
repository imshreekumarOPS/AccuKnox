export type Segment = { label: string; value: number; color: string };

type Measured = { total: number; totalLabel: string; segments: Segment[] };

export type Chart =
  | ({ type: "donut" } & Measured)
  | ({ type: "stackbar" } & Measured)
  | { type: "empty" };

export type Widget = {
  id: string;
  name: string;
  text: string;
  /** true = shown on the dashboard; false = exists in the catalog but is removed from the dashboard */
  visible: boolean;
  chart?: Chart;
};

export type Category = {
  id: string;
  /** short label used for the tabs in the Add Widget drawer */
  tab: string;
  name: string;
  widgets: Widget[];
};

export type DashboardData = { title: string; categories: Category[] };
