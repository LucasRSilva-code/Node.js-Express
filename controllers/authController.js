// Importa o módulo PATH que ajuda a montar os caminhos de arquivos HTML
const path = require("path")

// Array que irá armazenar os usuários cadastrados
const usuarios = [];

// Função responsável por exibir a página de cadastro
function exibirCadastrado(req, res) {
    const erro = req.query.erro;

    res.send(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link rel="stylesheet" href="style.css">
            <title>Cadastro</title>
        </head>
        <body>
            <main class="container">
                <section class="card">
                    <h1>Cadastro</h1>
                    <p>Crie uma conta para acessar o sistema</p>

                    ${erro ? `
                        <div class="mensagem-erro">
                            Este e-mail já está cadastrado.
                        </div>    
                    ` : ""}

                    <form action="/cadastro" method="POST" autocomplete="off">
                        <label for="nome">Nome</label>
                        <input type="text" name="nome" id="nome" placeholder="Digite seu nome" required>

                        <label for="email">E-mail</label>
                        <input type="email" name="email" id="email" placeholder="Digite seu e-mail" required>

                        <label for="senha">Senha</label>
                        <input type="password" name="senha" id="senha" placeholder="Digite sua senha" required>

                        <button type="submit">Cadastrar</button>
                    </form>
                    <p class="texto-link">Já tem cadastro? <a href="/login">Fazer Login</a></p>
                </section>
            </main>
        </body>
        </html>
    `)
};

// Função responsável por cadastrar um novo usuário
function cadastrarUsuario(req, res) {
    // Coleta das informações enviadas pelo formulário
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    // Verifica se algum campo veio vazio
    if (!nome || !email || !senha) {
        return res.send (`
            <h1>Erro no cadastro</h1>
            <p>Preencha todos os campos</p>
            <a href="/cadastro">Voltar para a tela de cadastro</a>  
        `)
    }

    // CORRIGIDO: alterado de "=" para "===" para fazer a comparação correta
    const UsuarioExistente = usuarios.find((usuario) => usuario.email === email)

    // Se o usuário já foi cadastrado, ele retornará uma nova url constando a chave "erro"
    if(UsuarioExistente) {
        return res.redirect("/cadastro?erro=email")
    }

    // Cria um novo objeto representando o novo usuário cadastrado
    const novoUsuario = {
        id: Date.now(),
        nome: nome,
        email: email,
        senha: senha
    }

    // Envia o novo usuário para nosso array de usuários
    usuarios.push(novoUsuario)

    // Confirmação via terminal de quais usuários estão cadastrados no meu sistema
    console.log("Usuários Cadastrados: ", usuarios)

    // após cadastrar, redireciona o usuário para a tela de login com a confirmação de cadastro
    res.redirect("/login?cadastro=sucesso")
};

// Função responsável por exibir a página de Login
function exibirLogin(req, res) {
    const erro = req.query.erro
    const cadastro = req.query.cadastro

    res.send(`
        <!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>Login</title>
</head>
<body>
    <main class="container">
        <section class="card">
            <h1>Login</h1>
            <p>Entre com os dados cadastrados</p>

            ${cadastro ? `
                <div class="mensagem-sucesso">
                Cadastro realizado com sucesso! faça login para continuar.
                </div>
                ` : ""}

            ${erro ? `
                <div class="mensagem-erro">
                E-mail ou senha incorretos
                </div>
            ` : ""}
            <form action="login" method="post" autocomplete="off">
            <label for="email">E-mail</label>
            <input type="email" name="email" id="email" placeholder="Digite seu e-mail" required>
            <label for="senha">Senha</label>
            <input type="password" name="senha" id="senha" placeholder="Digite sua senha" required>

            <button type="submit">Entrar</button>
            </form>
            <p class="texto-link">Ainda não tem conta?
                <a href="/cadastro">Cadastre-se</a>
            </p>
        </section>
    </main>
</body>
</html>
        `)
}

// função responsável por realizar a validação do login
function realizarLogin(req, res) {
    // CORRIGIDO: alterado de req.query para req.body para receber os dados do formulário POST
    const email = req.body.email
    const senha = req.body.senha

    // procura no array um usuário com o mesmo email e senha informados pelos formulários do LOGIN
    const usuarioEncontrado = usuarios.find((usuario) => {
        return usuario.email === email && usuario.senha === senha
    })

    // se não encontrar o usuário. Exibe a mensagem de erro
    if (!usuarioEncontrado) {
        return res.redirect("/login?erro=senha")
    }

    // Se o usuário for encontrado, redireciona para uma página de sucesso
    res.redirect(`/sucesso?nome=${usuarioEncontrado.nome}`)
}

//  Função responsável por exibir a página de sucesso
function exibirSucesso(req, res) {

    // captura o nome vindo da url
    const nome = req.query.nome

    // envia como resposta um html simples
    res.send(`
        <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="style.css">
        <title>Login realizado</title>
    </head>
    <body>
        <main class="container">
            <section class="card">
                <h1>Login realizado com sucesso</h1>
                <p>Bem-vindo(a), ${nome}.</p>
                <a class="link-button" href="/login">Voltar para o Login</a>
            </section>
        </main>
    </body>
    </html>
    `)
}

// Me permite acessar as funções de fora do arquivo
module.exports = {
    exibirCadastrado,
    cadastrarUsuario,
    exibirLogin,
    realizarLogin,
    exibirSucesso
}