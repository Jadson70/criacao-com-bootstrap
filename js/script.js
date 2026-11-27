const cpf = document.getElementById('cpf');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
function marcar(campo, valido) {

campo.classList.toggle('is-valid', valido);

campo.classList.toggle('is-invalid', !valido);

}

form.addEventListener('submit', (e) => {

e.preventDefault();

marcar(nome, nome.value.trim().length >= 3);

marcar(email, email.value.includes('@'));

});