// O bilhete colado na página: o texto está desfocado e abre com um toque.

// ---------- 1. A tua dedicatória (muda aqui) ----------

const dedicatoria = {
  titulo: "Para ti",
  texto: [
    "Meu anjo,",
    "Espero que tenhas um Natal muito feliz. Apesar de não estar contigo na noite de Natal, estás sempre presente no meu coração.",
    "Este ano não foi fácil, mas, apesar de tudo, fazes tanto por mim que quero mostrar-te, com este pequeno gesto, que também quero e vou fazer tudo por ti.",
    "Gosto muito de ti, nunca te esqueças.",
    "O meu coração é teu.",
  ],
  assinatura: "Do Daniel ❤︎⁠",
};

// ---------- 2. O bilhete ----------

const bilhete = document.createElement("button");
bilhete.type = "button";
bilhete.className = "bilhete";
bilhete.setAttribute("aria-label", "Abrir a dedicatória");

const desfocado = document.createElement("span");
desfocado.className = "bilhete-desfocado";
desfocado.setAttribute("aria-hidden", "true");
desfocado.textContent = dedicatoria.texto.join(" ").slice(0, 110);

const convite = document.createElement("span");
convite.className = "bilhete-convite";
convite.textContent = "Toca para ler";

bilhete.append(desfocado, convite);
document.querySelector(".abertura").after(bilhete);

// ---------- 3. A carta que se abre ----------

const cartaAberta = document.createElement("dialog");
cartaAberta.className = "dedicatoria";

// Cria um elemento com texto e põe-no na carta.
function escrever(etiqueta, classe, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.className = classe;
  elemento.textContent = texto;
  cartaAberta.append(elemento);
  return elemento;
}

escrever("h2", "dedicatoria-titulo", dedicatoria.titulo);
for (const paragrafo of dedicatoria.texto) {
  escrever("p", "dedicatoria-texto", paragrafo);
}
escrever("p", "dedicatoria-assinatura", dedicatoria.assinatura);
const guardar = escrever("button", "dedicatoria-fechar", "Fechar a carta");
document.body.append(cartaAberta);

bilhete.addEventListener("click", () => {
  cartaAberta.showModal();
  cartaAberta.scrollTop = 0; // uma carta comprida começa sempre no princípio
});
guardar.addEventListener("click", () => cartaAberta.close());