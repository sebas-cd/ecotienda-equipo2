import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';

const db = new DatabaseSync(path.resolve('datos/tienda.db'));

export function listarPedidos() {
    const stmt = db.prepare('SELECT * FROM pedidos ORDER BY id DESC');
    return stmt.all();
}

export function guardarPedido({ cliente, fecha, total, detalle }) {
    const stmt = db.prepare(`
        INSERT INTO pedidos (cliente, fecha, total, detalle)
        VALUES (?, ?, ?, ?)
    `);
    const info = stmt.run(cliente, fecha, total, detalle);
    const getStmt = db.prepare('SELECT * FROM pedidos WHERE id = ?');
    return getStmt.get(info.lastInsertRowid);
}