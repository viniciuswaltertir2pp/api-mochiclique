const JWT = require('jsonwebtoken')

function gera_jwt(id){
    
    if(!id) return
    
    const token = JWT.sign(
        {
            id: id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '30d'
        }
    )

    return token
}


function decode_jwt(token){

    try{

        const decode = JWT.verify(token, process.env.JWT_SECRET)

        return decode

    } catch (e) {
        return {
            ok: false,
            message: "Token invalido ou expirado"
        }
    }

}


module.exports = {
    gera_jwt,
    decode_jwt
}