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

- **Auditoría de dependencias (`npm audit`):** Se ejecutó `npm audit` dentro de `api/` utilizando versiones exactas (`express@4.21.2` y `cors@2.8.5`), verificando **0 vulnerabilidades** críticas, altas o moderadas.

## Frontend (`front/`) — React y Next.js

Frontend construido con **React 19** y **Next.js 16.4.6**, con exportación estática (`output: "export"`): se publica como archivos HTML, CSS y JavaScript, sin servidor de Next.js. Obtiene y envía los datos a la API con `fetch`.

### Requisitos previos
- **Node.js:** v22 o superior.
- **La API encendida** en `http://localhost:3001` (ver la sección del backend).

### Instalación y ejecución paso a paso

1. **Ubicarse en la carpeta del frontend** (en **otra terminal**, con la API encendida):
   ```bash
   cd front
   ```

2. **Instalar las dependencias (`next`, `react` y `react-dom`):**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```
   El frontend quedará disponible en `http://localhost:3000`.

4. **Generar la versión estática (opcional):**
   ```bash
   npm run build   # genera la carpeta front/out/
   npm start       # sirve front/out/ en http://localhost:3000
   ```

Si la API está en otra dirección, crear el archivo `front/.env.local` con:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Páginas

| Ruta | Qué hace |
| :--- | :--- |
| `/` | Inicio de la tienda. |
| `/catalogo` | Productos cargados desde la API, filtros por categoría, buscador, carrito y botón **Confirmar pedido** (`POST /api/pedidos`). |
| `/admin` | Formulario para crear productos (`POST`), tabla para borrarlos (`DELETE`) y lista de pedidos. |
| `/nosotros` | Integrantes del equipo. |

Si la API no responde, las páginas muestran un mensaje de error claro.

### Estructura

```
front/
├── app/
│   ├── layout.jsx          # <html>, Bootstrap, fuente y pie de página comunes
│   ├── globals.css         # estilos de la tienda (Evidencia 2) + estilos nuevos
│   ├── page.jsx            # /
│   ├── catalogo/page.jsx   # /catalogo  (useState, useEffect, fetch, POST pedido)
│   ├── admin/page.jsx      # /admin     (POST y DELETE de productos)
│   └── nosotros/page.jsx   # /nosotros
├── components/
│   ├── Encabezado.jsx      # título, subtítulo y menú (props)
│   ├── TarjetaProducto.jsx # un producto (props: producto, onAgregar)
│   ├── Filtros.jsx         # categorías y buscador (props)
│   ├── Carrito.jsx         # carrito, totales y confirmar pedido (props)
│   └── Pie.jsx             # pie de página
├── lib/
│   ├── api.js              # todas las llamadas a la API (export / import)
│   └── formatos.js         # formato de pesos, categorías y CO2
├── public/img/             # imágenes del equipo
├── next.config.mjs         # output: "export"
└── package.json            # next 16.4.6 fijado sin ^
```

### Seguridad de las dependencias

En octubre de 2026 se publicaron vulnerabilidades críticas en Next.js, corregidas desde la versión 16.4.1.

- El proyecto se creó con `next@16.4.3`, la versión de la clase. Al ejecutar `npm audit` en `front/` apareció **1 vulnerabilidad moderada** en `next`.
- Se actualizó con `npm install --save-exact next@16.4.6`, la última versión estable con los parches. La versión quedó fijada **sin `^`** en `front/package.json`.
- Resultado: `npm audit` muestra **0 vulnerabilidades** en `front/` y en `api/`.
- No se usan Server Actions ni `use cache`: con la exportación estática el frontend no los necesita.