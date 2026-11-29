import { Router } from 'express';
import * as servicio from '../servicios/productosServicio.js';

const router = Router();

router.get('/', (req, res) => {
    const { categoria } = req.query;
    const productos = servicio.listarProductos(categoria);
    res.status(200).json(productos);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = servicio.buscarProducto(id);
    if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(producto);
});

router.post('/', (req, res) => {
    try {
        const nuevo = servicio.crearProducto(req.body);
        res.status(201).json(nuevo);
    } catch (error) {
        res.status(error.status || 400).json({ error: error.message });
    }
});

router.put('/:id', (req, res) => {
    try {
        const id = Number(req.params.id);
        const actualizado = servicio.actualizarProducto(id, req.body);
        res.status(200).json(actualizado);
    } catch (error) {
        res.status(error.status || 400).json({ error: error.message });
    }
});

router.delete('/:id', (req, res) => {
    try {
        const id = Number(req.params.id);
        servicio.eliminarProducto(id);
        res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(error.status || 404).json({ error: error.message });
    }
});

export default router;