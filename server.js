require('dotenv').config()
const express = require('express')
const testarBanco = require('./testes/testeBanco')
const app = express()
const PORTA = process.env.PORTA

app.use(express.json())

app.use('/auth', require('./controller/ControllerLogin'))

app.listen(PORTA, async () => {
    console.log("Servidor rodando na porta", PORTA)
    await testarBanco()
})
