// A Nala desenhada: senta-se em cima da carta e mia quando se carrega nela.

const miados = [
  "Miau!",
  "Miau? (Há biscoitos?)",
  "Prrrrr...",
  "Miau. A gerência aprova.",
  "MIAU! A taça está meio vazia.",
];

// ---------- 1. O desenho ----------

const nala = document.createElement("button");
nala.type = "button";
nala.className = "nala";
nala.setAttribute("aria-label", "Fazer festas à Nala");
nala.innerHTML = `
  <svg viewBox="0 0 100 112" aria-hidden="true">
    <!-- cauda fofa, com a ponta escura -->
    <g class="nala-cauda" fill="none" stroke-width="12" stroke-linecap="round">
      <path d="M68 102C90 104 96 88 88 76" stroke="var(--pelo)"/>
      <path d="M90 82C90 80 89 78 88 76" stroke="var(--castanho)"/>
    </g>
    <!-- corpo pequenino, peito e patas brancas -->
    <path d="M27 110C22 92 32 70 50 70S78 92 73 110Z" fill="var(--pelo)"/>
    <path d="M28 93L34 95M28 101L34 102M72 93L66 95M72 101L66 102"
          stroke="var(--castanho)" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
    <ellipse cx="50" cy="92" rx="14" ry="19" fill="var(--branco)"/>
    <ellipse cx="40" cy="106" rx="9.5" ry="6" fill="var(--branco)" stroke="var(--sombra)" stroke-width="1"/>
    <ellipse cx="60" cy="106" rx="9.5" ry="6" fill="var(--branco)" stroke="var(--sombra)" stroke-width="1"/>
    <!-- orelhas de pontas redondas -->
    <path d="M16 36L18 11L39 20ZM84 36L82 11L61 20Z" fill="var(--castanho)"
          stroke="var(--castanho)" stroke-width="7" stroke-linejoin="round"/>
    <path d="M20 28L21 16L32 21ZM80 28L79 16L68 21Z" fill="var(--rosa)"
          stroke="var(--rosa)" stroke-width="3" stroke-linejoin="round"/>
    <!-- cabeça grande e bochechuda -->
    <path d="M50 13C74 13 91 28 91 49C91 68 74 78 50 78S9 68 9 49C9 28 26 13 50 13Z" fill="var(--pelo)"/>
    <!-- riscas da testa -->
    <path d="M50 16V23M41 17L42.5 24M59 17L57.5 24"
          stroke="var(--castanho)" stroke-width="3.5" stroke-linecap="round"/>
    <!-- risca branca, da testa ao focinho -->
    <path d="M50 29C54 30 53 42 57 49C67 51 76 57 74 65C70 74 61 78 50 78S30 74 26 65C24 57 33 51 43 49C47 42 46 30 50 29Z" fill="var(--branco)"/>
    <!-- rosetas -->
    <ellipse cx="20" cy="61" rx="6" ry="3.8" fill="var(--rosa)" opacity="0.75"/>
    <ellipse cx="80" cy="61" rx="6" ry="3.8" fill="var(--rosa)" opacity="0.75"/>
    <!-- olhos grandes: íris azul, pupila larga e dois brilhos -->
    <g class="nala-olhos">
      <ellipse cx="31" cy="49" rx="8.5" ry="9.5" fill="var(--escuro)"/>
      <ellipse cx="69" cy="49" rx="8.5" ry="9.5" fill="var(--escuro)"/>
      <ellipse cx="31" cy="49.5" rx="7.3" ry="8.3" fill="var(--olhos)"/>
      <ellipse cx="69" cy="49.5" rx="7.3" ry="8.3" fill="var(--olhos)"/>
      <ellipse cx="31" cy="48.5" rx="5" ry="6.2" fill="#1d2a33"/>
      <ellipse cx="69" cy="48.5" rx="5" ry="6.2" fill="#1d2a33"/>
      <circle cx="33.5" cy="45" r="2.7" fill="#fff"/>
      <circle cx="71.5" cy="45" r="2.7" fill="#fff"/>
      <circle cx="28.5" cy="53" r="1.4" fill="#fff"/>
      <circle cx="66.5" cy="53" r="1.4" fill="#fff"/>
    </g>
    <!-- nariz e boca -->
    <path d="M47.5 59H52.500L50 61.500Z" fill="#dd8583" stroke="#dd8583" stroke-width="2" stroke-linejoin="round"/>
    <path d="M44 64.500Q47 68 50 64.500Q53 68 56 64.5" fill="none"
          stroke="var(--escuro)" stroke-width="1.7" stroke-linecap="round"/>
    <path class="nala-boca-aberta" d="M45.5 65.500Q50 64 54.5 65.500Q54 73 50 73T45.5 65.500Z" fill="#c4545a"/>
    <!-- bigodes -->
    <path d="M14 55L3 53M14 65L4 68M86 55L97 53M86 65L96 68"
          stroke="var(--castanho)" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
  </svg>`;

const balao = document.createElement("span");
balao.className = "nala-balao";
balao.setAttribute("role", "status"); // os leitores de ecrã também "ouvem" o miau
nala.append(balao);

document.querySelector(".abertura").append(nala);

// ---------- 2. O miau ----------

let vez = 0;
let temporizador;

nala.addEventListener("click", () => {
  // O % faz a lista recomeçar: depois do último miado, volta ao primeiro.
  balao.textContent = miados[vez % miados.length];
  vez = vez + 1;

  nala.classList.remove("a-miar");
  void nala.offsetWidth; // obriga o browser a recomeçar a animação do salto
  nala.classList.add("a-miar");

  clearTimeout(temporizador);
  temporizador = setTimeout(() => nala.classList.remove("a-miar"), 2200);
});
