// A Nala: senta-se na carta ou em cima dos vales, esconde-se e dorme na cama.

// ---------- 1. O que ela diz (muda à vontade) ----------

const falas = {
  // sentada, na carta ou em cima de um vale
  sentada: [
    "Miau!",
    "Miau! (Quero biscoito!)",
    "Miau... Temos menos 1 bola de natal...",
    "MIAU! A taça já está vazia!",
    "Miau. Hoje quero comer sopa.",
    "MIAU! Quero um pouco do Bacon!",
    "Miau? Isto também é meu?",
  ],
  // quando a descobrem atrás de um vale
  descoberta: [
    "MIAU! Hey, deixa-me estar!",
    "Shhh... estava a dormir...",
    "Miau? Como é que me encontraste?",
    "Já sabias deste meu esconderijo?",
    "Miau. Olá tu.",
  ],
  // apanhada a arranhar um vale, antes de fugir
  apanhada: [
    "MIAU! Não fui eu!",
    "Miau?! Já estava assim!",
    "Adoro arranhar aqui..",
    "Já vou embora!",
  ],
  // a dormir: 1.º e 2.º toque
  dormir: [
    "Prrrrr...",
    "Prr... Prr...",
    "Prrr... biscoitos... prrr...",
    "Prr... só mais 5 minutos...",
  ],
  // a dormir: 3.º toque
  zangada: [
    "MIAU! Tira daqui a mão ou arranho!",
    "MIAU! Desculpa, não foi de propósito!",
    "MIAU! A gerência está FECHADA!",
  ],
};

const MUDA_QUANDO_LHE_TOCAM = true; // false: fala, mas fica onde está
const TOQUES_PARA_ACORDAR = 3;
const SEGUNDOS_EM_CADA_SITIO = 14;
const SEGUNDOS_A_DORMIR = 42;
const SEGUNDOS_PARA_O_SEGUIR = 3;  // quando ele muda de zona da página
const VELOCIDADE = 95;          // a andar, em píxeis por segundo
const VELOCIDADE_A_FUGIR = 380; // a correr

// ---------- 2. Os desenhos ----------

