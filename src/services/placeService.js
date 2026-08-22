import { placeModel } from '../models/place.js'
import { dayModel } from '../models/day.js'

export const placeService = {
    async listarPorDia(dayId) {
        return placeModel.listarPorDia(dayId)
    },

    async criar({ dayId, name, address, time, notes }) {
        if (!name) {
            const err = new Error('Campo "name" é obrigatório')
            err.status = 400
            throw err
        }
        const dia = dayModel.buscarPorId(dayId)
        if (!dia) {
            const err = new Error('Dia não encontrado')
            err.status = 404
            throw err
        }
        return placeModel.inserir({ dayId, name, address, time, notes })
    },

    async atualizar(id, dados) {
        const atualizado = placeModel.atualizar(id, dados)
        if (!atualizado) {
            const err = new Error('Lugar não encontrado')
            err.status = 404
            throw err
        }
        return atualizado
    },

    async remover(id) {
        const removido = placeModel.remover(id)
        if (!removido) {
            const err = new Error('Lugar não encontrado')
            err.status = 404
            throw err
        }
    },
}
