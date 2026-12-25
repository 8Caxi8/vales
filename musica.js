// Música natalícia. Se existir o ficheiro indicado em FICHEIRO, toca-o.
// Se não existir, o próprio browser toca as melodias escritas aqui em baixo.
// Essas melodias são antigas e de uso livre: Jingle Bells (1857) e Deck the Halls (séc. XVI).

const FICHEIRO = "./audio/natal.mp3";
const VOLUME = 0.3; // entre 0 e 1

// Cada nota é "nome:tempos". C = dó, D = ré, E = mi, F = fá, G = sol, A = lá, B = si.
// O número é a oitava. Cada acorde dura 2 tempos.
const musicas = [
  {
    batidas: 184, // por minuto
    notas: `E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4
            F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2
            E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4
            F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4`,
    acordes: "C C C C C Am C C F F C Am D D G G C C C C C Am C C F F C Am G G C C",
  },
  {
    batidas: 168,
    notas: `G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2
            G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2
            D5:1.5 E5:.5 F5:1 D5:1 E5:1.5 F5:.5 G5:1 D5:1 E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1 B5:1 A5:1 G5:2
            G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5:1 D5:1 C5:2`,
    acordes: "C C Am C G C G C C C Am C G C G C G G C G C Am D G C C Am C F C G C",
  },
];

const acordesPossiveis = {
  C: { baixo: "C2", notas: ["E4", "G4", "C5"] },
  Am: { baixo: "A2", notas: ["E4", "A4", "C5"] },
  D: { baixo: "D2", notas: ["F#4", "A4", "C5"] },
  F: { baixo: "F2", notas: ["F4", "A4", "C5"] },
  G: { baixo: "G2", notas: ["D4", "G4", "B4"] },
};

// ---------- 1. Os instrumentos ----------

let audio = null; // só pode nascer depois de um toque: os browsers não deixam antes
let saida;
let ruido; // um segundo de "chhh", para a bateria e os guizos

function prepararAudio() {
  audio = new AudioContext();
  saida = audio.createGain();
  saida.gain.value = VOLUME;
  // o compressor segura os momentos mais altos, para o som não rachar
  const compressor = audio.createDynamicsCompressor();
  saida.connect(compressor).connect(audio.destination);

  ruido = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const amostras = ruido.getChannelData(0);
  for (let i = 0; i < amostras.length; i++) amostras[i] = Math.random() * 2 - 1;
}

// De "A4" para 440 Hz: cada meio-tom multiplica a frequência por 2^(1/12).
function frequencia(nota) {
  const meiosTons = { C: -9, "C#": -8, D: -7, E: -5, F: -4, "F#": -3, G: -2, A: 0, B: 2 };
  const nome = nota.slice(0, -1);
  const oitava = Number(nota.slice(-1));
  return 440 * 2 ** ((meiosTons[nome] + (oitava - 4) * 12) / 12);
}

// Um volume que ataca depressa e vai desaparecendo.
function envelope(inicio, duracao, forca) {
  const volume = audio.createGain();
  volume.gain.setValueAtTime(0.0001, inicio);
  volume.gain.exponentialRampToValueAtTime(forca, inicio + 0.008);
  volume.gain.exponentialRampToValueAtTime(0.0001, inicio + duracao);
  volume.connect(saida);
  return volume;
}

function tocarNota(hertz, inicio, duracao, forca, onda) {
  const som = audio.createOscillator();
  som.type = onda;
  som.frequency.value = hertz;
  som.connect(envelope(inicio, duracao, forca));
  som.start(inicio);
  som.stop(inicio + duracao);
}

function bombo(inicio) {
  const som = audio.createOscillator();
  som.frequency.setValueAtTime(150, inicio);
  som.frequency.exponentialRampToValueAtTime(45, inicio + 0.12);
  som.connect(envelope(inicio, 0.25, 0.9));
  som.start(inicio);
  som.stop(inicio + 0.25);
}

// Com sons agudos parecem guizos; com sons médios, uma palma.
function sopro(inicio, duracao, forca, hertz) {
  const som = audio.createBufferSource();
  const filtro = audio.createBiquadFilter();
  som.buffer = ruido;
  filtro.type = hertz > 5000 ? "highpass" : "bandpass";
  filtro.frequency.value = hertz;
  som.connect(filtro).connect(envelope(inicio, duracao, forca));
  som.start(inicio, Math.random() * 0.5);
  som.stop(inicio + duracao);
}

// ---------- 2. Tocar, dois tempos de cada vez ----------

// Transforma o texto das notas numa lista com o momento de cada uma.
function lerNotas(musica) {
  let tempo = 0;
  return musica.notas.trim().split(/\s+/).map((texto) => {
    const [nome, tempos] = texto.split(":");
    const nota = { nome, tempo, tempos: Number(tempos) };
    tempo = tempo + nota.tempos;
    return nota;
  });
}

