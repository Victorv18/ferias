// Botão para trocar o tema do site
var botaoTema = document.getElementById("theme-button");

// Verifica se o tema escolhido foi salvo
var temaSalvo = localStorage.getItem("tema");

if (temaSalvo == "escuro") {
    document.body.classList.add("escuro");
    botaoTema.textContent = "Tema claro";
} else {
    botaoTema.textContent = "Tema escuro";
}

botaoTema.addEventListener("click", function() {
    if (document.body.classList.contains("escuro")) {
        document.body.classList.remove("escuro");
        localStorage.setItem("tema", "claro");
        botaoTema.textContent = "Tema escuro";
    } else {
        document.body.classList.add("escuro");
        localStorage.setItem("tema", "escuro");
        botaoTema.textContent = "Tema claro";
    }
});

// Formulário de inscrição da viagem
var formularioViagem = document.getElementById("trip-form");

if (formularioViagem) {
    formularioViagem.addEventListener("submit", function(event) {
        event.preventDefault();

        var nome = document.getElementById("name").value;
        var destino = document.getElementById("destination").value;
        var mensagem = document.getElementById("trip-message");

        mensagem.textContent = "Obrigado, " + nome + "! Sua inscrição para " + destino + " foi enviada.";
        formularioViagem.reset();
    });
}

// Criação de uma conta de demonstração
var formularioCadastro = document.getElementById("signup-form");

if (formularioCadastro) {
    formularioCadastro.addEventListener("submit", function(event) {
        event.preventDefault();

        var nome = document.getElementById("nome-cadastro").value;
        var email = document.getElementById("email-cadastro").value;
        var senha = document.getElementById("senha-cadastro").value;

        var conta = {
            nome: nome,
            email: email,
            senha: senha
        };

        localStorage.setItem("conta", JSON.stringify(conta));
        document.getElementById("signup-message").textContent = "Conta criada! Agora você pode entrar.";
        formularioCadastro.reset();
    });
}

// Login da conta demonstrativa
var formularioLogin = document.getElementById("login-form");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        var email = document.getElementById("email-login").value;
        var senha = document.getElementById("senha-login").value;
        var contaSalva = localStorage.getItem("conta");
        var mensagem = document.getElementById("login-message");

        if (contaSalva) {
            var conta = JSON.parse(contaSalva);

            if (email == conta.email && senha == conta.senha) {
                mensagem.textContent = "Bem-vindo, " + conta.nome + "! Você entrou.";
            } else {
                mensagem.textContent = "E-mail ou senha incorretos.";
            }
        } else {
            mensagem.textContent = "Você ainda não criou uma conta.";
        }
    });
}
