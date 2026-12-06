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
// confere se o CPF tem 11 numeros e faz a conta dos dois ultimos digitos
function validarCPF(input) {
    // tira pontos e tracos para ficar so com os numeros
    const cpf = input.value.replace(/\D/g, "");

    // tem que ter 11 numeros e nao pode ser tudo igual tipo 11111111111
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        mostrarErro(input, "Insira um CPF válido com 11 números");
        return false;
    }

    // conta do primeiro digito verificador (o 10o numero)
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;

    if (resto !== Number(cpf[9])) {
        mostrarErro(input, "CPF inválido, confira os números digitados");
        return false;
    }

    // conta do segundo digito verificador (o 11o numero)
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;

    if (resto !== Number(cpf[10])) {
        mostrarErro(input, "CPF inválido, confira os números digitados");
        return false;
    }

    limparErro(input);
    return true;
}

// confere se a data de nascimento existe de verdade e nao esta no futuro
function validarDataNascimento(input) {
    const valor = input.value;

    if (!valor) {
        mostrarErro(input, "Informe uma data de nascimento válida");
        return false;
    }

    // separa ano, mes e dia do formato YYYY-MM-DD
    const partes = valor.split("-");
    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);

    // monta a data e checa se o mes/dia nao mudaram sozinhos (tipo 31/02 virar marco)
    const dataDigitada = new Date(ano, mes - 1, dia);
    const dataExiste =
        dataDigitada.getFullYear() === ano &&
        dataDigitada.getMonth() === mes - 1 &&
        dataDigitada.getDate() === dia;

    if (!dataExiste) {
        mostrarErro(input, "Essa data não existe, confira o dia e o mês");
        return false;
    }

    // compara com a data de hoje zerando as horas
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (dataDigitada > hoje) {
        mostrarErro(input, "A data de nascimento não pode ser no futuro");
        return false;
    }

    limparErro(input);
    return true;
}
// pega o formulario e os 4 campos que precisam ser validados
const form = document.getElementById("formulario");
const campoNascimento = document.getElementById("nascimento");
const campoCpf = document.getElementById("cpf");
const campoEmail = document.getElementById("email");
const campoTelefone = document.getElementById("telefone");

// valida na hora que a pessoa termina de digitar e sai do campo (blur)
campoNascimento.addEventListener("blur", () => validarDataNascimento(campoNascimento));
campoCpf.addEventListener("blur", () => validarCPF(campoCpf));
campoEmail.addEventListener("blur", () => validarEmail(campoEmail));
campoTelefone.addEventListener("blur", () => validarTelefone(campoTelefone));

// valida tudo de uma vez quando clicar no botao "Fazer inscricao"
form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // segura o envio da pagina para conferir os campos primeiro

    const nascimentoOk = validarDataNascimento(campoNascimento);
    const cpfOk = validarCPF(campoCpf);
    const emailOk = validarEmail(campoEmail);
    const telefoneOk = validarTelefone(campoTelefone);

    if (nascimentoOk && cpfOk && emailOk && telefoneOk) {
        alert("Inscrição validada com sucesso!");
    }
});

// limpa as mensagens de erro vermelhas quando clicar em "Cancelar"
form.addEventListener("reset", () => {
    limparErro(campoNascimento);
    limparErro(campoCpf);
    limparErro(campoEmail);
    limparErro(campoTelefone);
});