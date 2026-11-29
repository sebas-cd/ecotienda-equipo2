## Backend (`api/`) — Servidor Node.js, Express y SQLite

El backend está implementado como una API REST monolítica organizada en tres capas (`rutas`, `servicios` y `repositorios`) y utiliza el módulo nativo `node:sqlite` de Node.js para la persistencia de datos.

### Requisitos previos
- **Node.js:** v22.5.0 o superior (probado en v25.9.0, necesario para soportar el módulo nativo `node:sqlite`).
- **npm:** v10 o superior.

### Instalación y ejecución paso a paso

1. **Ubicarse en la carpeta del backend:**
   ```bash
   cd api
   ```

2. **Instalar las dependencias (`express` y `cors`):**
   ```bash
   npm install
   ```

3. **Crear la base de datos SQLite y cargar los datos iniciales:**
   Ejecuta el script que crea el archivo `api/datos/tienda.db`, genera las tablas `productos` y `pedidos`, e inserta los 9 productos iniciales de 3 categorías:
   ```bash
   npm run crear-bd
   ```
   *(Nota: El archivo `tienda.db` está excluido en `.gitignore` y debe generarse localmente con este comando antes de iniciar el servidor).*

4. **Iniciar el servidor de la API:**
   ```bash
   npm start
   ```
   El servidor quedará escuchando en `http://localhost:3001`.

### Arquitectura y Endpoints disponibles

- **Capa de Rutas (`api/src/rutas/`):** Manejo de peticiones HTTP y códigos de estado (`200`, `201`, `400`, `404`).
- **Capa de Servicios (`api/src/servicios/`):** Validaciones de entrada y reglas de negocio (cálculo de ahorro mensual en kWh y COP con tarifa base de 950 COP/kWh).
- **Capa de Repositorios (`api/src/repositorios/`):** Única capa con consultas SQL directas hacia `tienda.db`.

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/productos` | Lista todos los productos. Acepta el filtro opcional `?categoria=` (`iluminacion`, `electrodomesticos`, `solar`). |
| `GET` | `/api/productos/:id` | Obtiene el detalle de un producto por su ID o retorna `404` si no existe. |
| `POST` | `/api/productos` | Registra un nuevo producto validando los campos (`201` si es válido, `400` si hay errores). |
| `PUT` | `/api/productos/:id` | Actualiza los datos de un producto existente. |
| `DELETE` | `/api/productos/:id` | Elimina un producto de la base de datos. |
| `GET` | `/api/pedidos` | Lista todos los pedidos registrados ordenados del más reciente al más antiguo. |
| `POST` | `/api/pedidos` | Guarda un nuevo pedido con el cliente, fecha, total y detalle del carrito. |

### Pruebas de la API y Auditoría de Seguridad

- **Pruebas de endpoints:** Se incluye el archivo `api/pruebas.http` con casos de prueba para todos los endpoints CRUD y manejo de errores (`400` y `404`), ejecutable desde VS Code con la extensión **REST Client**.
<<<<<<< HEAD
- **Auditoría de dependencias (`npm audit`):** Se ejecutó `npm audit` dentro de `api/` utilizando versiones exactas (`express@4.21.2` y `cors@2.8.5`), verificando **0 vulnerabilidades** críticas, altas o moderadas.
=======
- **Auditoría de dependencias (`npm audit`):** Se ejecutó `npm audit` dentro de `api/` utilizando versiones exactas (`express@4.21.2` y `cors@2.8.5`), verificando **0 vulnerabilidades** críticas, altas o moderadas.
>>>>>>> e6f7a988732b2261c38fe826ccc68d3decc63468
