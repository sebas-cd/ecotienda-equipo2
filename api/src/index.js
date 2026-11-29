import express from 'express';
import cors from 'cors';
import productosRutas from './rutas/productosRutas.js';
import pedidosRutas from './rutas/pedidosRutas.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Ruta raíz para verificación rápida en el navegador
app.get('/', (req, res) => {
    res.json({
        estado: 'Activo',
        tienda: 'VatioCero API',
        endpoints: [
            'GET /api/productos',
            'GET /api/productos?categoria=solar',
            'GET /api/productos/1',
            'GET /api/pedidos'
        ]
    });
});

app.use('/api/productos', productosRutas);
app.use('/api/pedidos', pedidosRutas);

app.listen(PORT, () => {
    console.log(`Servidor backend listo en http://localhost:${PORT}`);
});