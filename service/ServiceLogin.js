const repositoryLogin = require('../repository/RepositoryLogin')
const jwt = require('../utils/ManipulaJwt')

async function login(email, senha, dispositivo) {

    if(!email || !senha){
        return{
            status: 400,
            message: "Campos obrigatórios não informados"
        }
    }

    const usuario = await repositoryLogin.login(email, senha)

    if(usuario == null) {
        return {
            "status": 401,
            "message": "E-mail ou senha inválidos."
        }
    }

    const token = jwt.gera_jwt(usuario.id)

    const session = await repositoryLogin.cadastraSessao(usuario.id, token, dispositivo)

    if(session == null){
        return {
            status: 500,
            message: "Erro ao salvar sessão"
        }
    }

    return {
        status: 200,
        message: "Logado com sucesso",
        token: token
    }
    
}

module.exports = {
    login
}