import { db } from '../database/db.js'

export const dayModel = {
    listarPorViagem(tripId) {
        return db.prepare('SELECT * FROM days WHERE trip_id = ? ORDER BY date ASC').all(tripId)
    },

    buscarPorId(id) {
        return db.prepare('SELECT * FROM days WHERE id = ?').get(id) || null
    },

    inserir({ tripId, date }) {
        const r = db.prepare('INSERT INTO days (trip_id, date) VALUES (?, ?)').run(tripId, date)
        return this.buscarPorId(r.lastInsertRowid)
    },

    remover(id) {
        return db.prepare('DELETE FROM days WHERE id = ?').run(id).changes > 0
    },
}
