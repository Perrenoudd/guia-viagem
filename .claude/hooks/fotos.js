/* Regra de fotos: nenhuma foto nova ou trocada entra em imagens.js sem ter sido vista.
   Uso:
     como hook (PreToolUse em Edit/Write, e Stop): recebe o JSON do Claude Code na entrada
     node .claude/hooks/fotos.js ver "Título"      -> mostra a imagem que o site usaria
*/
const fs = require("fs"), path = require("path"), vm = require("vm");
const raiz = path.resolve(__dirname, "..", "..");
const imagensJs = path.join(raiz, "imagens.js");
const registroJson = path.join(raiz, ".claude", "fotos-verificadas.json");

// { "Nome do lugar": "Título", "capa:pais": "Título" }
function entradas(codigo) {
  const window = {};
  vm.runInNewContext(codigo, { window }, { timeout: 1000 });
  const todas = { ...window.IMAGENS };
  for (const [pais, t] of Object.entries(window.CAPAS || {})) todas["capa:" + pais] = t;
  return todas;
}

function semRegistro(codigo) {
  const registro = JSON.parse(fs.readFileSync(registroJson, "utf8"));
  return Object.entries(entradas(codigo)).filter(([nome, titulo]) => {
    const r = registro[nome];
    return !r || r.titulo !== titulo || !r.mostra;
  });
}

function explicar(faltando) {
  return "Fotos sem verificação: " + faltando.map(([n, t]) => `"${n}" -> "${t}"`).join("; ") + ".\n" +
    "Para cada uma: 1) rode `node .claude/hooks/fotos.js ver \"Título\"`; 2) abra o arquivo baixado com Read e olhe a imagem; " +
    "3) só se ela mostrar o local descrito (não um mapa, brasão, logotipo, retrato ou outro lugar), registre em .claude/fotos-verificadas.json: " +
    "\"Nome\": { \"titulo\": \"Título\", \"mostra\": \"o que aparece na foto\" }. " +
    "Se não mostrar, escolha outro título ou \"commons:File:Nome.jpg\", ou deixe o lugar sem foto.";
}

async function ver(titulo) {
  const prefixos = { "en:": "en.wikipedia.org", "fr:": "fr.wikipedia.org", "commons:": "commons.wikimedia.org" };
  const p = Object.keys(prefixos).find(x => titulo.startsWith(x));
  const host = p ? prefixos[p] : "pt.wikipedia.org";
  const t = p ? titulo.slice(p.length) : titulo;
  const agente = { headers: { "User-Agent": "verificador-de-fotos/1.0" } };
  const r = await fetch(`https://${host}/api/rest_v1/page/summary/${encodeURIComponent(t.replace(/ /g, "_"))}`, agente);
  if (!r.ok) throw new Error("Artigo não encontrado (HTTP " + r.status + ")");
  const j = await r.json();
  if (!j.thumbnail) throw new Error("O artigo não tem imagem");
  const img = await fetch(j.thumbnail.source, agente);
  if (!img.ok) throw new Error("Imagem não baixou (HTTP " + img.status + ")");
  const pasta = fs.mkdtempSync(path.join(require("os").tmpdir(), "foto-"));
  const ext = (img.headers.get("content-type") || "").includes("png") ? ".png" : ".jpg";
  const destino = path.join(pasta, "foto" + ext);
  fs.writeFileSync(destino, Buffer.from(await img.arrayBuffer()));
  console.log("Artigo: " + j.title + " — " + (j.description || "sem descrição"));
  console.log("Imagem: " + j.thumbnail.source);
  console.log("Arquivo: " + destino);
}

function hook() {
  const e = JSON.parse(fs.readFileSync(0, "utf8"));
  if (e.hook_event_name === "Stop") {
    if (e.stop_hook_active) return; // evita repetir sem fim
    const faltando = semRegistro(fs.readFileSync(imagensJs, "utf8"));
    if (faltando.length) console.log(JSON.stringify({ decision: "block", reason: explicar(faltando) }));
    return;
  }
  const i = e.tool_input || {};
  if (path.resolve(i.file_path || "").toLowerCase() !== imagensJs.toLowerCase()) return;
  let codigo = i.content;
  if (e.tool_name === "Edit") {
    const atual = fs.readFileSync(imagensJs, "utf8").replace(/\r\n/g, "\n");
    const antigo = i.old_string.replace(/\r\n/g, "\n");
    codigo = i.replace_all ? atual.split(antigo).join(i.new_string) : atual.replace(antigo, () => i.new_string);
  }
  const faltando = semRegistro(codigo);
  if (faltando.length) negar(explicar(faltando));
}

function negar(motivo) {
  console.log(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: motivo }
  }));
}

if (process.argv[2] === "ver") {
  ver(process.argv[3]).catch(err => { console.error(err.message); process.exit(1); });
} else {
  try { hook(); }
  catch (err) { console.error("Regra de fotos não conseguiu conferir: " + err.message); process.exit(2); } // 2 = bloqueia
}