const nala = document.createElement("button");
nala.type = "button";
nala.className = "nala";
nala.setAttribute("aria-label", "Fazer festas à Nala");
nala.innerHTML = `
  <svg class="sentada" viewBox="0 0 100 112" aria-hidden="true">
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
    <path d="M47.5 59H52.5L50 61.5Z" fill="#dd8583" stroke="#dd8583" stroke-width="2" stroke-linejoin="round"/>
    <path d="M44 64.5Q47 68 50 64.5Q53 68 56 64.5" fill="none"
          stroke="var(--escuro)" stroke-width="1.7" stroke-linecap="round"/>
    <path class="nala-boca-aberta" d="M45.5 65.5Q50 64 54.5 65.5Q54 73 50 73T45.5 65.5Z" fill="#c4545a"/>
    <!-- bigodes -->
    <path d="M14 55L3 53M14 65L4 68M86 55L97 53M86 65L96 68"
          stroke="var(--castanho)" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
  </svg>
  <svg class="so-cauda" viewBox="0 0 100 112" aria-hidden="true">
    <g fill="none" stroke-width="15" stroke-linecap="round">
      <path d="M52 112C52 84 40 74 46 54C50 42 62 40 66 48" stroke="var(--pelo)"/>
      <path d="M46 54C50 42 62 40 66 48" stroke="var(--castanho)"/>
      <path d="M43 72L56 68M47 88L61 85" stroke="var(--castanho)" stroke-width="4"/>
    </g>
  </svg>
  <svg class="de-lado" viewBox="0 0 94 124" aria-hidden="true">
    <!-- as marcas das garras no vale -->
    <g class="marcas" fill="none" stroke="var(--castanho)" stroke-width="2.4" stroke-linecap="round">
      <path d="M75 30L73 62"/><path d="M82 28L81 64"/><path d="M89 30L89 62"/>
    </g>
    <!-- cauda, com a ponta escura -->
    <g class="cauda-esticada" fill="none" stroke-width="9" stroke-linecap="round">
      <path d="M26 100C10 106 4 92 9 78" stroke="var(--pelo)"/>
      <path d="M7 86C7 83 8 81 9 78" stroke="var(--castanho)"/>
    </g>
    <!-- a pata da frente e a de trás mais distantes -->
    <g class="braco braco-b"><path d="M52 62L74 40" stroke="var(--castanho)" stroke-width="9" stroke-linecap="round"/><path d="M75 39L78 36" stroke="var(--sombra)" stroke-width="10" stroke-linecap="round"/></g>
    <path d="M44 94L46 114" stroke="var(--castanho)" stroke-width="11" stroke-linecap="round"/>
    <path d="M47 117H52" stroke="var(--sombra)" stroke-width="8" stroke-linecap="round"/>
    <!-- corpo esticado, em pé -->
    <path d="M34 94C34 80 40 68 44 56" fill="none" stroke="var(--pelo)" stroke-width="29" stroke-linecap="round"/>
    <path d="M45 96C46 84 52 74 54 64" fill="none" stroke="var(--branco)" stroke-width="7" stroke-linecap="round"/>
    <path d="M22 88L32 90M24 78L34 81M28 68L37 72" stroke="var(--castanho)" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="32" cy="99" rx="14" ry="13" fill="var(--pelo)"/>
    <path d="M30 104V114" stroke="var(--pelo)" stroke-width="13" stroke-linecap="round"/>
    <path d="M30 117H37" stroke="var(--branco)" stroke-width="8" stroke-linecap="round"/>
    <!-- cabeça de perfil, a olhar para cima -->
    <g transform="translate(39 37) rotate(-14) scale(0.88)">
      <path d="M5 -18C5 -26 8 -32 12 -34C16 -30 18 -23 18 -14Z" fill="var(--castanho)" stroke="var(--castanho)" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 -21C16 -21 25 -11 26 -1C33 2 33 13 24 17C17 22 8 22 0 22C-14 22 -24 13 -24 0S-14 -21 0 -21Z" fill="var(--pelo)"/>
      <path d="M-15 -11C-17 -21 -13 -32 -6 -38C0 -33 4 -25 4 -14C-2 -9 -10 -8 -15 -11Z" fill="var(--pelo)"/>
      <path d="M-14.5 -22C-13 -29 -10 -34 -6 -38C-1 -34 2 -28 3.3 -21C-2 -25 -9 -25 -14.5 -22Z" fill="var(--castanho)"/>
      <path d="M-4.5 -33C0 -28 2.5 -21 2 -14.5C-1 -13 -3 -13 -4.5 -14C-3 -20 -3 -27 -4.5 -33Z" fill="var(--rosa)"/>
      <path d="M22 -11C25 -7 26 -4 26 -1C33 2 33 13 24 17C18 21 11 21 6 20C5 12 11 6 18 4C22 0 23 -6 22 -11Z" fill="var(--branco)"/>
      <path d="M8 -19L9 -12M14 -16L14 -10" stroke="var(--castanho)" stroke-width="2.6" stroke-linecap="round"/>
      <g class="nala-olhos-lado">
        <ellipse cx="12" cy="-1" rx="5.2" ry="6.8" fill="var(--escuro)"/>
        <ellipse cx="12.3" cy="-.8" rx="4.3" ry="5.8" fill="var(--olhos)"/>
        <ellipse cx="13.5" cy="-1" rx="2.8" ry="4.4" fill="#1d2a33"/>
        <circle cx="13.8" cy="-3.4" r="1.6" fill="#fff"/>
      </g>
      <ellipse cx="2" cy="9" rx="5" ry="3.2" fill="var(--rosa)" opacity=".75"/>
      <path d="M27 1.500L31.5 3L28.5 5.500Z" fill="#dd8583" stroke="#dd8583" stroke-width="2" stroke-linejoin="round"/>
      <path d="M28 7C27 11 23 12 20 11" fill="none" stroke="var(--escuro)" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M14 9L1 14M15 12L4 19" stroke="var(--castanho)" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>
    </g>
    <!-- a pata da frente mais próxima -->
    <g class="braco braco-a"><path d="M50 66L78 46" stroke="var(--pelo)" stroke-width="10" stroke-linecap="round"/><path d="M79 45L83 42" stroke="var(--branco)" stroke-width="11" stroke-linecap="round"/></g>
  </svg>`;

