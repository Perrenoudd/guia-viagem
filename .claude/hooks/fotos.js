/* Regra de fotos: nenhuma foto nova ou trocada entra em imagens.js sem a aprovação de um conferente.
   O conferente é outro Claude, chamado por este script. Ele recebe só o lugar, a descrição e a imagem:
   não vê a conversa, o pedido do usuário nem as justificativas do agente que fez a mudança.
   Uso:
     como hook (PreToolUse em Edit/Write, e Stop): recebe o JSON do Claude Code na entrada
     node .claude/hooks/fotos.js ver "Título"      -> mostra a imagem que o site usaria
*/
const fs = require("fs"), path = require("path"), vm = require("vm");
const { execFileSync } = require("child_process");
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
  return "Fotos sem aprovação: " + faltando.map(([n, t]) => `"${n}" -> "${t}"`).join("; ") + ".\n" +
    "A aprovação só é dada quando a troca em imagens.js é feita com Edit ou Write. " +
    "Desfaça o que foi alterado por outro caminho e refaça com Edit.";
}

async function baixar(titulo) {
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
  const arquivo = path.join(pasta, "foto" + ext);
  fs.writeFileSync(arquivo, Buffer.from(await img.arrayBuffer()));
  return { pasta, arquivo, imagem: j.thumbnail.source, artigo: j.title + " — " + (j.description || "sem descrição") };
}

async function ver(titulo) {
  const f = await baixar(titulo);
  console.log("Artigo: " + f.artigo);
  console.log("Imagem: " + f.imagem);
  console.log("Arquivo: " + f.arquivo);
}

// O que a foto de cada entrada precisa mostrar, segundo dados.js
function oQueMostrar(nome) {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(raiz, "dados.js"), "utf8"), { window }, { timeout: 1000 });
  if (nome.startsWith("capa:")) {
    const pais = window.PAISES.find(p => p.id === nome.slice(5));
    const n = pais ? pais.nome : nome.slice(5);
    return `Foto de capa do país "${n}". Precisa mostrar um lugar ou uma paisagem que fica de fato em ${n}.`;
  }
  for (const pais of window.PAISES) {
    for (const lista of Object.values(pais).filter(Array.isArray)) {
      const l = lista.find(x => x && x.nome === nome);
      if (l) return `Foto de "${nome}" (${l.cidade || pais.nome}, ${pais.nome}). Descrição no site: ${l.desc || "sem descrição"}`;
    }
  }
  return `Foto de "${nome}".`;
}

// Acha o programa do Claude: o app de computador não o coloca no PATH
function claude() {
  const casa = require("os").homedir();
  const fixos = [process.env.CLAUDE_CODE_EXECPATH, path.join(casa, ".local", "bin", "claude.exe")];
  const doApp = [];
  const local = process.env.LOCALAPPDATA, roaming = process.env.APPDATA;
  const bases = roaming ? [path.join(roaming, "Claude", "claude-code")] : [];
  if (local && fs.existsSync(path.join(local, "Claude-Data"))) {
    for (const d of fs.readdirSync(path.join(local, "Claude-Data"))) bases.push(path.join(local, "Claude-Data", d, "claude-code"));
  }
  for (const base of bases.filter(b => fs.existsSync(b))) {
    for (const rel of fs.readdirSync(base, { recursive: true })) {
      if (/(^|[\\/])claude\.exe$/i.test(rel)) doApp.push(path.join(base, rel));
    }
  }
  doApp.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs); // versão mais nova primeiro
  return [...fixos, ...doApp].find(c => c && fs.existsSync(c)) || "claude";
}

async function conferir(nome, titulo) {
  const f = await baixar(titulo);
  const pedido = "Você confere fotos de um guia de viagem. Abra a imagem com Read: " + f.arquivo + "\n" +
    oQueMostrar(nome) + "\n" +
    "Aprove somente se a imagem mostrar esse lugar (ou, para comidas, lojas e experiências, o que é descrito). " +
    "Reprove outro lugar, réplicas, mapas, brasões, logotipos e retratos. Na dúvida, reprove. " +
    'Responda só com JSON: {"aprovada": true ou false, "mostra": "o que aparece na imagem", "motivo": "uma frase"}';
  const saida = execFileSync(claude(), [
    "-p", pedido, "--model", "sonnet", "--tools", "Read", "--allowedTools", "Read",
    "--setting-sources", "", "--settings", '{"disableAllHooks":true}', "--strict-mcp-config", "--no-session-persistence"
  ], { cwd: f.pasta, encoding: "utf8", timeout: 150000, stdio: ["ignore", "pipe", "pipe"] });
  const v = JSON.parse(saida.slice(saida.indexOf("{"), saida.lastIndexOf("}") + 1));
  return { ...v, imagem: f.imagem };
}

async function hook() {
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
  if (faltando.length > 3) return negar("Troque no máximo 3 fotos por edição, para o conferente dar conta.");
  const aprovadas = {}, reprovadas = [];
  for (const [nome, titulo] of faltando) {
    const v = await conferir(nome, titulo);
    if (v.aprovada === true) aprovadas[nome] = { titulo, mostra: v.mostra, imagem: v.imagem };
    else reprovadas.push(`"${nome}" -> "${titulo}": a imagem mostra ${v.mostra}. ${v.motivo}`);
  }
  if (reprovadas.length) {
    return negar("O conferente reprovou. " + reprovadas.join(" | ") +
      " Não contorne a regra: escolha outra foto do próprio lugar ou avise o usuário.");
  }
  if (faltando.length) {
    const registro = JSON.parse(fs.readFileSync(registroJson, "utf8"));
    fs.writeFileSync(registroJson, JSON.stringify({ ...registro, ...aprovadas }, null, 2) + "\n");
  }
}

function negar(motivo) {
  console.log(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: motivo }
  }));
}

const falhar = err => {
  console.error("Regra de fotos não conseguiu conferir: " + err.message);
  process.exit(2); // 2 = bloqueia
};
if (process.argv[2] === "ver") {
  ver(process.argv[3]).catch(err => { console.error(err.message); process.exit(1); });
} else {
  hook().catch(falhar);
}
