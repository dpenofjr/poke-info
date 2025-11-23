let cardContainer = document.querySelector(".card-container");
let dados = [];

async function carregarDados() {
    // Se os dados ainda não foram carregados, busca do data.json
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    renderizarCards(dados);
}

async function iniciarBusca() {
    // Pega o valor do input, converte para minúsculas e remove espaços em branco
    let termoBusca = document.querySelector('input[type="text"]').value.toLowerCase().trim();

    // Filtra os dados com base no termo de busca
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.nome_alemao.toLowerCase().includes(termoBusca) ||
        dado.tipo.toLowerCase().includes(termoBusca) ||
        dado.regiao.toLowerCase().includes(termoBusca));

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ''; // Limpa os resultados anteriores
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <img src=${dado.imagem} alt=${dado.nome} class="card-image">
        <div class="card-content">
            <h2>${dado.nome}</h2>
            <p>Região: ${dado.regiao}</p>
            <p>Nome em Alemão: ${dado.nome_alemao}</p>
            <p>Tipo: ${dado.tipo}</p>
            <p>${dado.descricao}</p>
            <p>Fraquezas: ${dado.fraqueza}</p>
            <a href=${dado.link}
                target="_blank">Saiba mais - Bulbapedia</a>
        </div>
        `
        cardContainer.appendChild(article);
    }
}

window.onload = carregarDados;