const cama = document.createElement("button");
cama.type = "button";
cama.className = "cama";
cama.setAttribute("aria-label", "Cama da Nala");
cama.innerHTML = `
  <svg viewBox="0 0 200 168" aria-hidden="true">
    <defs><clipPath id="entrada"><ellipse cx="100" cy="106" rx="56" ry="48"/></clipPath></defs>
    <!-- a cama: gruta de feltro com orelhas -->
    <path d="M34 66L40 14L84 40ZM166 66L160 14L116 40Z" fill="#ef9fb8" stroke="#ef9fb8" stroke-width="12" stroke-linejoin="round"/>
    <path d="M18 160C4 92 32 32 100 32S196 92 182 160Q100 172 18 160Z" fill="#f6b3c7"/>
    <path d="M30 150C20 96 42 46 100 44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" opacity="0.8"/>
    <ellipse cx="100" cy="106" rx="61" ry="53" fill="#e58aa8"/>
    <ellipse cx="100" cy="106" rx="56" ry="48" fill="#a9506f"/>
    <g clip-path="url(#entrada)">
      <ellipse cx="100" cy="152" rx="66" ry="22" fill="#fde3ea"/>
      <!-- a Nala enroscada -->
      <g class="cama-gata">
        <ellipse cx="108" cy="124" rx="45" ry="25" fill="var(--pelo)"/>
        <path d="M122 101L124 111M134 105L134 115M145 113L142 121" stroke="var(--castanho)" stroke-width="4" stroke-linecap="round"/>
        <path d="M150 128C150 146 116 150 92 146" fill="none" stroke="var(--pelo)" stroke-width="13" stroke-linecap="round"/>
        <path d="M104 147.5L92 146" stroke="var(--castanho)" stroke-width="13" stroke-linecap="round"/>
        <path d="M53 108L51 86L68 95ZM99 108L101 86L84 95Z" fill="var(--castanho)" stroke="var(--castanho)" stroke-width="5" stroke-linejoin="round"/>
        <ellipse cx="76" cy="117" rx="29" ry="24" fill="var(--pelo)"/>
        <path d="M76 95V101M69 96L70 102M83 96L82 102" stroke="var(--castanho)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M76 104C79 106 79 112 81 116C88 117 94 122 92 129C88 136 82 140 76 140S64 136 60 129C58 122 64 117 71 116C73 112 73 106 76 104Z" fill="var(--branco)"/>
        <ellipse cx="55" cy="125" rx="4" ry="2.5" fill="var(--rosa)"/>
        <ellipse cx="97" cy="125" rx="4" ry="2.5" fill="var(--rosa)"/>
        <path d="M74 125H78L76 127Z" fill="#dd8583" stroke="#dd8583" stroke-width="1.5" stroke-linejoin="round"/>
        <g class="olhos-fechados" fill="none" stroke="var(--escuro)" stroke-linecap="round">
          <path d="M58 117Q63 122 68 117M84 117Q89 122 94 117" stroke-width="2.2"/>
          <path d="M72 130Q74 132 76 130Q78 132 80 130" stroke-width="1.5"/>
        </g>
        <g class="olhos-zangados">
          <!-- amuada: pálpebras a meio, beicinho e bochechas cheias -->
          <circle cx="62" cy="117" r="7" fill="var(--escuro)"/><circle cx="90" cy="117" r="7" fill="var(--escuro)"/>
          <circle cx="62" cy="117" r="6" fill="var(--olhos)"/><circle cx="90" cy="117" r="6" fill="var(--olhos)"/>
          <circle cx="63" cy="118" r="4" fill="#1d2a33"/><circle cx="89" cy="118" r="4" fill="#1d2a33"/>
          <circle cx="64.5" cy="117.8" r="1.4" fill="#fff"/><circle cx="90.5" cy="117.8" r="1.4" fill="#fff"/>
          <path d="M53 117C52 105 71 105 70.5 114Q62 113.5 53 117ZM81.5 114C81 105 100 105 99 117Q90 113.5 81.5 114Z" fill="var(--pelo)"/>
          <path d="M54 116.5Q62 113.5 70 114M98 116.5Q90 113.5 82 114" stroke="var(--escuro)" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="54" cy="126" rx="5.5" ry="3.5" fill="var(--rosa)"/><ellipse cx="98" cy="126" rx="5.5" ry="3.5" fill="var(--rosa)"/>
          <path d="M71.5 133Q76 129 80.5 133" fill="none" stroke="var(--escuro)" stroke-width="1.8" stroke-linecap="round"/>
        </g>
      </g>
    </g>
  </svg>
  <span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>`;

