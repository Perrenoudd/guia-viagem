/* ============================================================
   PERGUNTAS FREQUENTES
   Cada pergunta: { p: pergunta, r: resposta, tags: palavras-chave extras,
                    fontes: [{ nome, url }] }  (fontes só nas respostas factuais)
   Informações factuais foram conferidas em pelo menos 2 fontes em nov/2026.
   Preços e horários mudam: sempre há um aviso para confirmar no site oficial.
   ============================================================ */
window.FAQ = [
  /* ---------- usando o site ---------- */
  {
    grupo: "Usando o site",
    p: "Como eu monto o meu roteiro?",
    r: "Escolha um país no topo, navegue pelas abas (pontos turísticos, comidas, paisagens etc.) e clique em \"+ Roteiro\" nos lugares que quer visitar. Depois do primeiro item, o botão \"Meu roteiro\" aparece no canto inferior direito e mostra a lista separada por país. Lá você pode remover itens ou usar \"Copiar texto\" para colar o roteiro onde quiser.",
    tags: "roteiro montar planejar lista adicionar copiar viagem"
  },
  {
    grupo: "Usando o site",
    p: "O que quer dizer \"Marcar visitado\"?",
    r: "É para registrar os lugares que você já conheceu. Ao marcar, o card fica verde, o pin no mapa muda para verde e a barra de progresso do país mostra quantos lugares você já visitou. Clique de novo para desmarcar.",
    tags: "visitado marcar pin verde progresso conheci"
  },
  {
    grupo: "Usando o site",
    p: "O que significam as cores dos pins no mapa?",
    r: "Azul-esverdeado: lugar ainda não visitado. Roxo: lugar que está no seu roteiro. Verde: lugar marcado como visitado.",
    tags: "cor cores pin mapa azul roxo verde legenda"
  },
  {
    grupo: "Usando o site",
    p: "Meu roteiro e os lugares visitados ficam salvos?",
    r: "Sim, ficam salvos no próprio navegador deste aparelho, sem precisar de conta. Eles não aparecem em outro celular ou computador, e se você limpar os dados do navegador eles são apagados.",
    tags: "salvo salvar dados perder conta login celular computador apagar"
  },
  {
    grupo: "Usando o site",
    p: "As informações de preços, horários e distâncias do site são oficiais?",
    r: "Não. Os valores de hospedagem, tempos de deslocamento e distâncias são aproximados e servem para ajudar no planejamento. Antes de viajar, confirme sempre nos sites oficiais de cada atração ou empresa de transporte.",
    tags: "oficial confiavel preco horario distancia aproximado verdade erro"
  },

  /* ---------- lugares populares ---------- */
  {
    grupo: "Lugares populares",
    p: "Preciso comprar ingresso antecipado para Machu Picchu?",
    r: "Sim, é o recomendado: existe um limite diário de visitantes (em 2026, até 5.600 por dia na alta temporada). Os ingressos são vendidos online e também presencialmente, na bilheteria do Ministério da Cultura em Machu Picchu Pueblo (1.000 por dia).",
    tags: "machu picchu ingresso bilhete reservar antecedencia peru limite",
    fontes: [
      { nome: "Andina (agência estatal do Peru)", url: "https://andina.pe/ingles/noticia-peru-machu-picchu-enters-high-season-june-19-welcoming-up-to-5600-visitors-daily-1079766.aspx" },
      { nome: "TrExperience Peru", url: "https://trexperienceperu.com/travel-news/2026-machu-picchu-entrance-tickets-expanded-visitor-capacity-access-updates" },
      { nome: "Machu Picchu (site oficial)", url: "https://www.machupicchu.gob.pe/purchase-of-tickets-in-person/?lang=en" }
    ]
  },
  {
    grupo: "Lugares populares",
    p: "Precisa pagar para entrar na Basílica de São Pedro?",
    r: "Não, a entrada na basílica é gratuita. Paga-se à parte para subir à cúpula e para visitas guiadas.",
    tags: "basilica sao pedro vaticano roma gratis gratuito ingresso preco italia cupula",
    fontes: [
      { nome: "Walks of Italy", url: "https://www.walksofitaly.com/blog/art-culture/visiting-st-peters-basilica" },
      { nome: "The Tour Guy", url: "https://thetourguy.com/travel-blog/italy/vatican/st-peters-basilica/st-peters-basilica-tickets-hours-tours-more/" },
      { nome: "Visit Rome", url: "https://visitrome.com/rome/travel-guides/st-peters-basilica-complete-visitor-guide-free-entry-dome-climb-and-dress-code" }
    ]
  },
  {
    grupo: "Lugares populares",
    p: "Como funciona o ingresso do Coliseu?",
    r: "O ingresso é comprado online e tem horário marcado para entrar no Coliseu. O ingresso padrão inclui também o Fórum Romano e o Palatino e vale por 24 horas. O preço muda conforme o tipo de ingresso, então confira no site oficial antes de comprar.",
    tags: "coliseu coliseo roma ingresso bilhete forum palatino preco horario italia",
    fontes: [
      { nome: "Through Eternity", url: "https://www.througheternity.com/travel-guide/how-to-book-colosseum-tickets" },
      { nome: "Art Visit Guide", url: "https://www.artvisitguide.com/colosseum-tickets-guide/" },
      { nome: "The Better Vacation", url: "https://thebettervacation.com/rome/colosseum-tickets/amp/" }
    ]
  },
  {
    grupo: "Lugares populares",
    p: "Quando é a época das flores de cerejeira no Japão?",
    r: "Em Tóquio e Quioto, a florada costuma começar no fim de março e vai até abril. A data exata muda de um ano para o outro, então acompanhe a previsão perto da viagem.",
    tags: "cerejeira sakura hanami flor japao toquio quioto epoca quando primavera",
    fontes: [
      { nome: "japan-guide.com", url: "https://www.japan-guide.com/e/e2011_when.html" },
      { nome: "Inside Kyoto", url: "https://www.insidekyoto.com/japan-cherry-blossoms" }
    ]
  },

  /* ---------- horários ---------- */
  {
    grupo: "Lugares populares",
    p: "Precisa pagar para entrar no Fushimi Inari, em Quioto?",
    r: "Não, a entrada no santuário é gratuita.",
    tags: "fushimi inari quioto kyoto horario aberto gratis gratuito japao preco",
    fontes: [
      { nome: "japan-guide.com", url: "https://www.japan-guide.com/e/e3915.html" },
      { nome: "Inside Kyoto", url: "https://www.insidekyoto.com/fushimi-inari-taisha-shrine" }
    ]
  },
  {
    grupo: "Horários de funcionamento",
    p: "A Torre de Belém abre todos os dias?",
    r: "Não: a Torre de Belém fecha às segundas-feiras. Horários e preços mudam, então confirme no site oficial antes de ir.",
    tags: "torre de belem lisboa horario segunda fechado portugal",
    fontes: [
      { nome: "Visit Lisboa (turismo oficial)", url: "https://www.visitlisboa.com/pt-pt/locais/torre-de-belem" },
      { nome: "The Better Vacation", url: "https://thebettervacation.com/lisbon/belem-tower/" }
    ]
  },

  /* ---------- transporte e custos ---------- */
  {
    grupo: "Transporte e custos",
    p: "Quanto custa o Japan Rail Pass e ele vale para o trem-bala Nozomi?",
    r: "O passe de 7 dias na classe comum custa ¥50.000 por adulto. Ele não cobre os trens Nozomi e Mizuho: para usá-los é preciso um bilhete suplementar.",
    tags: "japan rail pass jr pass trem bala shinkansen nozomi preco custo quanto japao",
    fontes: [
      { nome: "Japan Rail Pass (site oficial)", url: "https://japanrailpass.net/en/purchase/price" },
      { nome: "japan-guide.com", url: "https://japan-guide.com/e/e2361.html" }
    ]
  },
  {
    grupo: "Transporte e custos",
    p: "Como ir de Lisboa a Sintra e quanto custa?",
    r: "De trem, saindo da estação do Rossio: a viagem leva cerca de 40 minutos. Guias de viagem indicam cerca de €2,25 a €2,30 só ida; confira o valor atual no site ou app da CP.",
    tags: "lisboa sintra trem comboio rossio preco quanto tempo custo portugal",
    fontes: [
      { nome: "Portugal Expert", url: "https://www.portugalexpert.de/lisboa-viagem-de-comboio-da-estacao-do-rossio-ate-sintra/" },
      { nome: "Dica de Portugal", url: "https://dicadeportugal.com/viagem-de-trem/como-andar-de-trem-em-lisboa" }
    ]
  }
];

