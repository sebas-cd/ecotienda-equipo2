import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const dirDatos = path.resolve('datos');
if (!fs.existsSync(dirDatos)) {
    fs.mkdirSync(dirDatos, { recursive: true });
}

const rutaDb = path.join(dirDatos, 'tienda.db');
const db = new DatabaseSync(rutaDb);

db.exec(`
    DROP TABLE IF EXISTS pedidos;
    DROP TABLE IF EXISTS productos;

    CREATE TABLE productos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        categoria TEXT NOT NULL,
        precio INTEGER NOT NULL,
        potenciaViejo INTEGER NOT NULL,
        potenciaNuevo INTEGER NOT NULL,
        horasDia REAL NOT NULL
    );

    CREATE TABLE pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente TEXT NOT NULL,
        fecha TEXT NOT NULL,
        total INTEGER NOT NULL,
        detalle TEXT NOT NULL
    );
`);

const productosIniciales = [
    ["Bombillo LED 9W Luz Cálida", "iluminacion", 12000, 60, 9, 6],
    ["Panel LED Empotrable 18W", "iluminacion", 28000, 75, 18, 8],
    ["Reflector Solar LED 100W Exterior", "solar", 145000, 150, 0, 10],
    ["Kit Generador Solar Portátil 300W", "solar", 650000, 300, 0, 5],
    ["Nevera No Frost Inverter 390L", "electrodomesticos", 2150000, 380, 140, 12],
    ["Aire Acondicionado Inverter 12000 BTU", "electrodomesticos", 1750000, 1600, 850, 7],
    ["Lavadora Carga Frontal Inverter 18kg", "electrodomesticos", 1980000, 800, 350, 2],
    ["Tubo LED T8 18W para Oficinas", "iluminacion", 16500, 40, 18, 10],
    ["Inversor Solar Onda Pura 1.5kW", "solar", 1120000, 500, 50, 6]
];

const insertar = db.prepare(`
    INSERT INTO productos (nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia)
    VALUES (?, ?, ?, ?, ?, ?)
`);

for (const prod of productosIniciales) {
    insertar.run(...prod);
}

console.log('Base de datos SQLite creada en api/datos/tienda.db con 9 productos iniciales.');