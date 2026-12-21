const conn = require('../dataBase/conn')

async function login(email, senha) {
    
    const SQL = "SELECT * FROM usuario WHERE email = $1 and senha = $2"

    const { rows } = await conn.query(SQL, [email, senha])

    return rows[0] || null

}

async function cadastraSessao(idUsuario, token, dispositivo) {
    
    const SQL = 'INSERT INTO session(id_usuario, token, dispositivo) VALUES ($1,$2,$3) RETURNING id'

    const resultado = await conn.query(SQL, [idUsuario, token, dispositivo])

    return resultado || null

}

async function validaSession(token) {
    const SQL = "SELECT * FROM session WHERE token = $1"
    
    const { rows } = await conn.query(SQL, [token])

    return rows[0] || null
}

async function me(id) {
    const SQL = "SELECT id, nome, email FROM usuario WHERE id = $1"

    const { rows } = await conn.query(SQL, [id])

    return rows[0]
}

module.exports = {
    login,
    cadastraSessao,
    validaSession,
    me
}