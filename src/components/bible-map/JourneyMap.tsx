import Link from "next/link";
import { journeyFrame } from "@/lib/bible-map/journey-frame";
import { journeyRoute, stopCity, type Journey } from "@/lib/bible-map/journeys-data";
import { projectPoint } from "@/lib/bible-map/mediterranean-map";

const INK = "#2b1d12";
const RED = "#9f2f1f";
const PAPER = "#fff8e7";

// Mapa de uma viagem de Paulo: fundo pintado (scripts/gen-journey-maps.ts)
// com a rota, os números e os nomes desenhados por cima. Cada parada é um
// link para a página da cidade. `current` destaca a parada aberta.
export function JourneyMap({ journey, current }: { journey: Journey; current?: string }) {
  const path = journeyRoute(journey);
  const route = path.map((at) => projectPoint(...at));
  const frame = journeyFrame(path);
  const unit = frame.width / 100;

  // Setas no meio dos trechos longos, para mostrar a direção. Onde a volta
  // repete o caminho da ida, fica só a seta da ida.
  const seen = new Set<string>();
  const arrows = route.slice(1).flatMap((to, i) => {
    const from = route[i];
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const middle = `${Math.round(from.x + to.x)},${Math.round(from.y + to.y)}`;
    if (length < unit * 9 || seen.has(middle)) return [];
    seen.add(middle);
    const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
    return [{ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, angle }];
  });
  const line = route.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="flex flex-col gap-2">
      <input type="checkbox" id={`ampliar-${journey.id}`} className="peer sr-only" />
      <div className="overflow-auto overscroll-x-contain rounded-2xl border border-card-border peer-checked:[&>svg]:w-[230%] sm:peer-checked:[&>svg]:w-[180%]">
        <svg
          viewBox={`${frame.x} ${frame.y} ${frame.width} ${frame.height}`}
          role="group"
          aria-label={`Mapa da viagem: ${journey.stops.map((stop) => stopCity(stop).name).join(", ")}`}
          className="block w-full max-w-none"
        >
          <image
            href={`/mapa/viagens-de-paulo/mapa-${journey.id}.webp`}
            x={frame.x}
            y={frame.y}
            width={frame.width}
            height={frame.height}
            preserveAspectRatio="none"
          />
          <polyline
            points={line}
            fill="none"
            stroke={PAPER}
            strokeOpacity={0.75}
            strokeWidth={unit * 1.3}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <polyline
            points={line}
            fill="none"
            stroke={RED}
            strokeWidth={unit * 0.65}
            strokeDasharray={`${unit * 1.7} ${unit * 0.9}`}
            strokeLinejoin="round"
          />
          {arrows.map((arrow) => (
            <path
              key={`${arrow.x}-${arrow.y}-${arrow.angle}`}
              d={`M${unit * 1.5} 0 L${-unit} ${unit * 1.2} L${-unit * 0.4} 0 L${-unit} ${-unit * 1.2} Z`}
              transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.angle})`}
              fill={RED}
              stroke={PAPER}
              strokeWidth={unit * 0.3}
            />
          ))}
          {journey.stops.map((stop, i) => {
            const city = stopCity(stop);
            const point = projectPoint(...city.at);
            const cx = point.x + (stop.nudge?.[0] ?? 0) * unit;
            const cy = point.y + (stop.nudge?.[1] ?? 0) * unit;
            const side = stop.label ?? "right";
            const active = stop.city === current;
            const radius = unit * (active ? 3.1 : 2.4);
            const gap = radius + unit * 0.8;
            return (
              <Link
                key={stop.city}
                href={`/mapa-biblia/viagens-de-paulo/${journey.id}/${stop.city}`}
                aria-label={`${i + 1}. ${city.name}`}
              >
                {stop.nudge && (
                  <line
                    x1={point.x}
                    y1={point.y}
                    x2={cx}
                    y2={cy}
                    stroke={INK}
                    strokeWidth={unit * 0.35}
                  />
                )}
                <circle cx={point.x} cy={point.y} r={unit * 0.8} fill={INK} />
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill={active ? INK : RED}
                  stroke={PAPER}
                  strokeWidth={unit * 0.5}
                />
                <text
                  x={cx}
                  y={cy}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={unit * 2.9}
                  fontWeight={700}
                  fill={PAPER}
                >
                  {i + 1}
                </text>
                <text
                  x={cx + (side === "right" ? gap : side === "left" ? -gap : 0)}
                  y={cy + (side === "top" ? -gap : side === "bottom" ? gap + unit * 2.2 : 0)}
                  dy={side === "left" || side === "right" ? "0.35em" : 0}
                  textAnchor={side === "right" ? "start" : side === "left" ? "end" : "middle"}
                  fontSize={unit * 3}
                  fontWeight={700}
                  fill={INK}
                  stroke={PAPER}
                  strokeWidth={unit * 0.8}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {city.short}
                </text>
              </Link>
            );
          })}
        </svg>
      </div>
      <label
        htmlFor={`ampliar-${journey.id}`}
        className="cursor-pointer self-start rounded-full border border-card-border bg-card px-3 py-1.5 text-sm font-medium text-foreground peer-checked:[&>span:first-child]:hidden peer-focus-visible:ring-2 peer-focus-visible:ring-primary [&>span:last-child]:hidden peer-checked:[&>span:last-child]:inline"
      >
        <span>Ampliar o mapa</span>
        <span>Ver o mapa inteiro</span>
      </label>
    </div>
  );
}
