import * as pedidosRepo from '../repositorios/pedidosRepo.js';

export function obtenerPedidos() {
    const pedidos = pedidosRepo.listarPedidos();
    return pedidos.map(p => ({
        ...p,
        productos: JSON.parse(p.detalle)
    }));
}

export function registrarPedido({ cliente, productos }) {
    if (!cliente || typeof cliente !== 'string' || cliente.trim().length < 2) {
        const err = new Error('El nombre del cliente es obligatorio.');
        err.status = 400;
        throw err;
    }
    if (!Array.isArray(productos) || productos.length === 0) {
        const err = new Error('El carrito debe contener al menos un producto.');
        err.status = 400;
        throw err;
    }

    const total = productos.reduce((acc, item) => acc + Number(item.precio || 0), 0);
    const fecha = new Date().toISOString();
    const detalle = JSON.stringify(productos);

    const guardado = pedidosRepo.guardarPedido({
        cliente: cliente.trim(),
        fecha,
        total,
        detalle
    });

    return {
        ...guardado,
        productos
    };
}