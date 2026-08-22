import { userModel } from '../models/user.js'

function semSenha(user) {
    if (!user) return user
    const { password, ...resto } = user
    return resto
}

export const userService = {
    async criar({ name, email, password }) {
        if (!name || !email || !password) {
            const err = new Error('Campos "name", "email" e "password" são obrigatórios')
            err.status = 400
            throw err
        }
        const existe = userModel.existeEmail(email)
        if (existe) {
            const err = new Error('Já existe um usuário com este e-mail')
            err.status = 409
            throw err
        }
        const novo = userModel.inserir({ name, email, password })
        return semSenha(novo)
    },

    async login({ email, password }) {
        if (!email || !password) {
            const err = new Error('Informe e-mail e senha')
            err.status = 400
            throw err
        }
        const user = userModel.buscarPorEmail(email)
        if (!user || user.password !== password) {
            const err = new Error('E-mail ou senha inválidos')
            err.status = 401
            throw err
        }
        return semSenha(user)
    },

    async atualizar(id, { name, email, avatar, senhaAtual, novaSenha }) {
        const usuario = userModel.buscarPorId(id)
        if (!usuario) {
            const err = new Error('Usuário não encontrado')
            err.status = 404
            throw err
        }

        if (email && email !== usuario.email) {
            const existe = userModel.existeEmail(email)
            if (existe) {
                const err = new Error('Já existe um usuário com este e-mail')
                err.status = 409
                throw err
            }
        }

        let password
        if (novaSenha) {
            if (!senhaAtual || senhaAtual !== usuario.password) {
                const err = new Error('Senha atual incorreta')
                err.status = 401
                throw err
            }
            password = novaSenha
        }

        const atualizado = userModel.atualizar(id, { name, email, avatar, password })
        return semSenha(atualizado)
    },

    async remover(id) {
        const removido = userModel.remover(id)
        if (!removido) {
            const err = new Error('Usuário não encontrado')
            err.status = 404
            throw err
        }
    },
}