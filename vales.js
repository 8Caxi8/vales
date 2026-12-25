// ---------- 1. Os dados ----------

const vales = [
  { id: "semana-sem-leitura", titulo: "Semana Sem Leitura", descricao: "7 dias sem ouvir «e se lêssemos um bocadinho?»", preco: "1 beijo", categoria: "Casa" },
  { id: "turno-da-nala", titulo: "Turno da Nala", descricao: "1 mês de folga na troca da areia.", preco: "3 festas à gerente", categoria: "Nala" },
  { id: "passeio-misterio", titulo: "Passeio Mistério", descricao: "Só sabes o destino quando chegarmos.", preco: "1 mochila pronta", categoria: "Passeios" },
  { id: "tarde-em-familia", titulo: "Tarde em Família", descricao: "Eu organizo tudo, tu só apareces.", preco: "1 abraço", categoria: "Família" },
  { id: "comando-supremo", titulo: "Comando Supremo", descricao: "Escolhes o que ver na TV por 1 mês e eu não reclamo.", preco: "Metade da manta", categoria: "Casa" },
  { id: "cozinheiro-de-servico", titulo: "Cozinheiro de Serviço", descricao: "Eu cozinho durante um mês.", preco: "Elogios ao chef", categoria: "Cozinha" },
  { id: "excepcao-a-regra", titulo: "Excepção à Regra", descricao: "Um dia de folga da dieta (para os dois!)", preco: "Partilhar a sobremesa", categoria: "Cozinha" },
  { id: "pai-bom-pai-mau", titulo: "Pai Bom, Pai Mau", descricao: "Durante uma semana EU ralho com a Nala. TU dás-lhe os doces.", preco: "1 biscoito para a Nala", categoria: "Nala" },
  { id: "noite-fora", titulo: "Noite fora", descricao: "Cinema, jantar, ou dançar, tu decides e eu vou.", preco: "OFERTA", categoria: "Especial" },
  { id: "fim-de-semana-fora", titulo: "Fim-de-semana fora", descricao: "Prepara-te para um fim-de-semana inesquecível. A Nala fica com a avó.", preco: "1 mala feita a horas", categoria: "Passeios" },
  { id: "segunda-via", titulo: "Segunda Via", descricao: "Reutiliza um vale já resgatado!", preco: "2 beijos", categoria: "Especial" },
  {
    id: "lampada-magica",
    titulo: "Lâmpada Mágica",
    descricao: "3 Desejos para ti.",
    preco: "Esfrega e é teu",
    categoria: "Especial",
    usos: 3,
    frases: [
      "Um já está, faltam 2...",
      "Só falta 1. Pensa bem!",
      "Acabaram-se os desejos. O génio volta para o ano...",
    ],
  },
];

// A tua chave do Web3Forms, entre as aspas. Vazia, a página não envia emails.
const CHAVE_EMAIL = "6a4ddc42-3fd9-4309-a861-7e8b833bcfe8";

// ---------- 2. A memória (localStorage) ----------

const CHAVE = "vales-usados"; // o nome da "gaveta" no localStorage

function lerUsados() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? {};
  } catch {
    return {}; // sem acesso ou com dados estragados, começa do zero
  }
}

function guardarUsados() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(usados));
  } catch {
    // não deu para guardar: a página continua a funcionar
  }
}

const usados = lerUsados(); // por exemplo: { "comando-supremo": 1 }

function vezesUsado(vale) {
  return usados[vale.id] ?? 0;
}

function estaGasto(vale) {
  return vezesUsado(vale) >= (vale.usos ?? 1);
}

// Soma 1 (ou tira 1, com -1) aos usos de um vale, guarda e atualiza o cartão.
function mudarUsos(vale, quanto) {
  usados[vale.id] = vezesUsado(vale) + quanto; // TODO E
  guardarUsados();                             // TODO F
  atualizarCartao(vale);                       // TODO G
}

// ---------- 3. Os cartões ----------

