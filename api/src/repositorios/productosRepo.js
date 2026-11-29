import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';

const db = new DatabaseSync(path.resolve('datos/tienda.db'));

export function obtenerTodos(categoria) {
    if (categoria && categoria !== 'todas') {
        const stmt = db.prepare('SELECT * FROM productos WHERE categoria = ?');
        return stmt.all(categoria);
    }
    const stmt = db.prepare('SELECT * FROM productos');
    return stmt.all();
}

export function obtenerPorId(id) {
    const stmt = db.prepare('SELECT * FROM productos WHERE id = ?');
    return stmt.get(id);
}

export function crear({ nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia }) {
    const stmt = db.prepare(`
        INSERT INTO productos (nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia)
        VALUES (?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia);
    return obtenerPorId(info.lastInsertRowid);
}

export function actualizar(id, { nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia }) {
    const stmt = db.prepare(`
        UPDATE productos
        SET nombre = ?, categoria = ?, precio = ?, potenciaViejo = ?, potenciaNuevo = ?, horasDia = ?
        WHERE id = ?
    `);
    const info = stmt.run(nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia, id);
    if (info.changes === 0) return null;
    return obtenerPorId(id);
}

export function eliminar(id) {
    const stmt = db.prepare('DELETE FROM productos WHERE id = ?');
    const info = stmt.run(id);
    return info.changes > 0;
}