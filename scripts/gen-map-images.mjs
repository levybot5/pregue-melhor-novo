// Gera as ilustrações do Mapa da Bíblia (Gemini, estilo atlas bíblico antigo).
// Uso: node scripts/gen-map-images.mjs scripts/map-scenes/linha-do-tempo.json [id1,id2]
// Sem ids, só gera as que ainda não existem. A pasta de saída tem o nome do
// arquivo de cenas: personagens.json → public/mapa/personagens/.
import { GoogleGenAI } from "@google/genai";
import sharp from "sharp";
import fs from "fs";
import path from "path";
const env = Object.fromEntries(fs.readFileSync(".env.local","utf8").split(/\r?\n/).filter(l=>l.includes("=")&&!l.startsWith("#")).map(l=>{const i=l.indexOf("=");return [l.slice(0,i).trim(),l.slice(i+1).trim().replace(/^["']|["']$/g,"")]}));
const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
const MODEL = process.env.IMG_MODEL || "gemini-3.1-flash-image";
const STYLE = "Vintage hand-painted biblical illustration, in the style of an antique 19th-century illustrated Bible atlas and classical oil painting. Warm parchment, sepia and ochre tones with muted teal blue, aged paper texture, soft painterly brushwork, reverent and dignified mood. Landscape composition that fills the whole frame, with no border, frame or page margin. ABSOLUTELY NO text, letters, words, numbers, labels, captions or signatures anywhere in the image. No modern objects. All people modestly and fully clothed; no nudity. God the Father is never shown as a human figure (represent His presence only as light).";
const scenes = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outDir = `public/mapa/${path.basename(process.argv[2], ".json")}`;
fs.mkdirSync(outDir, { recursive: true });
const only = process.argv[3] ? process.argv[3].split(",") : null;
const queue = Object.entries(scenes);
async function worker() {
  for (let item = queue.shift(); item; item = queue.shift()) {
  const [id, scene] = item;
  if (only && !only.includes(id)) continue;
  const out = `${outDir}/${id}.webp`;
  if (!only && fs.existsSync(out)) { console.log("skip", id); continue; }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await ai.models.generateContent({
        model: MODEL,
        contents: `${scene}\n\n${STYLE}`,
        config: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: "4:3" } },
      });
      const part = res.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
      if (!part) throw new Error("sem imagem: " + JSON.stringify(res.candidates?.[0]?.finishReason));
      const buf = Buffer.from(part.inlineData.data, "base64");
      await sharp(buf).resize(800, 600, { fit: "cover" }).webp({ quality: 78 }).toFile(out);
      console.log("ok", id, fs.statSync(out).size);
      break;
    } catch (e) {
      console.log("erro", id, attempt, String(e.message).slice(0, 200));
    }
  }
}
}
// Quatro imagens por vez.
await Promise.all([1, 2, 3, 4].map(worker));