function criarElemento(etiqueta, classe, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

function criarCartao(vale) {
  const cartao = document.createElement("article");
  cartao.className = "cartao";
  cartao.dataset.id = vale.id;
  cartao.dataset.categoria = vale.categoria; // o CSS escolhe o desenho por aqui

  const categoria = criarElemento("p", "cartao-categoria", vale.categoria);
  const titulo = criarElemento("h3", "cartao-titulo", vale.titulo);
  const descricao = criarElemento("p", "cartao-descricao", vale.descricao);
  const preco = criarElemento("p", "cartao-preco", vale.preco);
  const botao = criarElemento("button", "cartao-botao", "Resgatar");

  botao.addEventListener("click", () => resgatar(vale));

  cartao.append(categoria, titulo, descricao, preco, botao);
  return cartao;
}

// Põe o cartão de acordo com o que está em "usados".
function atualizarCartao(vale) {
  const cartao = document.querySelector(`[data-id="${vale.id}"]`);
  const feitos = vezesUsado(vale);
  const gasto = estaGasto(vale);

  const descricao = cartao.querySelector(".cartao-descricao");
  if (feitos > 0 && vale.frases) {
    descricao.textContent = vale.frases[feitos - 1];
  } else {
    descricao.textContent = vale.descricao;
  }

  cartao.classList.toggle("resgatado", gasto); // põe ou tira o carimbo

  const botao = cartao.querySelector(".cartao-botao");
  botao.disabled = gasto;
  botao.textContent = gasto ? "Já resgatado" : "Resgatar";
}

// ---------- 4. A janela da Nala ----------

const janela = document.createElement("dialog");
janela.className = "janela";
document.body.append(janela);

// Limpa a janela e põe lá a Nala em ponto grande, com uma pergunta.
function prepararJanela(pergunta) {
  janela.replaceChildren();
  const desenho = document.querySelector(".nala .sentada");
  if (desenho) janela.append(desenho.cloneNode(true)); // uma cópia da gata
  janela.append(criarElemento("h2", "janela-titulo", pergunta));
}

// Junta um botão que fecha a janela e depois faz o que lhe pedirem.
function juntarBotao(classe, texto, aoCarregar) {
  const botao = criarElemento("button", classe, texto);
  botao.addEventListener("click", () => {
    janela.close();
    aoCarregar?.(); // o "?." só chama a função se ela existir
  });
  janela.append(botao);
}

// ---------- 5. Resgatar ----------

function resgatar(vale) {
  if (vale.id === "segunda-via") {
    abrirSegundaVia(vale);
    return;
  }

  prepararJanela(`Miau! Queres resgatar «${vale.titulo}»?`);
  janela.append(criarElemento("p", "janela-preco", `Preço: ${vale.preco}`));
  juntarBotao("janela-opcao", "Sim, quero!", () => {
    mudarUsos(vale, 1);
    avisar(vale.titulo, `Preço a cobrar: ${vale.preco}`);
  });
  juntarBotao("janela-fechar", "Ainda não");
  janela.showModal();
}

function abrirSegundaVia(segundaVia) {
  // Os vales já carimbados, menos a própria Segunda Via.
  const carimbados = vales.filter((vale) => estaGasto(vale) && vale !== segundaVia);

  if (carimbados.length === 0) {
    prepararJanela("Miau... ainda não tens vales carimbados. Guarda este para mais tarde!");
    juntarBotao("janela-fechar", "Está bem");
  } else {
    prepararJanela("Miau! Que vale queres de volta?");
    for (const vale of carimbados) {
      juntarBotao("janela-opcao", vale.titulo, () => {
        mudarUsos(vale, -vezesUsado(vale)); // volta ao início, com todos os usos
        mudarUsos(segundaVia, 1); // e a Segunda Via fica carimbada
        avisar(`Segunda Via (${vale.titulo})`, `Preço a cobrar: ${segundaVia.preco}`);
      });
    }
    juntarBotao("janela-fechar", "Agora não");
  }

  janela.showModal();
}

// ---------- 6. Aviso por email ----------

function avisar(titulo, mensagem, assunto = `Vale resgatado: ${titulo}`) {
  if (CHAVE_EMAIL === "") return;

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: CHAVE_EMAIL,
      subject: assunto,
      message: mensagem,
    }),
  })
    .then((resposta) => console.log("Email:", resposta.ok ? "enviado" : "recusado"))
    .catch((erro) => console.log("Email não enviado:", erro));
}

// ---------- 7. Pôr tudo na página ----------

const catalogo = document.querySelector("#catalogo");

for (const vale of vales) {
  catalogo.append(criarCartao(vale));
  atualizarCartao(vale); // repõe os carimbos guardados
}