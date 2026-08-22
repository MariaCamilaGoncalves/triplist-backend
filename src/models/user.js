import { db } from '../database/db.js'

export const userModel = {
    buscarPorId(id) {
        return db.prepare('SELECT * FROM users WHERE id = ?').get(id) || null
    },

    buscarPorEmail(email) {
        return db.prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)').get(email) || null
    },

    existeEmail(email) {
        return db.prepare('SELECT 1 FROM users WHERE LOWER(email) = LOWER(?)').get(email) !== undefined
    },

    inserir({ name, email, password }) {
        const r = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, password)
        return this.buscarPorId(r.lastInsertRowid)
    },

    atualizar(id, { name, email, avatar, password }) {
        const atual = this.buscarPorId(id)
        if (!atual) return null
        db.prepare(`
            UPDATE users SET name = ?, email = ?, avatar = ?, password = ?, updated_at = datetime('now')
            WHERE id = ?
        `).run(
            name ?? atual.name,
            email ?? atual.email,
            avatar !== undefined ? avatar : atual.avatar,
            password ?? atual.password,
            id
        )
        return this.buscarPorId(id)
    },

    remover(id) {
        return db.prepare('DELETE FROM users WHERE id = ?').run(id).changes > 0
    },
}