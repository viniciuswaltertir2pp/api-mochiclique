const jwt = require('../utils/ManipulaJwt')
const repository_login = require('../repository/RepositoryLogin')

async function valida_token(req, res, next) {
    
    let token = req.headers['authorization']

    if(!token){
        return res.status(400).json({
            status: 400,
            message: "Token não informado"
        })
    }

    token = token.split(' ')

    if(token[0] != 'Bearer'){
        return res.status(400).json({
            message: "Formato do token inválido. Utilize Bearer {token}"
        })
    }

    const resultado = jwt.decode_jwt(token[1])

    if(resultado.ok == false){
        return res.status(401).json({
            message: "Token inválido ou expirado"
        }) 
    }

    const validaBanco = await repository_login.validaSession(token[1])

    if(validaBanco == null || validaBanco.ativo != true){
        return res.status(401).json({
            message: "Token revogado, faça login novamente"
        })
    }

    req.id = resultado.id

    next()

}

module.exports = {
    valida_token
}