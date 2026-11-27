const PRODUTOS = {
    'hamburguer':   { nome: 'Hambúrguer da Casa', preco: 25 },
    'pizza':        { nome: 'Pizza Marguerita',   preco: 45 },
    'batata-frita': { nome: 'Batata Frita',       preco: 10 },
    'refrigerante': { nome: 'Refrigerante 350ml', preco: 6 }
};

function lerCarrinho() {
    try {
        return JSON.parse(localStorage.getItem('carrinho')) || {};
    } catch (erro) {
        return {};
    }
}

function salvarCarrinho(carrinho) {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarContador();
    renderizarCarrinho();
}

function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function totalItens() {
    const carrinho = lerCarrinho();
    return Object.values(carrinho).reduce((soma, qtd) => soma + qtd, 0);
}

function totalValor() {
    const carrinho = lerCarrinho();
    return Object.keys(carrinho).reduce((soma, id) => {
        return soma + PRODUTOS[id].preco * carrinho[id];
    }, 0);
}

function adicionarItem(id) {
    const carrinho = lerCarrinho();
    carrinho[id] = (carrinho[id] || 0) + 1;
    salvarCarrinho(carrinho);
}

function alterarQuantidade(id, mudanca) {
    const carrinho = lerCarrinho();
    carrinho[id] = (carrinho[id] || 0) + mudanca;
    if (carrinho[id] <= 0) {
        delete carrinho[id];
    }
    salvarCarrinho(carrinho);
}

function removerItem(id) {
    const carrinho = lerCarrinho();
    delete carrinho[id];
    salvarCarrinho(carrinho);
}

function limparCarrinho() {
    salvarCarrinho({});
}

function atualizarContador() {
    const contador = document.getElementById('contador-carrinho');
    if (contador) {
        contador.textContent = totalItens();
    }
}

function renderizarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    if (!lista) return;

    const carrinho = lerCarrinho();
    const ids = Object.keys(carrinho);

    if (ids.length === 0) {
        lista.innerHTML = '<div class="list-group-item text-muted">Nenhum item no pedido ainda.</div>';
    } else {
        lista.innerHTML = ids.map((id) => {
            const produto = PRODUTOS[id];
            const qtd = carrinho[id];
            return `
                <div class="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div>
                        <strong>${produto.nome}</strong><br>
                        <small class="text-muted">${formatarPreco(produto.preco)} cada</small>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-acao="menos" data-id="${id}">−</button>
                        <span>${qtd}</span>
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-acao="mais" data-id="${id}">+</button>
                        <strong class="ms-2">${formatarPreco(produto.preco * qtd)}</strong>
                        <button type="button" class="btn btn-sm btn-outline-danger" data-acao="remover" data-id="${id}">Remover</button>
                    </div>
                </div>`;
        }).join('');
    }

    // Total
    const total = document.getElementById('total-pedido');
    if (total) {
        total.textContent = formatarPreco(totalValor());
    }

    const campoPedido = document.getElementById('pedido');
    if (campoPedido) {
        campoPedido.value = ids.map((id) => `${carrinho[id]}x ${PRODUTOS[id].nome}`).join('; ');
    }

    // Some o aviso de erro quando já tem item
    const aviso = document.getElementById('aviso-carrinho');
    if (aviso && ids.length > 0) {
        aviso.classList.add('d-none');
    }
}

document.addEventListener('click', (e) => {
    const botaoAdd = e.target.closest('.btn-add');
    if (botaoAdd) {
        adicionarItem(botaoAdd.dataset.id);

        const textoOriginal = botaoAdd.textContent;
        botaoAdd.textContent = 'Adicionado ✓';
        botaoAdd.disabled = true;
        setTimeout(() => {
            botaoAdd.textContent = textoOriginal;
            botaoAdd.disabled = false;
        }, 800);
        return;
    }

    const botaoAcao = e.target.closest('[data-acao]');
    if (botaoAcao) {
        const id = botaoAcao.dataset.id;
        if (botaoAcao.dataset.acao === 'mais') alterarQuantidade(id, 1);
        if (botaoAcao.dataset.acao === 'menos') alterarQuantidade(id, -1);
        if (botaoAcao.dataset.acao === 'remover') removerItem(id);
    }
});

atualizarContador();
renderizarCarrinho();