/* Menu, trilha de volta e rodapé do site: UM lugar para editar, vale para todas as páginas.
   Uso: <script src="site.js"></script> logo após <body>. O rodapé entra no fim da página. */
(function(){
  "use strict";
  const ZAP = "https://wa.me/5516997493579";
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const FERRAMENTAS = [
    { url:"simulador_tributario.html", nome:"Simulador tributário", desc:"Simples Nacional × Lucro Presumido", icone:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>' },
    { url:"calculadora_cartao_ponto.html", nome:"Cartão de ponto", desc:"Apuração de horas pela CLT", icone:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>' },
    { url:"calc_custo_colaborador.html", nome:"Custo de colaborador", desc:"Encargos e provisões do empregado", icone:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M17 8h5M19.5 5.5v5"/>' },
    { url:"calc_variacao_patrimonial.html", nome:"Variação patrimonial", desc:"Rendimentos × aplicações no IRPF", icone:'<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>' }
  ];
  const LOGO = `<svg viewBox="0 0 822 515" aria-hidden="true"><path fill="#5bb0e6" d="M0 0H75Q155 8 188 85L288 322Q320 392 360 400L335 470Q310 515 265 515Q215 515 192 465Z"/><path fill="#2f81b7" d="M267 285L350 95Q390 0 510 0H630C740 0 813 75 813 165C813 240 770 295 705 320L822 515H675L567 335H425Q415 333 419 322L467 215Q471 207 480 207H625a39.5 39.5 0 0 0 0-79H482L360 400Q315 392 288 330Z"/></svg>`;

  const arquivo = location.pathname.split("/").pop() || "index.html";
  const atual = FERRAMENTAS.find(f => f.url === arquivo || f.url === arquivo + ".html");
  const casa = atual ? "index.html" : "";
  const marca = f => f === atual ? ' aria-current="page"' : "";

  document.currentScript.insertAdjacentHTML("afterend", `
  <div class="vrs-bar" role="banner"><div class="vrs-row">
    <a class="vrs-logo" href="index.html" aria-label="VR Moraes, página inicial">${LOGO}VR Moraes</a>
    <button type="button" class="vrs-burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="vrsLinks">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>')}</button>
    <div class="vrs-links" id="vrsLinks" role="navigation" aria-label="Principal">
      <a href="index.html"${atual ? "" : ' aria-current="page"'}>Início</a>
      <a href="${casa}#servicos">Serviços</a>
      <div class="vrs-drop">
        <button type="button" aria-expanded="false" aria-controls="vrsPanel">Ferramentas ${svg('<path d="M5 9l7 7 7-7"/>')}</button>
        <div class="vrs-panel" id="vrsPanel">${FERRAMENTAS.map(f => `<a href="${f.url}"${marca(f)}>${svg(f.icone)}<b>${f.nome}</b><span>${f.desc}</span></a>`).join("")}</div>
      </div>
      <a href="${casa}#sobre">Sobre</a>
      <a href="${casa}#contato">Contato</a>
      <a class="vrs-cta" href="${ZAP}" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </div></div>
  ${atual ? `<div class="vrs-crumb" role="navigation" aria-label="Voltar"><div>
    <a href="index.html">${svg('<path d="M19 12H5M11 6l-6 6 6 6"/>')}Voltar ao início</a><i>/</i>
    <a href="index.html#ferramentas">Ferramentas</a><i>/</i><span>${atual.nome}</span></div></div>` : ""}`);

  const bar = document.querySelector(".vrs-bar"), burger = bar.querySelector(".vrs-burger"),
        drop = bar.querySelector(".vrs-drop"), btn = drop.querySelector("button");
  const abrirDrop = v => { drop.classList.toggle("vrs-open", v); btn.setAttribute("aria-expanded", v); };
  const abrirMenu = v => { bar.classList.toggle("vrs-menu", v); burger.setAttribute("aria-expanded", v);
                           burger.setAttribute("aria-label", v ? "Fechar menu" : "Abrir menu"); };
  btn.addEventListener("click", () => abrirDrop(!drop.classList.contains("vrs-open")));
  burger.addEventListener("click", () => { const v = !bar.classList.contains("vrs-menu"); abrirMenu(v); abrirDrop(v); });
  bar.querySelectorAll(".vrs-links a").forEach(a => a.addEventListener("click", () => { abrirMenu(false); abrirDrop(false); }));
  document.addEventListener("click", e => { if (!drop.contains(e.target) && !burger.contains(e.target)) abrirDrop(false); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const foco = drop.contains(document.activeElement) ? (bar.classList.contains("vrs-menu") ? burger : btn) : null;
    abrirDrop(false); abrirMenu(false); if (foco) foco.focus();
  });

  document.addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML("beforeend", `<div class="vrs-foot" role="contentinfo"><div>
      <div><h2>VR Moraes Assessoria Contábil</h2><p>Rua Padre Duarte, 3404, Santa Angelina<br>Araraquara, SP, CEP 14802-205</p></div>
      <div><h2>Ferramentas</h2>${FERRAMENTAS.map(f => `<a href="${f.url}">${f.nome}</a>`).join("")}</div>
      <div><h2>Contato</h2><a href="mailto:atendimento@vrmoraes.com">atendimento@vrmoraes.com</a><a href="tel:+551633314142">(16) 3331-4142</a><a href="${ZAP}" target="_blank" rel="noopener">WhatsApp (16) 99749-3579</a></div>
      <small>© ${new Date().getFullYear()} VR Moraes Assessoria Contábil. Todos os direitos reservados.</small></div></div>`);
  });
})();
