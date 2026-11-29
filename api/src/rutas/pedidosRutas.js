import { Router } from 'express';
import * as pedidosServicio from '../servicios/pedidosServicio.js';

const router = Router();

router.get('/', (req, res) => {
    const pedidos = pedidosServicio.obtenerPedidos();
    res.status(200).json(pedidos);
});

router.post('/', (req, res) => {
    try {
        const pedido = pedidosServicio.registrarPedido(req.body);
        res.status(201).json(pedido);
    } catch (error) {
        res.status(error.status || 400).json({ error: error.message });
    }
});

export default router;