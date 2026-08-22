import { placeService } from '../services/placeService.js'

export const placeController = {
    async listarPorDia(req, res) {
        const places = await placeService.listarPorDia(Number(req.params.dayId))
        res.json(places)
    },

    async criar(req, res) {
        const dayId = Number(req.params.dayId)
        const novo = await placeService.criar({ dayId, ...req.body })
        res.status(201).json(novo)
    },

    async atualizar(req, res) {
        const atualizado = await placeService.atualizar(Number(req.params.id), req.body)
        res.json(atualizado)
    },

    async remover(req, res) {
        await placeService.remover(Number(req.params.id))
        res.status(204).end()
    },
}
