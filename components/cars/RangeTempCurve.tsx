import type { CurvePoint } from "@/lib/cars/derive";

// Range-vs-temperature curve (SPEC §6). Pure SVG, computed client-side from the
// engine's output (points passed in). No chart library — self-contained.

const W = 640;
const H = 300;
const PAD = { top: 16, right: 16, bottom: 40, left: 52 };

function niceCeil(v: number): number {
  const step = v > 300 ? 50 : v > 100 ? 25 : 10;
  return Math.ceil(v / step) * step;
}

export function RangeTempCurve({ curve }: { curve: CurvePoint[] }) {
  if (curve.length === 0) return null;

  const temps = curve.map((p) => p.ambient_c);
  const tMin = Math.min(...temps);
  const tMax = Math.max(...temps);
  const yMax = niceCeil(Math.max(...curve.map((p) => p.miles)));

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const x = (t: number) =>
    PAD.left + ((t - tMin) / (tMax - tMin)) * plotW;
  const y = (mi: number) => PAD.top + plotH - (mi / yMax) * plotH;

  const line = curve
    .map((p) => `${x(p.ambient_c).toFixed(1)},${y(p.miles).toFixed(1)}`)
    .join(" ");

  const yTicks = 4;
  const yTickVals = Array.from({ length: yTicks + 1 }, (_, i) =>
    Math.round((yMax / yTicks) * i),
  );
  const xTickVals = curve
    .filter((_, i) => i % 2 === 0)
    .map((p) => p.ambient_c);

  return (
    <figure className="mt-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Estimated range against ambient temperature at 60 mph"
      >
        {/* y gridlines + labels */}
        {yTickVals.map((v) => (
          <g key={`y${v}`}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(v)}
              y2={y(v)}
              stroke="#e5e7eb"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 8}
              y={y(v) + 4}
              textAnchor="end"
              fontSize={12}
              fill="#6b7280"
            >
              {v}
            </text>
          </g>
        ))}

        {/* x labels */}
        {xTickVals.map((t) => (
          <text
            key={`x${t}`}
            x={x(t)}
            y={H - PAD.bottom + 20}
            textAnchor="middle"
            fontSize={12}
            fill="#6b7280"
          >
            {t}°
          </text>
        ))}

        {/* axis titles */}
        <text
          x={PAD.left + plotW / 2}
          y={H - 4}
          textAnchor="middle"
          fontSize={12}
          fill="#374151"
        >
          Ambient temperature (°C)
        </text>

        {/* the curve */}
        <polyline
          points={line}
          fill="none"
          stroke="#0F6E56"
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {curve.map((p) => (
          <circle
            key={p.ambient_c}
            cx={x(p.ambient_c)}
            cy={y(p.miles)}
            r={3}
            fill="#0F6E56"
          />
        ))}
      </svg>
      <figcaption className="mt-1 text-xs text-gray-500">
        Estimated range at 60 mph across ambient temperature, at your selected
        battery health. Miles on the vertical axis.
      </figcaption>
    </figure>
  );
}