function tocarMusica(numero) {
  const musica = musicas[numero % musicas.length];
  const batida = 60 / musica.batidas; // segundos por tempo
  const inicio = audio.currentTime + 0.15;
  const notas = lerNotas(musica);
  const acordes = musica.acordes.split(" ");
  const total = acordes.length * 2; // cada música toca duas vezes; a 2.ª com mais brilho

  function tocarParte(parte) {
    if (parte >= total) return;
    const repeticao = parte >= acordes.length;
    const primeiroTempo = (parte % acordes.length) * 2;
    const agora = inicio + parte * 2 * batida;
    const acorde = acordesPossiveis[acordes[parte % acordes.length]];

    // bateria e guizos
    bombo(agora);
    sopro(agora + batida, 0.16, 0.5, 1800);
    for (let meio = 0; meio < 4; meio++) {
      sopro(agora + (meio * batida) / 2, 0.07, meio % 2 === 0 ? 0.16 : 0.09, 8000);
    }

    // baixo aos saltos e acordes no contratempo
    const grave = frequencia(acorde.baixo);
    tocarNota(grave, agora, batida * 0.9, 0.5, "triangle");
    tocarNota(grave * 2, agora + batida, batida * 0.9, 0.4, "triangle");
    for (const nota of acorde.notas) {
      tocarNota(frequencia(nota), agora + batida / 2, batida * 0.6, 0.09, "triangle");
      tocarNota(frequencia(nota), agora + batida * 1.5, batida * 0.6, 0.09, "triangle");
    }

    // melodia, em sininhos
    for (const nota of notas) {
      if (nota.tempo < primeiroTempo || nota.tempo >= primeiroTempo + 2) continue;
      const quando = agora + (nota.tempo - primeiroTempo) * batida;
      const duracao = nota.tempos * batida + 0.35;
      const hertz = frequencia(nota.nome);
      tocarNota(hertz, quando, duracao, 0.34, "triangle");
      tocarNota(hertz * 1.004, quando, duracao, 0.16, "sine"); // quase igual: dá corpo
      if (repeticao) tocarNota(hertz * 2, quando, duracao, 0.12, "sine");
    }

    // Um relógio mudo: quando esta parte acaba, marca a que vem duas à frente.
    // Se a música estiver em pausa, o relógio também para.
    const relogio = audio.createOscillator();
    const mudo = audio.createGain();
    mudo.gain.value = 0;
    relogio.connect(mudo).connect(saida);
    relogio.start(agora);
    relogio.stop(agora + 2 * batida);
    relogio.onended = () => {
      if (parte === total - 1) tocarMusica(numero + 1);
      else tocarParte(parte + 3);
    };
  }

  // Três partes de avanço, para nunca haver um buraco.
  tocarParte(0);
  tocarParte(1);
  tocarParte(2);
}

// ---------- 3. O botão do som ----------

const CHAVE_SOM = "musica-desligada";
let ligada = true;
try {
  ligada = localStorage.getItem(CHAVE_SOM) !== "sim";
} catch {
  // sem memória, começa ligada
}

const botaoSom = document.createElement("button");
botaoSom.type = "button";
botaoSom.className = "botao-som";
botaoSom.innerHTML = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 18V5.5L19 3.5V16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="6.5" cy="18" rx="2.8" ry="2.3" fill="currentColor"/>
    <ellipse cx="16.5" cy="16" rx="2.8" ry="2.3" fill="currentColor"/>
    <path class="risco" d="M3 3L21 21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
document.body.append(botaoSom);

let comecou = false; // a música já tocou alguma vez?

const faixa = new Audio(FICHEIRO);
faixa.loop = true;
faixa.volume = VOLUME;
let semFicheiro = false;

// O ficheiro não existe ou não toca: passa para as melodias do browser.
faixa.addEventListener("error", () => {
  semFicheiro = true;
  if (comecou) atualizarSom();
});

function atualizarSom() {
  botaoSom.classList.toggle("desligado", !ligada);
  botaoSom.setAttribute("aria-label", ligada ? "Desligar a música" : "Ligar a música");

  const deveTocar = ligada && !document.hidden;
  comecou = comecou || deveTocar;

  if (!semFicheiro) {
    if (deveTocar) faixa.play().catch(() => {}); // se falhar, trata-se em "error"
    else faixa.pause();
    return;
  }

  if (deveTocar && !audio) {
    prepararAudio();
    tocarMusica(0);
  }
  if (!audio) return;
  if (deveTocar) audio.resume();
  else audio.suspend();
}

botaoSom.addEventListener("click", () => {
  // Se a música ainda não começou, o primeiro toque no botão liga-a.
  ligada = comecou ? !ligada : true;
  try {
    localStorage.setItem(CHAVE_SOM, ligada ? "nao" : "sim");
  } catch {
    // não deu para guardar a escolha
  }
  atualizarSom();
});

// O primeiro toque em qualquer sítio da página começa a música.
document.addEventListener("click", atualizarSom, { once: true });

// Pausa quando ele sai da página e continua quando volta.
document.addEventListener("visibilitychange", () => {
  if (comecou) atualizarSom();
});

botaoSom.classList.toggle("desligado", !ligada);
botaoSom.setAttribute("aria-label", "Ligar a música");

// ---------- 4. A entrada na loja ----------

// Avisa só na primeira vez que este browser entra na loja.
function avisarEntrada() {
  try {
    if (localStorage.getItem("ja-entrou")) return;
    localStorage.setItem("ja-entrou", "sim");
  } catch {
    // sem memória, avisa em todas as entradas
  }
  avisar("", "Alguém entrou na loja pela primeira vez.", "A loja tem um cliente!");
}

// Os browsers só deixam tocar som depois de um toque: este botão é esse toque.
window.addEventListener("load", () => {
  prepararJanela("Miau! Bem-vindo à loja. Queres entrar?");
  janela.append(criarElemento("p", "janela-preco", "Na primeira visita, a Nala avisa a gerência de que chegaste."));
  juntarBotao("janela-opcao", "Entrar na loja", avisarEntrada);
  janela.showModal();
});