const andante = document.createElement("button");
andante.type = "button";
andante.setAttribute("aria-label", "Fazer festas à Nala");
andante.className = "andante";
andante.hidden = true;
andante.innerHTML = `
  <svg class="passeio" viewBox="0 0 110 90" aria-hidden="true">
    <g class="andar-cauda" fill="none" stroke-width="9" stroke-linecap="round">
      <path d="M16 58C2 52 4 34 10 24" stroke="var(--pelo)"/>
      <path d="M6.5 34C7.5 30 8.5 27 10 24" stroke="var(--castanho)"/>
    </g>
    <g stroke-width="10" stroke-linecap="round" fill="none">
      <g class="pata pata-b"><path d="M32 68V76" stroke="var(--castanho)"/><path d="M32 82V83" stroke="var(--sombra)"/></g>
      <g class="pata pata-a"><path d="M66 68V76" stroke="var(--castanho)"/><path d="M66 82V83" stroke="var(--sombra)"/></g>
      <path d="M26 60H62" stroke="var(--pelo)" stroke-width="31"/>
      <path d="M34 47V53M43 46V52M25 49L26 54" stroke="var(--castanho)" stroke-width="3.5"/>
      <g class="pata pata-a"><path d="M22 68V76" stroke="var(--pelo)"/><path d="M22 82V83" stroke="var(--branco)"/></g>
      <g class="pata pata-b"><path d="M56 68V76" stroke="var(--pelo)"/><path d="M56 82V83" stroke="var(--branco)"/></g>
    </g>
    <g transform="translate(33 -5) scale(0.78)">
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
    <path d="M47.5 59H52.5L50 61.5Z" fill="#dd8583" stroke="#dd8583" stroke-width="2" stroke-linejoin="round"/>
    <path d="M44 64.5Q47 68 50 64.5Q53 68 56 64.5" fill="none"
          stroke="var(--escuro)" stroke-width="1.7" stroke-linecap="round"/>
    <path class="nala-boca-aberta" d="M45.5 65.5Q50 64 54.5 65.5Q54 73 50 73T45.5 65.5Z" fill="#c4545a"/>
    <!-- bigodes -->
    <path d="M14 55L3 53M14 65L4 68M86 55L97 53M86 65L96 68"
          stroke="var(--castanho)" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
    </g>
  </svg>
  <svg class="corrida" viewBox="0 0 150 84" aria-hidden="true">
    <!-- o pó que levanta -->
    <g class="po" fill="var(--papel)" stroke="var(--sombra)">
      <circle cx="26" cy="76" r="5"/><circle cx="14" cy="72" r="4"/><circle cx="5" cy="77" r="3"/>
    </g>
    <g class="galope">
      <g class="cauda-ao-vento" fill="none" stroke-width="9" stroke-linecap="round">
        <path d="M36 38C24 30 18 38 6 30" stroke="var(--pelo)"/>
        <path d="M14 33.5L6 30" stroke="var(--castanho)"/>
      </g>
      <g class="tras longe"><path d="M44 46L46 66" stroke="var(--castanho)" stroke-width="10" stroke-linecap="round"/><path d="M46 70H50" stroke="var(--sombra)" stroke-width="8" stroke-linecap="round"/></g>
      <g class="frente longe"><path d="M92 48L92 66" stroke="var(--castanho)" stroke-width="9" stroke-linecap="round"/><path d="M92 70H96" stroke="var(--sombra)" stroke-width="8" stroke-linecap="round"/></g>
      <path d="M46 41C60 36 78 38 94 42" fill="none" stroke="var(--pelo)" stroke-width="27" stroke-linecap="round"/>
      <path d="M54 52C66 50 78 51 90 54" fill="none" stroke="var(--branco)" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 28L48 37M61 26L59 35M72 26L70 35" stroke="var(--castanho)" stroke-width="3.5" stroke-linecap="round"/>
      <g class="tras"><path d="M42 46L43 66" stroke="var(--pelo)" stroke-width="13" stroke-linecap="round"/><path d="M43 70H48" stroke="var(--branco)" stroke-width="9" stroke-linecap="round"/></g>
      <g class="frente"><path d="M96 48L96 66" stroke="var(--pelo)" stroke-width="10" stroke-linecap="round"/><path d="M96 70H100" stroke="var(--branco)" stroke-width="9" stroke-linecap="round"/></g>
      <g transform="translate(108 30) scale(0.92)">
      <path d="M5 -18C5 -26 8 -32 12 -34C16 -30 18 -23 18 -14Z" fill="var(--castanho)" stroke="var(--castanho)" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 -21C16 -21 25 -11 26 -1C33 2 33 13 24 17C17 22 8 22 0 22C-14 22 -24 13 -24 0S-14 -21 0 -21Z" fill="var(--pelo)"/>
      <path d="M-15 -11C-17 -21 -13 -32 -6 -38C0 -33 4 -25 4 -14C-2 -9 -10 -8 -15 -11Z" fill="var(--pelo)"/>
      <path d="M-14.5 -22C-13 -29 -10 -34 -6 -38C-1 -34 2 -28 3.3 -21C-2 -25 -9 -25 -14.5 -22Z" fill="var(--castanho)"/>
      <path d="M-4.5 -33C0 -28 2.5 -21 2 -14.5C-1 -13 -3 -13 -4.5 -14C-3 -20 -3 -27 -4.5 -33Z" fill="var(--rosa)"/>
      <path d="M22 -11C25 -7 26 -4 26 -1C33 2 33 13 24 17C18 21 11 21 6 20C5 12 11 6 18 4C22 0 23 -6 22 -11Z" fill="var(--branco)"/>
      <path d="M8 -19L9 -12M14 -16L14 -10" stroke="var(--castanho)" stroke-width="2.6" stroke-linecap="round"/>
      <g class="nala-olhos-lado">
        <ellipse cx="12" cy="-1" rx="5.2" ry="6.8" fill="var(--escuro)"/>
        <ellipse cx="12.3" cy="-.8" rx="4.3" ry="5.8" fill="var(--olhos)"/>
        <ellipse cx="13.5" cy="-1" rx="2.8" ry="4.4" fill="#1d2a33"/>
        <circle cx="13.8" cy="-3.4" r="1.6" fill="#fff"/>
      </g>
      <ellipse cx="2" cy="9" rx="5" ry="3.2" fill="var(--rosa)" opacity=".75"/>
      <path d="M27 1.500L31.5 3L28.5 5.500Z" fill="#dd8583" stroke="#dd8583" stroke-width="2" stroke-linejoin="round"/>
      <path d="M28 7C27 11 23 12 20 11" fill="none" stroke="var(--escuro)" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M14 9L1 14M15 12L4 19" stroke="var(--castanho)" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>
      </g>
    </g>
  </svg>`;

