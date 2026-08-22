import { dayModel } from '../models/day.js'
import { tripModel } from '../models/trip.js'

export const dayService = {
    async listarPorViagem(tripId) {
        return dayModel.listarPorViagem(tripId)
    },

    async buscarPorId(id) {
        const day = dayModel.buscarPorId(id)
        if (!day) {
            const err = new Error('Dia não encontrado')
            err.status = 404
            throw err
        }
        return day
    },

    async criar({ tripId, date }) {
        if (!date) {
            const err = new Error('Campo "date" é obrigatório')
            err.status = 400
            throw err
        }
        const viagem = tripModel.buscarPorId(tripId)
        if (!viagem) {
            const err = new Error('Viagem não encontrada')
            err.status = 404
            throw err
        }
        return dayModel.inserir({ tripId, date })
    },

    async remover(id) {
        const removido = dayModel.remover(id)
        if (!removido) {
            const err = new Error('Dia não encontrado')
            err.status = 404
            throw err
        }
    },
}
