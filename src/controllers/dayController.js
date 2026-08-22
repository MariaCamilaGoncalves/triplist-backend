import { dayService } from '../services/dayService.js'

export const dayController = {
    async listarPorViagem(req, res) {
        const days = await dayService.listarPorViagem(Number(req.params.tripId))
        res.json(days)
    },

    async buscarPorId(req, res) {
        const day = await dayService.buscarPorId(Number(req.params.id))
        res.json(day)
    },

    async criar(req, res) {
        const tripId = Number(req.params.tripId)
        const novo = await dayService.criar({ tripId, ...req.body })
        res.status(201).json(novo)
    },

    async remover(req, res) {
        await dayService.remover(Number(req.params.id))
        res.status(204).end()
    },
}