// Uma camada invisível do tamanho da página, por onde a gata anda.
const passadeira = document.createElement("div");
passadeira.className = "passadeira";
passadeira.append(andante);

const arranhao = document.createElement("div");
arranhao.className = "arranhao";
arranhao.setAttribute("aria-hidden", "true");
arranhao.innerHTML = `
  <svg viewBox="0 0 300 300">
    <path d="M70 30Q100 150 60 270Q84 150 70 30Z"/>
    <path d="M130 15Q164 150 120 285Q148 150 130 15Z"/>
    <path d="M190 15Q224 150 180 285Q208 150 190 15Z"/>
    <path d="M248 30Q278 150 238 270Q262 150 248 30Z"/>
  </svg>`;

const balao = document.createElement("span");
balao.className = "nala-balao";
balao.setAttribute("role", "status"); // os leitores de ecrã também "ouvem" o miau

const carta = document.querySelector(".abertura");
const vitrina = document.querySelector("#catalogo");
document.querySelector("main").after(cama);
document.body.append(passadeira, arranhao);

// ---------- 3. O estado: onde está e o que está a fazer ----------

let lugar = "carta";    // "carta", "vale", "escondida", "descoberta", "arranhar", "cama" ou "a-caminho"
let valeAtual = null;   // o cartão onde está sentada ou escondida
let toques = 0;         // quantas vezes lhe tocaram enquanto dorme
let horaDeSair = 0;     // quando volta a passear
let ultimaFala = "";
let temporizador;       // o do balão
let partida;            // o de mudar de sítio depois de um toque
let passos = null;      // a animação de andar, enquanto dura

