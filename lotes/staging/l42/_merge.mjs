// Junta as fatias do lote 40, deduplica (acervo + entre fatias), valida e grava lotes/lote40.json + .meta.json
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
const ROOT = new URL("../../../", import.meta.url).pathname;
const DIR = `${ROOT}lotes/staging/l42/`;
const OUT = process.env.OUT || "lote42";
const slugify = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const norm = (s) => { const k = String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC").toLowerCase().replace(/[^a-z0-9ᄀ-ᇿ぀-鿿가-힯]+/g, ""); return k.length >= 3 ? k : ""; };
const db = JSON.parse(readFileSync(`${ROOT}database/doramas.json`, "utf8"));
const seenT = new Set(), seenP = new Set();
for (const d of db) { [d.titulo, d.titulo_br].filter(Boolean).forEach(t => seenT.add(norm(t))); if (norm(d.titulo_original)) seenT.add(norm(d.titulo_original) + "|" + d.ano); seenT.add(d.id); if (d.poster) seenP.add(d.poster); }
for (const f of readdirSync(`${ROOT}lotes`)) if (f.endsWith(".meta.json") && !f.startsWith(OUT)) for (const v of Object.values(JSON.parse(readFileSync(`${ROOT}lotes/${f}`, "utf8")))) if (v.poster) seenP.add(v.poster);
// Exceções conferidas à mão (mesmo título original, série diferente)
const PERMITIR = new Set(["Unmasked", "The Atypical Family"]);
// Barrados à mão pela linha editorial (na dúvida, fora)
const BARRAR = new Set(["A Model Family", "Love (ft. Marriage and Divorce)"]);
const BAN = ["bl","gl","boys love","girls love","yaoi","yuri","danmei","erotico","erótico","19+","sexo explicito","sexo explícito"];
const NIV = ["leve","violencia","sensivel","intenso"], FIN = ["Feliz","Agridoce","Triste","Aberto"];
const out = [], meta = {}, log = [], loteKey = new Map();
const slices = readdirSync(DIR).filter(f => f.endsWith(".json") && !f.endsWith(".meta.json") && !f.startsWith("_") && (!process.env.SLICES || process.env.SLICES.split(",").includes(f.replace(".json",""))));
for (const s of slices) {
  let fichas, metas;
  try { fichas = JSON.parse(readFileSync(DIR + s, "utf8")); metas = JSON.parse(readFileSync(DIR + s.replace(".json", ".meta.json"), "utf8")); }
  catch (e) { log.push(`⚠️ ${s}: JSON inválido/ausente (${e.message})`); continue; }
  let ok = 0;
  for (const c of fichas) {
    const m = metas[c.titulo] || metas[slugify(c.titulo)];
    const why = [];
    if (!m) why.push("sem meta");
    const keys = [c.titulo, c.titulo_br].filter(Boolean).map(norm); if (norm(m?.titulo_original)) keys.push(norm(m.titulo_original) + "|" + (c.ano ?? m.ano));
    if (!PERMITIR.has(c.titulo) && (keys.some(k => k && seenT.has(k)) || seenT.has(slugify(c.titulo)))) why.push("duplicado");
    if (m && (!m.poster || !/^\/[A-Za-z0-9]+\.(jpg|png)$/.test(m.poster))) why.push("pôster inválido");
    if (m?.poster && seenP.has(m.poster)) why.push("pôster repetido");
    if (m && !(m.plataformas || []).some(p => /netflix|viki|disney|prime|max|apple|globoplay|kocowa|iqiyi|wetv|youtube|paramount|crunchyroll/i.test(p))) why.push("sem streaming BR");
    const tags = [...(c.categorias||[]),...(c.tropos||[]),...(c.temas||[])].map(t=>String(t).toLowerCase());
    if (tags.some(t => BAN.includes(t)) || BARRAR.has(c.titulo)) why.push("linha editorial");
    if (!c.sinopse || c.sinopse.length < 60) why.push("sinopse curta");
    if (/—/.test(JSON.stringify(c))) { c.sinopse = c.sinopse.replace(/\s*—\s*/g, ", "); c.porque_assistir = (c.porque_assistir||"").replace(/\s*—\s*/g, ", "); c.curiosidades = (c.curiosidades||[]).map(x=>x.replace(/\s*—\s*/g, ", ")); }
    if (c.conteudo && !NIV.includes(c.conteudo.nivel)) why.push("nível conteúdo inválido");
    if (c.final && !FIN.includes(c.final)) why.push("final inválido");
    if (why.includes("duplicado") && m) { const alvo = keys.map(k => loteKey.get(k)).find(Boolean) || loteKey.get(slugify(c.titulo)); if (alvo) { const pl = new Set([...(meta[alvo].plataformas || []), ...(m.plataformas || [])]); meta[alvo].plataformas = [...pl]; if (c.dublado && !out.find(o => o._id_hint === alvo).dublado) { /* dublagem só com prova da própria fatia: não herda */ } } }
    if (why.length) { log.push(`  ✗ [${s}] ${c.titulo}: ${why.join(", ")}`); continue; }
    keys.forEach(k => { seenT.add(k); loteKey.set(k, slugify(c.titulo)); }); seenT.add(slugify(c.titulo)); loteKey.set(slugify(c.titulo), slugify(c.titulo)); seenP.add(m.poster);
    const { _tmdb_id, ...ficha } = c; ficha._id_hint = slugify(c.titulo);
    const { _prova_streaming, ...mm } = m;
    out.push(ficha); meta[slugify(c.titulo)] = mm; ok++;
  }
  log.push(`✅ ${s}: ${ok}/${fichas.length} aceitos`);
}
writeFileSync(`${ROOT}lotes/${OUT}.json`, JSON.stringify(out, null, 1));
writeFileSync(`${ROOT}lotes/${OUT}.meta.json`, JSON.stringify(meta, null, 1));
console.log(log.join("\n")); console.log(`TOTAL: ${out.length}`);
