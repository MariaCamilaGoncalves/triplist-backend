import { db } from '../database/db.js'

export const placeModel = {
    listarPorDia(dayId) {
        return db.prepare('SELECT * FROM places WHERE day_id = ? ORDER BY time ASC').all(dayId)
    },

    buscarPorId(id) {
        return db.prepare('SELECT * FROM places WHERE id = ?').get(id) || null
    },

    inserir({ dayId, name, address, time, notes }) {
        const r = db.prepare(`
            INSERT INTO places (day_id, name, address, time, notes)
            VALUES (?, ?, ?, ?, ?)
        `).run(dayId, name, address ?? null, time ?? null, notes ?? null)
        return this.buscarPorId(r.lastInsertRowid)
    },

    atualizar(id, { name, address, time, notes }) {
        const atual = this.buscarPorId(id)
        if (!atual) return null
        db.prepare(`
            UPDATE places SET name = ?, address = ?, time = ?, notes = ? WHERE id = ?
        `).run(
            name ?? atual.name,
            address ?? atual.address,
            time ?? atual.time,
            notes ?? atual.notes,
            id
        )
        return this.buscarPorId(id)
    },

    remover(id) {
        return db.prepare('DELETE FROM places WHERE id = ?').run(id).changes > 0
    },
}
