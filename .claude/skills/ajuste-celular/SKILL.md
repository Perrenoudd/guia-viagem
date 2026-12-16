---
name: ajuste-celular
description: Confere e corrige a formatação do Guia de Viagem no celular. Use depois de QUALQUER mudança em index.html, style.css, app.js, faq.js, dados.js ou imagens.js, antes de dizer que a tarefa terminou.
---

# Ajuste no celular

O site precisa funcionar bem no celular a cada mudança. Os estilos de tela pequena ficam em `style.css`, no bloco `@media (max-width: 860px)`.

## Passos

1. Abra o site com `preview_start` `{name: "site"}` e recarregue a página.
2. Teste em duas larguras com `resize_window`: 375×812 (preset `mobile`) e 320×640. Recarregue depois de cada troca.
3. Em cada largura, rode com `javascript_tool`:

   ```js
   const l = document.documentElement.clientWidth;
   ({
     rolagemLateral: document.documentElement.scrollWidth - l,
     vazando: [...document.querySelectorAll("body *")]
       .filter(e => !e.closest("#mapa, .abas") && e.getBoundingClientRect().right > l + 1)
       .slice(0, 10).map(e => e.tagName + "." + e.className),
     alvosPequenos: [...document.querySelectorAll("button, a, input, select")]
       .filter(e => !e.closest("#mapa")).filter(e => { const r = e.getBoundingClientRect(); return r.height && r.height < 32; })
       .slice(0, 10).map(e => (e.textContent || e.id).trim().slice(0, 30))
   })
   ```

4. Olhe com screenshot o que a mudança tocou, além de: topo e busca, capa, lista de países, abas, cartões, mapa, perguntas frequentes e a janela "Meu roteiro".
5. Corrija em `style.css`, de preferência dentro do `@media (max-width: 860px)`, sem alterar o visual no computador. Repita os passos 2 a 4.
6. Volte com `resize_window` preset `desktop` e confirme que o computador continua igual.

## Pronto quando

- `rolagemLateral` é 0 nas duas larguras.
- Nada de texto cortado ou sobreposto.
- Os botões que a mudança criou ou alterou têm pelo menos 32px de altura.

Na resposta, diga o que foi conferido e o que foi corrigido. Se não der para abrir o navegador, diga que o celular **não** foi conferido.
