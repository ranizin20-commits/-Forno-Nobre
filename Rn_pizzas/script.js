
// CARRINHO DO FORNO NOBRE

let carrinho = JSON.parse(localStorage.getItem("carrinhoFornoNobre")) || [];

const numeroWhatsApp = "5574999050250";

// PREÇOS POR TAMANHO

const precos = {
    P: 30,
    M: 35,
    G: 42
};

// SALVAR CARRINHO

function salvarCarrinho() {
    localStorage.setItem(
        "carrinhoFornoNobre",
        JSON.stringify(carrinho)
    );
}

// ADICIONAR PIZZA

function adicionarAoPedido(nome, tamanho) {

    const preco = precos[tamanho];

    if (preco === undefined) {
        alert("Escolha um tamanho válido.");
        return;
    }

    const produto = carrinho.find(item =>
        item.nome === nome && item.tamanho === tamanho
    );

    if (produto) {
        produto.quantidade++;
    } else {
        carrinho.push({
            nome: nome,
            tamanho: tamanho,
            preco: preco,
            quantidade: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();

    alert(nome + " tamanho " + tamanho + " foi adicionada ao pedido!");
}

// ATUALIZAR CARRINHO

function atualizarCarrinho() {

    const itens = document.getElementById("itens-carrinho");
    const totalElemento = document.getElementById("total");

    if (!itens || !totalElemento) return;

    itens.innerHTML = "";

    let total = 0;

    if (carrinho.length === 0) {
        itens.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach((produto, indice) => {

        const subtotal = produto.preco * produto.quantidade;

        total += subtotal;

        itens.innerHTML += `
            <div class="item-carrinho">

                <h3>${produto.nome}</h3>

                <p>Tamanho: ${produto.tamanho || "Não informado"}</p>

                <p>Preço unitário: R$ ${produto.preco.toFixed(2)}</p>

                <button onclick="alterarQuantidade(${indice}, -1)">
                    -
                </button>

                <strong>${produto.quantidade}</strong>

                <button onclick="alterarQuantidade(${indice}, 1)">
                    +
                </button>

                <p>Subtotal: R$ ${subtotal.toFixed(2)}</p>

            </div>
            <hr>
        `;
    });

    totalElemento.textContent = total.toFixed(2);
}

// ALTERAR QUANTIDADE

function alterarQuantidade(indice, valor) {

    if (!carrinho[indice]) return;

    carrinho[indice].quantidade += valor;

    if (carrinho[indice].quantidade <= 0) {
        carrinho.splice(indice, 1);
    }

    salvarCarrinho();
    atualizarCarrinho();
}

// LIMPAR CARRINHO

function limparCarrinho() {

    carrinho = [];

    salvarCarrinho();
    atualizarCarrinho();
}

// FINALIZAR PEDIDO

function finalizarPedido() {

    if (carrinho.length === 0) {
        alert("Adicione alguma pizza ao seu pedido!");
        return;
    }

    const nome = document.getElementById("nome-cliente").value.trim();
    const endereco = document.getElementById("endereco-cliente").value.trim();
    const pagamento = document.getElementById("pagamento").value;

    if (!nome || !endereco || !pagamento) {
        alert("Preencha todos os campos para finalizar o pedido.");
        return;
    }

    let mensagem = "🍕 *PEDIDO - FORNO NOBRE* 🍕\n\n";

    mensagem += "Cliente: " + nome + "\n";
    mensagem += "Endereço: " + endereco + "\n";
    mensagem += "Pagamento: " + pagamento + "\n\n";

    mensagem += "*ITENS DO PEDIDO:*\n";

    let total = 0;

    carrinho.forEach(produto => {

        const subtotal = produto.preco * produto.quantidade;

        total += subtotal;

        mensagem +=
            produto.quantidade + "x " +
            produto.nome +
            " - Tamanho " + (produto.tamanho || "Não informado") +
            " - R$ " + subtotal.toFixed(2) + "\n";
    });

    mensagem += "\n*TOTAL: R$ " + total.toFixed(2) + "*";

    const link = "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        encodeURIComponent(mensagem);

    window.open(link, "_blank");
}

// CARREGAR CARRINHO AO ABRIR A PÁGINA

atualizarCarrinho();
