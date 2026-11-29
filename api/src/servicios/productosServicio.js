import * as repo from '../repositorios/productosRepo.js';

const TARIFA_ENERGIA_KWH = 950;
const CATEGORIAS_VALIDAS = ['iluminacion', 'electrodomesticos', 'solar'];

function enriquecerConAhorro(producto) {
    if (!producto) return null;
    const deltaWatts = producto.potenciaViejo - producto.potenciaNuevo;
    const ahorroKwhMes = Number(((deltaWatts * producto.horasDia * 30) / 1000).toFixed(2));
    const ahorroPesosMes = Math.round(ahorroKwhMes * TARIFA_ENERGIA_KWH);

    return {
        ...producto,
        ahorroKwhMes,
        ahorroPesosMes
    };
}

function validarProducto(datos) {
    if (!datos.nombre || typeof datos.nombre !== 'string' || datos.nombre.trim().length < 3) {
        return 'El nombre del producto es obligatorio (mínimo 3 caracteres).';
    }
    if (!CATEGORIAS_VALIDAS.includes(datos.categoria)) {
        return `Categoría inválida. Permitidas: ${CATEGORIAS_VALIDAS.join(', ')}.`;
    }
    if (typeof datos.precio !== 'number' || datos.precio <= 0) {
        return 'El precio debe ser un número mayor a 0.';
    }
    if (typeof datos.potenciaViejo !== 'number' || datos.potenciaViejo < 0) {
        return 'La potencia del equipo anterior debe ser un número válido.';
    }
    if (typeof datos.potenciaNuevo !== 'number' || datos.potenciaNuevo < 0) {
        return 'La potencia del equipo nuevo debe ser un número válido.';
    }
    if (typeof datos.horasDia !== 'number' || datos.horasDia <= 0 || datos.horasDia > 24) {
        return 'Las horas de uso al día deben estar entre 0.1 y 24.';
    }
    return null;
}

export function listarProductos(categoria) {
    const lista = repo.obtenerTodos(categoria);
    return lista.map(enriquecerConAhorro);
}

export function buscarProducto(id) {
    const prod = repo.obtenerPorId(id);
    return enriquecerConAhorro(prod);
}

export function crearProducto(datos) {
    const error = validarProducto(datos);
    if (error) {
        const err = new Error(error);
        err.status = 400;
        throw err;
    }
    const creado = repo.crear(datos);
    return enriquecerConAhorro(creado);
}

export function actualizarProducto(id, datos) {
    const error = validarProducto(datos);
    if (error) {
        const err = new Error(error);
        err.status = 400;
        throw err;
    }
    const actualizado = repo.actualizar(id, datos);
    if (!actualizado) {
        const err = new Error('Producto no encontrado.');
        err.status = 404;
        throw err;
    }
    return enriquecerConAhorro(actualizado);
}

export function eliminarProducto(id) {
    const eliminado = repo.eliminar(id);
    if (!eliminado) {
        const err = new Error('Producto no encontrado para eliminar.');
        err.status = 404;
        throw err;
    }
    return true;
}