/* ---------- seção de perguntas frequentes ---------- */
(function () {
  "use strict";
  var lista = document.getElementById("faq-lista");
  var busca = document.getElementById("faq-busca");
  var aviso = document.getElementById("faq-vazio");
  if (!lista || !busca) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  // palavras curtas e comuns não ajudam a encontrar a pergunta
  var VAZIAS = { de: 1, da: 1, do: 1, das: 1, dos: 1, a: 1, o: 1, as: 1, os: 1, e: 1, em: 1, no: 1, na: 1, um: 1, uma: 1, para: 1, pra: 1, que: 1, como: 1, eu: 1, meu: 1, minha: 1, com: 1, por: 1, se: 1, ao: 1, qual: 1, quais: 1, o_que: 1, e_: 1 };

  var html = "", grupo = "";
  window.FAQ.forEach(function (f, i) {
    if (f.grupo !== grupo) { grupo = f.grupo; html += '<h3 class="faq-grupo" data-grupo="' + esc(grupo) + '">' + esc(grupo) + "</h3>"; }
    var fontes = (f.fontes || []).map(function (x) {
      return '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.nome) + "</a>";
    }).join(" · ");
    html += '<details class="faq-item" data-i="' + i + '" data-grupo="' + esc(f.grupo) + '"><summary>' + esc(f.p) + "</summary><p>" + esc(f.r) + "</p>" +
      (fontes ? '<p class="faq-fontes">Fontes (páginas conferidas em nov/2026): ' + fontes + "</p>" : "") + "</details>";
  });
  lista.innerHTML = html;
  var itens = lista.querySelectorAll(".faq-item");
  var textos = window.FAQ.map(function (f) { return norm(f.p + " " + f.r + " " + (f.tags || "")); });

  function filtrar() {
    var palavras = norm(busca.value).split(/[^a-z0-9]+/)
      .filter(function (w) { return w.length > 1 && !VAZIAS[w]; })
      // plural simples: "cerejeiras" também encontra "cerejeira"
      .map(function (w) { return w.length > 3 && /s$/.test(w) ? w.slice(0, -1) : w; });
    var visiveis = {}, n = 0, melhor = -1, melhorPontos = 0;
    Array.prototype.forEach.call(itens, function (el, i) {
      var pontos = 0;
      palavras.forEach(function (w) { if (textos[i].indexOf(w) >= 0) pontos++; });
      var mostra = !palavras.length || pontos > 0;
      el.hidden = !mostra;
      if (mostra) { n++; visiveis[el.dataset.grupo] = true; }
      if (pontos > melhorPontos) { melhorPontos = pontos; melhor = i; }
      if (!palavras.length) el.open = false;
    });
    // a pergunta que mais combina com o que foi digitado abre sozinha
    Array.prototype.forEach.call(itens, function (el, i) { if (palavras.length) el.open = i === melhor; });
    Array.prototype.forEach.call(lista.querySelectorAll(".faq-grupo"), function (h) { h.hidden = !visiveis[h.dataset.grupo]; });
    aviso.hidden = n > 0;
  }
  busca.addEventListener("input", filtrar);
})();
