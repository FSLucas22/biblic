// Sorteia entre todos os versículos, para que cada um tenha a mesma chance.
const total = livros.reduce(
  (soma, livro) => soma + livro.capitulos.reduce((n, capitulo) => n + capitulo.length, 0),
  0
);
let sorteio = Math.floor(Math.random() * total);
let livroAtual = 0;
let capituloAtual = 0;
let versiculoAtual = 0;

busca: for (let l = 0; l < livros.length; l++) {
  for (let c = 0; c < livros[l].capitulos.length; c++) {
    const quantidade = livros[l].capitulos[c].length;
    if (sorteio < quantidade) {
      livroAtual = l;
      capituloAtual = c;
      versiculoAtual = sorteio;
      break busca;
    }
    sorteio -= quantidade;
  }
}

function mostrarVersiculo() {
  const livro = livros[livroAtual];
  document.getElementById("referencia").textContent =
    `${livro.nome} ${capituloAtual + 1}:${versiculoAtual + 1}`;
  document.getElementById("versiculo").textContent =
    livro.capitulos[capituloAtual][versiculoAtual];
}

document.getElementById("proximo").addEventListener("click", () => {
  versiculoAtual++;
  if (versiculoAtual >= livros[livroAtual].capitulos[capituloAtual].length) {
    versiculoAtual = 0;
    capituloAtual++;
    if (capituloAtual >= livros[livroAtual].capitulos.length) {
      capituloAtual = 0;
      livroAtual = (livroAtual + 1) % livros.length;
    }
  }
  mostrarVersiculo();
});

mostrarVersiculo();
