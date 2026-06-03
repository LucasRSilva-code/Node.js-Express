// importando a biblioteca do express
const express = require("express")

// importando o módulo path que ajuda a trabalhar com caminhos de arquivos e pastas html
const path = require("path")

// importando todas as funções do controller (autenticação)
const {
    exibirCadastrado,
    cadastrarUsuario,
    exibirLogin,
    realizarLogin,
    exibirSucesso
} = require("./controllers/authController")


// cria a aplicação express
const app = express()

const PORT = 3000 //definição da porta


//  middleware nativo do express para permitir que o express leia os dados enviados por formulario html
app.use(express.urlencoded({ extended: true}))


// midddleware nativo do express que serve para alcançar e exibir os arquivos da pasta public. Assim o express acessa nosso css e as pagínas html.
app.use(express.static(path.join(__dirname, "public")))

// rota inicial do projeto
// quando acessamos hhtp://localhost:3000, o usuários já será redirecionado para a tela de login
app.get("/", (req, res) => {
    res.redirect("/login")
})

// endPoint (método GET + ROTA "/cadastro")para exibir a tela de cadastro
app.get("/cadastro", exibirCadastrado)

// endPoint (métodoPORT + rota "/cadastro") para receber os dados do formulario de cadastro
app.post("/cadastro", cadastrarUsuario)

// EndPoint (método GET + rota "/login") para exibir a tela de login
app.get("/login", exibirLogin)

// EndPoint (método POST + rota "/login") para receber os dados do formulario de login
app.post("/login", realizarLogin)

// EndPoint (método GET + rota "/sucesso") para exibir a tela de sucesso após realizar o login corretamente
app.get("/sucesso", exibirSucesso)


// inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})