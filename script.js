window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


function filtrar(categoria, botaoClicado) {
        const produtos = document.querySelectorAll(".produto");
        const botoes = document.querySelectorAll(".filtro-btn");

        produtos.forEach((produto) => {
          const categoriaProduto = produto.getAttribute("data-categoria");

          if (categoria === "todos" || categoriaProduto === categoria) {
            produto.style.display = "";
          } else {
            produto.style.display = "none";
          }
        });

        botoes.forEach((botao) => {
          botao.classList.remove("ativo");
        });

        botaoClicado.classList.add("ativo");
      }