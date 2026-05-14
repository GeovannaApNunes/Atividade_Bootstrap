// Detecta quando a página é movida
window.addEventListener("scroll", function () {

  // Pega a navbar pelo ID
  const navbar = document.getElementById("navbar");

  // Verifica se o scroll passou de 50px
  if (window.scrollY > 50) {

    // Adiciona a classe "scrolled"
    navbar.classList.add("scrolled");

  } else {

    // Remove a classe "scrolled"
    navbar.classList.remove("scrolled");
  }
});


// Função responsável por filtrar os produtos
function filtrar(categoria, botaoClicado) {

  // Seleciona todos os produtos
  const produtos = document.querySelectorAll(".produto");

  // Seleciona todos os botões de filtro
  const botoes = document.querySelectorAll(".filtro-btn");

  // Percorre cada produto
  produtos.forEach((produto) => {

    // Pega a categoria do produto
    const categoriaProduto = produto.getAttribute("data-categoria");

    // Verifica se deve mostrar o produto
    if (categoria === "todos" || categoriaProduto === categoria) {

      // Mostra o produto
      produto.style.display = "";

    } else {

      // Esconde o produto
      produto.style.display = "none";
    }
  });

  // Remove a classe "ativo" de todos os botões
  botoes.forEach((botao) => {
    botao.classList.remove("ativo");
  });

  // Adiciona a classe "ativo" no botão clicado
  botaoClicado.classList.add("ativo");
}