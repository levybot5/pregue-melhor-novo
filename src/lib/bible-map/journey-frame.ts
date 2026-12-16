import { MAP_HEIGHT, MAP_WIDTH, projectPoint } from "./mediterranean-map";

type Point = { x: number; y: number };

// Recorte 4:3 do mapa em volta da rota. Usado pela tela (JourneyMap) e
// pelo script que gera o fundo pintado (scripts/gen-journey-maps.ts): os
// dois precisam do MESMO recorte para a rota cair no lugar certo. Mudou
// uma rota? Gere o fundo dela de novo.
export function journeyFrame(route: [number, number][]) {
  const points: Point[] = route.map((at) => projectPoint(...at));
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const boxWidth = Math.max(...xs) - Math.min(...xs);
  const boxHeight = Math.max(...ys) - Math.min(...ys);
  const width = Math.min(
    Math.max(boxWidth * 1.22, boxHeight * 1.3 * (4 / 3)),
    MAP_WIDTH,
    MAP_HEIGHT * (4 / 3),
  );
  const height = width * 0.75;
  const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);
  const round = (value: number) => Math.round(value * 10) / 10;
  return {
    x: round(clamp((Math.min(...xs) + Math.max(...xs)) / 2 - width / 2, MAP_WIDTH - width)),
    y: round(clamp((Math.min(...ys) + Math.max(...ys)) / 2 - height / 2, MAP_HEIGHT - height)),
    width: round(width),
    height: round(height),
  };
}
