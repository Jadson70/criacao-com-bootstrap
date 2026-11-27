const form = document.getElementById('form-pedido');
const nome = document.getElementById('nome');
const alergico = document.getElementById('alergico');
const alergiaQuais = document.getElementById('alergia_quais');
const avisoCarrinho = document.getElementById('aviso-carrinho');

function marcar(campo, valido) {
    campo.classList.toggle('is-valid', valido);
    campo.classList.toggle('is-invalid', !valido);
}

function limpar(campo) {
    campo.classList.remove('is-valid', 'is-invalid');
}

function validarCampo(campo) {
    if (!campo.required && campo.value === '') {
        limpar(campo);
        return true;
    }

    let valido = campo.checkValidity();

    if (campo === nome) {
        valido = valido && nome.value.trim().length >= 3;
    }

    marcar(campo, valido);
    return valido;
}

alergico.addEventListener('change', () => {
    const temAlergia = alergico.value === 'sim';
    alergiaQuais.disabled = !temAlergia;
    alergiaQuais.required = temAlergia;

    if (!temAlergia) {
        alergiaQuais.value = '';
        limpar(alergiaQuais);
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const campos = form.querySelectorAll('input:not([type="hidden"]), select, textarea');
    let tudoOk = true;

    campos.forEach((campo) => {
        if (!validarCampo(campo)) {
            tudoOk = false;
        }
    });

    const carrinhoOk = totalItens() > 0;
    avisoCarrinho.classList.toggle('d-none', carrinhoOk);
    if (!carrinhoOk) {
        tudoOk = false;
    }

    if (tudoOk) {
        const resumo = document.getElementById('pedido').value;
        const total = formatarPreco(totalValor());

        alert('Pedido enviado com sucesso!\n\n' + resumo + '\nTotal: ' + total);

        limparCarrinho();
        form.reset();
        campos.forEach(limpar);
        alergiaQuais.disabled = true;
        alergiaQuais.required = false;
    } else {
        const alvo = form.querySelector('.is-invalid') || avisoCarrinho;
        alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});