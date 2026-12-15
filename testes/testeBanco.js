const pool = require('../dataBase.js/conn')

async function testarBanco() {
    try {
        const resultado = await pool.query('SELECT NOW() AS agora')
        console.log('Banco de dados conectado com sucesso:', resultado.rows[0].agora)
        return true
    } catch (erro) {
        console.error('Falha ao conectar no banco de dados:', erro.message)
        return false
    }
}

module.exports = testarBanco
