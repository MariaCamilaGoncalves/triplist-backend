import { tripService } from '../services/tripService.js'

export const tripController = {
    async listarPorUsuario(req, res) {
        const trips = await tripService.listarPorUsuario(Number(req.query.userId))
        res.json(trips)
    },

    async buscarPorId(req, res) {
        const trip = await tripService.buscarPorId(Number(req.params.id))
        res.json(trip)
    },

    async criar(req, res) {
        const nova = await tripService.criar(req.body)
        res.status(201).json(nova)
    },

    async remover(req, res) {
        await tripService.remover(Number(req.params.id))
        res.status(204).end()
    },
}
