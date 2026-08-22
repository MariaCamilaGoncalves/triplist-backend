import { tripModel } from '../models/trip.js'

export const tripService = {
    async listarPorUsuario(userId) {
        return tripModel.listarPorUsuario(userId)
    },

    async buscarPorId(id) {
        const trip = tripModel.buscarPorId(id)
        if (!trip) {
            const err = new Error('Viagem não encontrada')
            err.status = 404
            throw err
        }
        return trip
    },

    async criar({ userId, name, destination, startDate, endDate, status, image }) {
        if (!userId || !name || !destination || !startDate || !endDate) {
            const err = new Error('Campos obrigatórios: userId, name, destination, startDate, endDate')
            err.status = 400
            throw err
        }
        return tripModel.inserir({ userId, name, destination, startDate, endDate, status, image })
    },

    async remover(id) {
        const removido = tripModel.remover(id)
        if (!removido) {
            const err = new Error('Viagem não encontrada')
            err.status = 404
            throw err
        }
    },
}
