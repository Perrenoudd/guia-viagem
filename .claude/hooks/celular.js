// PostToolUse: depois de mexer em um arquivo do site, lembra o agente de rodar a skill ajuste-celular.
const entrada = JSON.parse(require("fs").readFileSync(0, "utf8"));
const arquivo = (entrada.tool_input || {}).file_path || "";
if (/(index\.html|style\.css|app\.js|faq\.js|dados\.js|imagens\.js)$/i.test(arquivo)) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PostToolUse",
      additionalContext: "Arquivo do site alterado: antes de concluir a tarefa, use a skill ajuste-celular para conferir a formatação no celular."
    }
  }));
}
