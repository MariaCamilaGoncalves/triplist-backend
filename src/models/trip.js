import { db } from '../database/db.js'

export const tripModel = {
    listarPorUsuario(userId) {
        return db.prepare('SELECT * FROM trips WHERE user_id = ? ORDER BY start_date ASC').all(userId)
    },

    buscarPorId(id) {
        return db.prepare('SELECT * FROM trips WHERE id = ?').get(id) || null
    },

    inserir({ userId, name, destination, startDate, endDate, status, image }) {
        const r = db.prepare(`
            INSERT INTO trips (user_id, name, destination, start_date, end_date, status, image)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `).run(userId, name, destination, startDate, endDate, status ?? 'Planejamento', image ?? null)
        return this.buscarPorId(r.lastInsertRowid)
    },

    remover(id) {
        return db.prepare('DELETE FROM trips WHERE id = ?').run(id).changes > 0
    },
}
