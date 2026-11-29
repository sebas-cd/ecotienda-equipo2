// =============================================================
// Módulo con TODAS las funciones que llaman a la API de Express.
// Cada función se exporta con `export` y las páginas la usan con `import`.
// Ningún componente llama a fetch directamente: todo pasa por aquí.
// =============================================================

// Dirección de la API. Se puede cambiar con la variable de entorno
// NEXT_PUBLIC_API_URL (archivo .env.local); si no existe, usa localhost:3001.
const API_URL = process.env.NEXT_PUBLIC_API_URL || '[https://ecotienda-equipo2.onrender.com/](https://ecotienda-equipo2.onrender.com/)';

// Función interna que hacen todas las demás: llama a la API con fetch,
// espera la respuesta con await, la convierte de JSON a objeto y revisa errores.
async function pedir(ruta, opciones = {}) {
  let respuesta;
  try {
    // fetch devuelve una PROMESA: con await esperamos a que se cumpla
    respuesta = await fetch(`${API_URL}${ruta}`, {
      headers: { "Content-Type": "application/json" },
      ...opciones,
    });
  } catch {
    // Si fetch falla aquí es porque la API no respondió (apagada o sin red)
    throw new Error(
      "No se pudo conectar con la API. Revise que esté encendida con `npm start` en la carpeta api/ (http://localhost:3001)."
    );
  }

  // Convertimos el cuerpo de la respuesta (texto JSON) a un objeto de JavaScript
  const datos = await respuesta.json().catch(() => null);

  // Códigos 400, 404, 500...: la API manda { error: "mensaje" }
  if (!respuesta.ok) {
    throw new Error(datos?.error || `La API respondió con el código ${respuesta.status}.`);
  }

  return datos;
}

// GET /api/productos  (o /api/productos?categoria=solar)
export async function obtenerProductos(categoria = "todas") {
  const consulta = categoria && categoria !== "todas" ? `?categoria=${encodeURIComponent(categoria)}` : "";
  return pedir(`/productos${consulta}`);
}

// GET /api/productos/:id
export async function obtenerProducto(id) {
  return pedir(`/productos/${id}`);
}

// POST /api/productos  -> 201 con el producto creado, o 400 si los datos están mal
export async function crearProducto(producto) {
  return pedir("/productos", {
    method: "POST",
    body: JSON.stringify(producto), // objeto -> texto JSON
  });
}

// PUT /api/productos/:id
export async function actualizarProducto(id, producto) {
  return pedir(`/productos/${id}`, {
    method: "PUT",
    body: JSON.stringify(producto),
  });
}

// DELETE /api/productos/:id
export async function eliminarProducto(id) {
  return pedir(`/productos/${id}`, { method: "DELETE" });
}

// POST /api/pedidos  -> guarda el pedido con los productos del carrito
export async function enviarPedido(cliente, productos) {
  return pedir("/pedidos", {
    method: "POST",
    body: JSON.stringify({ cliente, productos }),
  });
}

// GET /api/pedidos
export async function obtenerPedidos() {
  return pedir("/pedidos");
}