// Escolhe um elemento ao acaso.
function aoAcaso(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// Mostra uma fala no balão, por cima de quem fala (a gata ou a cama).
function dizer(quem, lista) {
  ultimaFala = aoAcaso(lista.filter((fala) => fala !== ultimaFala));
  quem.append(balao);
  balao.textContent = ultimaFala;

  nala.classList.remove("a-miar");
  cama.classList.remove("a-miar");
  andante.classList.remove("a-miar");
  void quem.offsetWidth; // obriga o browser a recomeçar a animação
  quem.classList.add("a-miar");

  clearTimeout(temporizador);
  temporizador = setTimeout(() => quem.classList.remove("a-miar"), 2600);
}

// Põe a gata na borda de cima do cartão onde ela está.
function alinhar() {
  if (!valeAtual) return;
  if (lugar === "arranhar") {
    // em pé na base do cartão, encostada ao lado esquerdo
    nala.style.top = `${valeAtual.offsetTop + valeAtual.offsetHeight - nala.offsetHeight + 4}px`;
    nala.style.left = `${valeAtual.offsetLeft - 14}px`;
    return;
  }
  const sentada = lugar === "vale";
  const altura = sentada ? nala.offsetHeight - 4 : nala.offsetHeight * 0.76;
  nala.style.top = `${valeAtual.offsetTop - altura}px`;
  nala.style.left = `${valeAtual.offsetLeft + valeAtual.offsetWidth - nala.offsetWidth - 16}px`;
}

// Muda a gata de sítio: sai a andar (ou a correr), arruma o sítio antigo e entra no novo.
// É "async" porque tem de esperar ("await") que ela acabe de andar.
async function irPara(novoLugar, aFugir = false) {
  if (lugar === "a-caminho") return;
  const lugarAntigo = lugar;
  const origem = chao(lugarAntigo);
  lugar = "a-caminho";
  clearTimeout(partida);

  // 1. Sai pela direita.
  nala.hidden = true;
  cama.classList.remove("com-gata", "zangada", "a-miar");
  await andar(origem, "sair", aFugir);

  // 2. Arruma o sítio antigo e escolhe o novo.
  if (valeAtual) valeAtual.style.zIndex = "";
  valeAtual = null;
  toques = 0;
  nala.className = "nala";
  nala.style.top = "";
  nala.style.left = "";
  if (["vale", "escondida", "arranhar"].includes(novoLugar)) valeAtual = escolherVale(novoLugar);

  // 3. Entra pela esquerda, até ao sítio novo. Se se for esconder, ninguém a vê chegar.
  if (novoLugar !== "escondida") {
    await andar(chao(novoLugar), "entrar");
  }
  pousar(novoLugar);
}

// Mostra a gata já no sítio, sem andar.
function pousar(novoLugar) {
  lugar = novoLugar;
  if (lugar === "cama") {
    nala.hidden = true;
    cama.classList.add("com-gata");
  } else {
    nala.hidden = false;
    if (lugar === "carta") {
      carta.append(nala);
    } else {
      nala.classList.add("no-vale");
      if (lugar === "escondida") {
        nala.classList.add("escondida");
        valeAtual.style.zIndex = 2; // o cartão fica à frente da gata
      }
      if (lugar === "arranhar") nala.classList.add("arranhar");
      vitrina.append(nala);
      alinhar();
    }
  }
  const segundos = lugar === "cama" ? SEGUNDOS_A_DORMIR : SEGUNDOS_EM_CADA_SITIO;
  horaDeSair = Date.now() + segundos * 1000;
}

// O chão de cada sítio: x é o centro da gata e y é onde pousa as patas.
function chao(sitio) {
  if (sitio === "cama") {
    const caixa = cama.getBoundingClientRect();
    return { x: caixa.left + caixa.width / 2, y: caixa.bottom - 8, largura: 104 };
  }
  if (sitio === "carta") {
    const caixa = carta.getBoundingClientRect();
    return { x: caixa.right - 68, y: caixa.top + 6, largura: 124 };
  }
  const caixa = valeAtual.getBoundingClientRect();
  if (sitio === "arranhar") {
    return { x: caixa.left + 38, y: caixa.bottom + 2, largura: 104 }; // o chão é a base do vale
  }
  return { x: caixa.right - 53, y: caixa.top + 4, largura: 104 };
}

// Anda na horizontal, entre a borda do ecrã e o sítio. Se ninguém está a ver, não anda.
async function andar(sitio, sentido, aFugir = false) {
  const visivel = sitio.y > 0 && sitio.y < window.innerHeight + 80;
  const semAnimacoes = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!visivel || semAnimacoes || document.hidden) return;

  const { x, largura } = sitio;
  const aqui = x - largura / 2;
  const velocidade = aFugir ? VELOCIDADE_A_FUGIR : VELOCIDADE;
  const [inicio, fim] = sentido === "sair"
    ? [aqui, document.documentElement.clientWidth + 10]
    : [-largura - 10, aqui];
  const duracao = Math.min((Math.abs(fim - inicio) / velocidade) * 1000, 5000);

  // cada desenho tem as suas proporções: a correr, fica mais comprida e mais baixa
  const comprimento = aFugir ? largura * 1.35 : largura;
  const altura = aFugir ? comprimento * (84 / 150) : comprimento * (90 / 110);
  andante.style.width = `${comprimento}px`;
  andante.style.top = `${sitio.y + window.scrollY - altura}px`;
  andante.classList.toggle("a-correr", aFugir);
  andante.hidden = false;
  passos = andante.animate(
    [{ transform: `translateX(${inicio}px)` }, { transform: `translateX(${fim}px)` }],
    { duration: duracao, fill: "forwards" },
  );
  await passos.finished; // se ela parar a meio, espera que recomece e chegue
  andante.hidden = true;
  andante.classList.remove("a-miar", "parada");
}

