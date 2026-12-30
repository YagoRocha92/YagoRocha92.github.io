/* Menu, trilha de volta e rodapé do site: UM lugar para editar, vale para todas as páginas.
   Uso: <script src="site.js"></script> logo após <body>. O rodapé entra no fim da página. */
(function(){
  "use strict";
  const ZAP = "https://wa.me/5516997493579";
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const FERRAMENTAS = [
    { url:"simulador_tributario", nome:"Simulador tributário", desc:"Simples Nacional × Lucro Presumido", icone:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>' },
    { url:"calculadora_cartao_ponto", nome:"Cartão de ponto", desc:"Apuração de horas pela CLT", icone:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>' },
    { url:"calc_custo_colaborador", nome:"Custo de colaborador", desc:"Encargos e provisões do empregado", icone:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M17 8h5M19.5 5.5v5"/>' },
    { url:"calc_variacao_patrimonial", nome:"Variação patrimonial", desc:"Rendimentos × aplicações no IRPF", icone:'<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>' }
  ];
  const SERVICOS = [
    { url:"#abertura", nome:"Abertura de empresa", desc:"CNPJ, contrato social, alterações e encerramento.", icone:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6M9 20v-6h6v6M3 10h18"/>' },
    { url:"#consultoria", nome:"Consultoria contábil", desc:"Sua empresa em dia com as normas e com números confiáveis.", icone:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>' },
    { url:"#fiscal", nome:"Planejamento fiscal", desc:"Estudo do regime certo para pagar menos imposto dentro da lei.", icone:'<path d="M4 20L20 4M7.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM16.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>' },
    { url:"#pessoal", nome:"Departamento pessoal", desc:"Admissão, demissão, folha de pagamento e benefícios.", icone:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5c2 .8 3.2 2.600 3.500 5.500"/>' },
    { url:"#financeira", nome:"Gestão financeira", desc:"Planejamento e controle do dinheiro que entra e sai.", icone:'<path d="M3 7h18v12H3zM3 7l12-4v4M16 13h2"/>' },
    { url:"#regularizacao", nome:"Regularização", desc:"Declarações atrasadas e pendências com a Receita Federal.", icone:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>' },
    { url:"#irpf", nome:"Imposto de Renda", desc:"Declaração da pessoa física, com conferência do patrimônio.", icone:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.500 3.500-7 8-7s7.400 2.500 8 7"/>' },
    { url:"#mei", nome:"Atendimento a MEI", desc:"Orientação e mudança para microempresa na hora certa.", icone:'<path d="M4 20h4v-5h4v-5h4V5h4M15 5h5v5"/>' }
  ];
  const LOGO = `<svg viewBox="0 0 822 515" aria-hidden="true"><path fill="#5bb0e6" d="M0 0H75Q155 8 188 85L288 322Q320 392 360 400L335 470Q310 515 265 515Q215 515 192 465Z"/><path fill="#2f81b7" d="M267 285L350 95Q390 0 510 0H630C740 0 813 75 813 165C813 240 770 295 705 320L822 515H675L567 335H425Q415 333 419 322L467 215Q471 207 480 207H625a39.5 39.5 0 0 0 0-79H482L360 400Q315 392 288 330Z"/></svg>`;

  /* Os links não levam .html: o GitHub Pages abre a página do mesmo jeito. "./" é a página inicial. */
  const arquivo = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "");
  const atual = FERRAMENTAS.find(f => f.url === arquivo);
  const casa = arquivo === "index" ? "" : "./";
  const cliente = arquivo === "area_cliente";
  const marca = f => f === atual ? ' aria-current="page"' : "";

  const submenu = (nome, id, itens, base) => `<div class="vrs-drop">
        <button type="button" aria-expanded="false" aria-controls="${id}">${nome} ${svg('<path d="M5 9l7 7 7-7"/>')}</button>
        <div class="vrs-panel" id="${id}">${itens.map(f => `<a href="${base}${f.url}"${marca(f)}>${svg(f.icone)}<b>${f.nome}</b><span>${f.desc}</span></a>`).join("")}</div>
      </div>`;

  if (atual) document.body.classList.add("vrs-ferr");
  const MARCA = LOGO.replace(/ fill="[^"]*"/g, "");

  document.currentScript.insertAdjacentHTML("afterend", `
  ${atual ? `<div class="vrs-fundo" aria-hidden="true">${MARCA}</div>` : ""}
  <div class="vrs-bar" role="banner"><div class="vrs-row">
    <a class="vrs-logo" href="./" aria-label="VR Moraes, página inicial">${LOGO}VR Moraes</a>
    <button type="button" class="vrs-burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="vrsLinks">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>')}</button>
    <div class="vrs-links" id="vrsLinks" role="navigation" aria-label="Principal">
      ${submenu("Serviços", "vrsServicos", SERVICOS, casa)}
      ${submenu("Ferramentas", "vrsFerramentas", FERRAMENTAS, "")}
      <a href="${casa}#sobre">O escritório</a>
      <a href="${casa}#duvidas">Dúvidas</a>
      <a class="vrs-cli" href="area_cliente"${cliente ? ' aria-current="page"' : ""}>${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.5 3.5-7 8-7s7.4 2.5 8 7"/>')}Área do cliente</a>
      <a class="vrs-cta" href="${ZAP}" target="_blank" rel="noopener">Falar no WhatsApp</a>
    </div>
  </div></div>
  ${atual ? `<div class="vrs-crumb" role="navigation" aria-label="Voltar"><div>
    <a href="./">${svg('<path d="M19 12H5M11 6l-6 6 6 6"/>')}Voltar ao início</a><i>/</i>
    <a href="./#ferramentas">Ferramentas</a><i>/</i><span>${atual.nome}</span></div></div>` : ""}`);

  const bar = document.querySelector(".vrs-bar"), burger = bar.querySelector(".vrs-burger"),
        drops = [...bar.querySelectorAll(".vrs-drop")];
  const abrirDrop = alvo => drops.forEach(d => { const v = d === alvo; d.classList.toggle("vrs-open", v); d.firstElementChild.setAttribute("aria-expanded", v); });
  const abrirMenu = v => { bar.classList.toggle("vrs-menu", v); burger.setAttribute("aria-expanded", v);
                           burger.setAttribute("aria-label", v ? "Fechar menu" : "Abrir menu"); };
  drops.forEach(d => d.firstElementChild.addEventListener("click", () => abrirDrop(d.classList.contains("vrs-open") ? null : d)));
  burger.addEventListener("click", () => { abrirMenu(!bar.classList.contains("vrs-menu")); abrirDrop(null); });
  bar.querySelectorAll(".vrs-links a").forEach(a => a.addEventListener("click", () => { abrirMenu(false); abrirDrop(null); }));
  document.addEventListener("click", e => { if (!bar.contains(e.target)) { abrirDrop(null); abrirMenu(false); } else if (!e.target.closest(".vrs-drop")) abrirDrop(null); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const dono = drops.find(d => d.contains(document.activeElement));
    const foco = bar.classList.contains("vrs-menu") ? burger : dono && dono.firstElementChild;
    abrirDrop(null); abrirMenu(false); if (foco) foco.focus();
  });
  /* O menu começa transparente sobre a abertura e fica branco ao rolar */
  const rolar = () => bar.classList.toggle("vrs-solto", scrollY > 24);
  addEventListener("scroll", rolar, { passive: true }); rolar();

  document.addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML("beforeend", `${atual ? `<div class="vrs-fim" role="complementary" aria-label="Falar com o escritório">${MARCA}<div>
      <div><h2>Ficou com dúvida no resultado? <b>Converse com a gente.</b></h2><p>A mensagem já abre com o nome da ferramenta.</p></div>
      <a href="${ZAP}?text=${encodeURIComponent(`Olá, VR Moraes! Usei a ferramenta ${atual.nome} e quero falar sobre o resultado.`)}" target="_blank" rel="noopener">Falar no WhatsApp</a></div></div>` : ""}<div class="vrs-foot" role="contentinfo"><div>
      <div><h2>VR Moraes Assessoria Contábil</h2><p>Rua Padre Duarte, 3404, Santa Angelina<br>Araraquara, SP, CEP 14802-205</p></div>
      <div><h2>Ferramentas</h2>${FERRAMENTAS.map(f => `<a href="${f.url}">${f.nome}</a>`).join("")}</div>
      <div><h2>Contato</h2><a href="area_cliente">Área do cliente</a><a href="mailto:atendimento@vrmoraes.com">atendimento@vrmoraes.com</a><a href="tel:+551633314142">(16) 3331-4142</a><a href="${ZAP}" target="_blank" rel="noopener">WhatsApp (16) 99749-3579</a></div>
      <small>© ${new Date().getFullYear()} VR Moraes Assessoria Contábil. Todos os direitos reservados.</small></div></div>`);
  });
})();
