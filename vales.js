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

// Cria um elemento HTML com uma classe e um texto. Por exemplo,
//   criarElemento("p", "cartao-preco", "1 beijo")
// cria <p class="cartao-preco">1 beijo</p>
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
  const botao = criarElemento("button", "cartao-botao", "Resgatar"); // texto fixo

  cartao.append(categoria, titulo, descricao, preco, botao);
  return cartao;
}

const catalogo = document.querySelector("#catalogo");

// Para cada vale da lista: cria o cartão e põe-no na página.
for (const vale of vales) {
  catalogo.append(criarCartao(vale));
}