// Os vales que ele está a ver agora. Para arranhar conta a base; senão, o topo.
function valesNoEcra(sitio) {
  return [...vitrina.querySelectorAll(".cartao")].filter((cartao) => {
    const caixa = cartao.getBoundingClientRect();
    const y = sitio === "arranhar" ? caixa.bottom : caixa.top;
    return y > 110 && y < window.innerHeight - 10;
  });
}

// De preferência, um vale que esteja no ecrã.
function escolherVale(sitio) {
  const visiveis = valesNoEcra(sitio);
  return aoAcaso(visiveis.length > 0 ? visiveis : [...vitrina.querySelectorAll(".cartao")]);
}

// Este elemento está no ecrã, pelo menos em parte?
function noEcra(elemento) {
  const caixa = elemento.getBoundingClientRect();
  return caixa.bottom > 40 && caixa.top < window.innerHeight - 40;
}

// Os sítios que ele pode ver agora. Os repetidos saem mais vezes.
function sitiosNoEcra() {
  const sitios = [];
  const topoDaCarta = carta.getBoundingClientRect().top;
  if (topoDaCarta > 60 && topoDaCarta < window.innerHeight - 20) sitios.push("carta", "carta");
  if (noEcra(cama)) sitios.push("cama", "cama");
  if (valesNoEcra("vale").length > 0) sitios.push("vale", "vale", "escondida", "escondida", "escondida");
  if (valesNoEcra("arranhar").length > 0) sitios.push("arranhar", "arranhar");
  return sitios;
}

// ---------- 4. Os toques ----------

// Depois de um toque, fica pelo menos mais 7 segundos, para não fugir a meio.
function esperarUmPouco() {
  horaDeSair = Math.max(horaDeSair, Date.now() + 7000);
}

