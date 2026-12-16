import {
  LAND_PATH,
  MAP_HEIGHT,
  MAP_WIDTH,
  projectPoint,
} from "@/lib/bible-map/mediterranean-map";
import type { Journey } from "@/lib/bible-map/journeys-data";

// Mapa de uma viagem de Paulo: recorte do Mediterrâneo com a rota
// tracejada e os números das paradas (a lista abaixo do mapa dá os
// nomes). Cores fixas de pergaminho, iguais no tema claro e no escuro.
export function JourneyMap({ journey }: { journey: Journey }) {
  const points = journey.stops.map((stop) => projectPoint(...stop.at));
  const route = [
    ...journey.stops.flatMap((stop) => [...(stop.via ?? []), stop.at]).map((at) =>
      projectPoint(...at),
    ),
    ...(journey.returnPath ?? []).map((at) => projectPoint(...at)),
  ];

  // Recorte em 4:3 em volta da rota, sem sair do desenho.
  const xs = route.map((p) => p.x);
  const ys = route.map((p) => p.y);
  const boxWidth = Math.max(...xs) - Math.min(...xs);
  const boxHeight = Math.max(...ys) - Math.min(...ys);
  const width = Math.min(Math.max(boxWidth * 1.2, boxHeight * 1.25 * (4 / 3)), MAP_WIDTH);
  const height = Math.min(width * 0.75, MAP_HEIGHT);
  const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);
  const x = clamp((Math.min(...xs) + Math.max(...xs)) / 2 - width / 2, MAP_WIDTH - width);
  const y = clamp((Math.min(...ys) + Math.max(...ys)) / 2 - height / 2, MAP_HEIGHT - height);
  const unit = width / 100;

  return (
    <svg
      viewBox={`${x} ${y} ${width} ${height}`}
      role="img"
      aria-label={`Mapa da viagem: ${journey.stops.map((stop) => stop.place).join(", ")}`}
      className="w-full rounded-2xl border border-card-border"
    >
      <rect x={-20} y={-20} width={MAP_WIDTH + 40} height={MAP_HEIGHT + 40} fill="#a9c3c4" />
      <path d={LAND_PATH} fill="#efe0bd" stroke="#9a7b4a" strokeWidth={unit * 0.25} />
      <polyline
        points={route.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="#9f2f1f"
        strokeWidth={unit * 0.7}
        strokeDasharray={`${unit * 1.8} ${unit * 1.2}`}
        strokeLinejoin="round"
      />
      {journey.stops.map((stop, i) => {
        const cx = points[i].x + (stop.nudge?.[0] ?? 0) * unit;
        const cy = points[i].y + (stop.nudge?.[1] ?? 0) * unit;
        return (
          <g key={stop.place}>
            {stop.nudge && (
              <line
                x1={points[i].x}
                y1={points[i].y}
                x2={cx}
                y2={cy}
                stroke="#2b1d12"
                strokeWidth={unit * 0.3}
              />
            )}
            <circle cx={points[i].x} cy={points[i].y} r={unit * 0.9} fill="#2b1d12" />
            <circle
              cx={cx}
              cy={cy}
              r={unit * 2.6}
              fill="#9f2f1f"
              stroke="#fff8e7"
              strokeWidth={unit * 0.5}
            />
            <text
              x={cx}
              y={cy}
              dy="0.35em"
              textAnchor="middle"
              fontSize={unit * 3.2}
              fontWeight={700}
              fill="#fff8e7"
            >
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
