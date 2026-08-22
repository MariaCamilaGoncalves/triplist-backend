import { userService } from '../services/userService.js'

export const userController = {
    async criar(req, res) {
        const novo = await userService.criar(req.body)
        res.status(201).json(novo)
    },

    async login(req, res) {
        const user = await userService.login(req.body)
        res.json(user)
    },

    async atualizar(req, res) {
        const atualizado = await userService.atualizar(Number(req.params.id), req.body)
        res.json(atualizado)
    },

    async remover(req, res) {
        await userService.remover(Number(req.params.id))
        res.status(204).end()
    },
}