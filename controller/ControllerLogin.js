const {Router} = require('express')
const router = Router()
const loginService = require('../service/ServiceLogin')
const valida_token = require('../middleware/Auth')
const repository_login = require('../repository/RepositoryLogin')

router.post('/login', async (req, res) => {
    const {email, senha} = req.body
    const dispositivo = req.headers['user-agent']

    const resultado = await  loginService.login(email, senha, dispositivo)

    return res.status(resultado.status).json(resultado)
})

router.get('/me', valida_token.valida_token, async (req, res) => {

    const id = req.id

    const usuario = await repository_login.me(id)

    return res.status(200).json(usuario)
})

module.exports = router