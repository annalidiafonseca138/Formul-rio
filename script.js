// mostra o texto de erro embaixo do campo e deixa a borda vermelha
function mostrarErro(input, mensagem) {
    const spanErro = document.getElementById(`erro-${input.id}`);
    input.classList.add("invalido");
    if (spanErro) {
        spanErro.textContent = mensagem;
    }
}

// tira o erro e volta o campo ao normal quando o usuario corrige
function limparErro(input) {
    const spanErro = document.getElementById(`erro-${input.id}`);
    input.classList.remove("invalido");
    if (spanErro) {
        spanErro.textContent = "";
    }
}

// confere se o email tem @ e um ponto depois (tipo nome@email.com)
function validarEmail(input) {
    const valor = input.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(valor)) {
        mostrarErro(input, "Insira um e-mail válido (ex: nome@email.com)");
        return false;
    }

    limparErro(input);
    return true;
}

// confere se o telefone nao tem letras e se tem 10 ou 11 numeros (DDD + numero)
function validarTelefone(input) {
    const valor = input.value.trim();

    // barra se tiver alguma letra
    if (/[a-zA-Z]/.test(valor)) {
        mostrarErro(input, "O telefone não pode conter letras");
        return false;
    }

    // tira parenteses, espacos e tracos para contar so os numeros
    const apenasNumeros = valor.replace(/\D/g, "");

    if (apenasNumeros.length !== 10 && apenasNumeros.length !== 11) {
        mostrarErro(input, "Insira um telefone válido com DDD (10 ou 11 números)");
        return false;
    }

    limparErro(input);
    return true;
}