nala.addEventListener("click", () => {
  esperarUmPouco();

  if (lugar === "arranhar") {
    // apanhada em flagrante: dá um salto e foge
    if (nala.classList.contains("apanhada")) return;
    nala.classList.add("apanhada");
    dizer(nala, falas.apanhada);
    setTimeout(fugir, 1100);
    return;
  }

  if (lugar === "escondida") {
    // a cauda desce, e a gata aparece por cima do vale
    lugar = "descoberta";
    nala.classList.remove("escondida");
    nala.classList.add("descoberta");
    setTimeout(() => {
      if (lugar === "descoberta") dizer(nala, falas.descoberta);
    }, 500);
    return;
  }

  dizer(nala, lugar === "descoberta" ? falas.descoberta : falas.sentada);
  if (MUDA_QUANDO_LHE_TOCAM) {
    clearTimeout(partida); // se lhe tocarem outra vez, a contagem recomeça
    partida = setTimeout(mudarDeSitio, 1800);
  }
});

// A andar: para um bocadinho, diz uma fala e segue caminho. A fugir, não para.
andante.addEventListener("click", () => {
  const caixa = andante.getBoundingClientRect();
  const centro = caixa.left + caixa.width / 2;
  const margem = 107; // meio balão, para não ficar cortado na borda do ecrã
  const largura = document.documentElement.clientWidth;
  const alvo = Math.min(Math.max(centro, margem), largura - margem);
  andante.style.setProperty("--desvio", `${alvo - centro}px`);

  dizer(andante, falas.sentada);
  if (andante.classList.contains("a-correr")) return;

  passos.pause();
  andante.classList.add("parada");
  clearTimeout(partida);
  partida = setTimeout(() => {
    andante.classList.remove("parada", "a-miar");
    passos.play();
  }, 1600);
});

cama.addEventListener("click", () => {
  esperarUmPouco();

  if (lugar !== "cama") {
    irPara("cama"); // cama vazia: chama-a para dormir (se já não vier a caminho)
    return;
  }
  if (toques >= TOQUES_PARA_ACORDAR) return; // já está a arranhar

  toques = toques + 1;
  if (toques < TOQUES_PARA_ACORDAR) {
    dizer(cama, falas.dormir);
    navigator.vibrate?.([40, 60, 40, 60, 40]); // o telemóvel ronrona (só em Android)
  } else {
    acordar();
  }
});

function acordar() {
  cama.classList.add("zangada");
  dizer(cama, falas.zangada);

  arranhao.classList.remove("ativo");
  void arranhao.offsetWidth;
  arranhao.classList.add("ativo");
  setTimeout(() => arranhao.classList.remove("ativo"), 1400);

  setTimeout(fugir, 1800);
}

// Foge a correr e, quase sempre, vai esconder-se.
function fugir() {
  if (lugar !== "cama" && lugar !== "arranhar") return; // já se foi embora
  irPara(sitiosNoEcra().includes("carta") ? aoAcaso(["escondida", "carta"]) : "escondida", true);
}

// ---------- 5. Os passeios ----------

function passear() {
  const janelaAberta = document.querySelector("dialog[open]");
  if (lugar === "a-caminho" || janelaAberta || document.hidden) return;

  // Se ele já não a vê, não espera pela hora: vai ter com ele.
  const aVista = noEcra(lugar === "cama" ? cama : nala);
  if (!aVista) horaDeSair = Math.min(horaDeSair, Date.now() + SEGUNDOS_PARA_O_SEGUIR * 1000);

  if (Date.now() >= horaDeSair) mudarDeSitio();
}

function mudarDeSitio() {
  const aVista = noEcra(lugar === "cama" ? cama : nala);
  // Pode repetir o tipo de sítio se for para um que ele esteja a ver.
  const sitios = sitiosNoEcra().filter((sitio) => sitio !== lugar || !aVista);
  irPara(aoAcaso(sitios.length > 0 ? sitios : ["vale", "escondida"]));
}

pousar("carta");
setInterval(passear, 1000); // de segundo a segundo, vê se já são horas de sair

// Se os cartões mudarem de tamanho, a gata acompanha.
new ResizeObserver(() => {
  if (lugar !== "a-caminho") alinhar();
}).observe(vitrina);