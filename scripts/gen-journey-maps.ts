// Pinta o fundo dos mapas das Viagens de Paulo (Gemini), sempre por cima
// do contorno geográfico real, para o litoral não sair do lugar. Rota,
// números e nomes são desenhados pela tela, nunca pela IA.
// Uso: npx tsx scripts/gen-journey-maps.ts [id1,id2]
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import sharp from "sharp";
import { journeyFrame } from "../src/lib/bible-map/journey-frame";
import { journeyRoute, JOURNEYS } from "../src/lib/bible-map/journeys-data";
import { LAND_PATH, MAP_HEIGHT, MAP_WIDTH } from "../src/lib/bible-map/mediterranean-map";

const env = Object.fromEntries(
  fs
    .readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")];
    }),
);

const PROMPT = `Repaint this simple flat map as a beautiful antique hand-painted map on aged parchment, like a 19th-century illustrated Bible atlas.
CRITICAL: keep every coastline, island, bay and sea EXACTLY in the same position, shape and scale as in the reference image. Do not move, add, remove, zoom or crop any land or water. Same framing, edge to edge, no border, no margin, no frame.
Land: warm parchment and ochre with soft painted relief, small hand-drawn mountain ranges and a few tiny trees in muted green. Sea: muted teal blue with delicate engraved wave lines, darker near the coast. Coastline drawn in a fine sepia ink line.
ABSOLUTELY NO text, letters, numbers, labels, city markers, routes, arrows, compass rose, cartouche or ships.`;

async function main() {
  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  const only = process.argv[2]?.split(",");
  fs.mkdirSync("public/mapa/viagens-de-paulo", { recursive: true });

  for (const journey of JOURNEYS) {
    const out = `public/mapa/viagens-de-paulo/mapa-${journey.id}.webp`;
    if (only ? !only.includes(journey.id) : fs.existsSync(out)) continue;
    const f = journeyFrame(journeyRoute(journey));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200" viewBox="${f.x} ${f.y} ${f.width} ${f.height}"><rect x="-20" y="-20" width="${MAP_WIDTH + 40}" height="${MAP_HEIGHT + 40}" fill="#7fb0b5"/><path d="${LAND_PATH}" fill="#ead7a8" stroke="#6b4a24" stroke-width="${f.width / 500}"/></svg>`;
    const base = await sharp(Buffer.from(svg)).png().toBuffer();

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await ai.models.generateContent({
          model: process.env.IMG_MODEL || "gemini-3-pro-image",
          contents: [
            { inlineData: { mimeType: "image/png", data: base.toString("base64") } },
            { text: PROMPT },
          ],
          config: {
            responseModalities: ["IMAGE"],
            imageConfig: { aspectRatio: "4:3", imageSize: "2K" },
          },
        });
        const part = res.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
        if (!part?.inlineData?.data) throw new Error("sem imagem");
        await sharp(Buffer.from(part.inlineData.data, "base64"))
          .resize(1600, 1200, { fit: "fill" })
          .webp({ quality: 80 })
          .toFile(out);
        console.log("ok", journey.id, fs.statSync(out).size);
        break;
      } catch (error) {
        console.log("erro", journey.id, attempt, String(error).slice(0, 200));
      }
    }
  }
}

main();
