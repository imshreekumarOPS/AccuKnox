import type { Chart, Segment } from "@/lib/types";
import { NoDataIcon } from "./icons";

function Legend({ segments, className = "" }: { segments: Segment[]; className?: string }) {
  return (
    <ul className={`chart-fade space-y-2.5 text-sm text-slate-700 ${className}`}>
      {segments.map((s) => (
        <li key={s.label} className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
          {s.label} ({s.value.toLocaleString()})
        </li>
      ))}
    </ul>
  );
}

function Donut({ chart }: { chart: Extract<Chart, { type: "donut" }> }) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const sum = chart.segments.reduce((a, s) => a + s.value, 0) || 1;
  const arcs = chart.segments.map((s, i) => {
    const len = (s.value / sum) * circ;
    const offset = chart.segments.slice(0, i).reduce((a, p) => a + (p.value / sum) * circ, 0);
    return { s, len, offset };
  });
  return (
    <div className="flex h-full items-center gap-6">
      <svg viewBox="0 0 120 120" className="size-40 shrink-0" role="img" aria-label="Donut chart">
        <g transform="rotate(-90 60 60)">
          {arcs.map(({ s, len, offset }, i) => (
            <circle
              key={s.label}
              className="chart-arc"
              style={{ "--circ": circ, animationDelay: `${i * 120}ms` } as React.CSSProperties}
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="18"
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-offset}
            />
          ))}
        </g>
        <g className="chart-fade">
          <text x="60" y="58" textAnchor="middle" className="fill-slate-900 text-[16px] font-bold">
            {chart.total.toLocaleString()}
          </text>
          <text x="60" y="70" textAnchor="middle" className="fill-slate-500 text-[9px]">
            {chart.totalLabel}
          </text>
        </g>
      </svg>
      <Legend segments={chart.segments} />
    </div>
  );
}

function StackBar({ chart }: { chart: Extract<Chart, { type: "stackbar" }> }) {
  const sum = chart.segments.reduce((a, s) => a + s.value, 0) || 1;
  return (
    <div className="pt-2">
      <p className="chart-fade mb-3 text-sm text-slate-600">
        <span className="mr-1.5 text-2xl font-semibold text-slate-900">{chart.total.toLocaleString()}</span>
        {chart.totalLabel}
      </p>
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
        {chart.segments.map((s) => (
          <div key={s.label} className="chart-seg" style={{ width: `${(s.value / sum) * 100}%`, background: s.color }} />
        ))}
      </div>
      <Legend segments={chart.segments} className="mt-4 grid grid-cols-2 gap-x-4" />
    </div>
  );
}

export function NoData() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400">
      <NoDataIcon />
      <p className="text-sm text-slate-500">No Graph data available!</p>
    </div>
  );
}

export function ChartView({ chart }: { chart: Chart }) {
  if (chart.type === "donut") return <Donut chart={chart} />;
  if (chart.type === "stackbar") return <StackBar chart={chart} />;
  return <NoData />;
}
