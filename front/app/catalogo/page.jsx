"use client";

import { useState, useEffect } from "react";
import Encabezado from "../../components/Encabezado";
import Filtros from "../../components/Filtros";
import TarjetaProducto from "../../components/TarjetaProducto";
import Carrito from "../../components/Carrito";
import { obtenerProductos, enviarPedido } from "../../lib/api";
import { formatearPesos } from "../../lib/formatos";

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null); 
  const [enviando, setEnviando] = useState(false);
  const [pedidoConfirmado, setPedidoConfirmado] = useState(null);

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const datos = await obtenerProductos(categoria); 
        setProductos(datos);
      } catch (err) {
        setError(err.message); 
        setProductos([]);
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, [categoria]);

  const productosVisibles = productos.filter(({ nombre }) =>
    nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  function agregarAlCarrito(producto) {
    setCarrito([...carrito, producto]);
    setPedidoConfirmado(null);
  }

  function quitarDelCarrito(indice) {
    setCarrito(carrito.filter((_, i) => i !== indice));
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  async function confirmarPedido(cliente) {
    setEnviando(true);
    setError(null);
    try {
      const productosPedido = carrito.map(({ id, nombre, precio }) => ({ id, nombre, precio }));
      const pedido = await enviarPedido(cliente, productosPedido);
      setPedidoConfirmado(pedido);
      setCarrito([]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Encabezado
        titulo="Catálogo de Equipos"
        subtitulo="Cálculo de ahorro proyectado con base en una tarifa referencial de 950 COP/kWh."
      />

      <main>
        <Filtros
          categoria={categoria}
          busqueda={busqueda}
          onCambiarCategoria={setCategoria}
          onCambiarBusqueda={setBusqueda}
        />

        {error && (
          <div className="mensaje mensaje-error" role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {pedidoConfirmado && (
          <div className="mensaje mensaje-exito" role="status">
            <strong>¡Pedido #{pedidoConfirmado.id} confirmado!</strong> Gracias, {pedidoConfirmado.cliente}. Total:{" "}
            {formatearPesos(pedidoConfirmado.total)} ({pedidoConfirmado.productos.length} productos).
          </div>
        )}

        <div className="catalogo">
          <div>
            {cargando && <p className="mensaje">Cargando productos desde la API...</p>}

            {!cargando && !error && productosVisibles.length === 0 && (
              <p className="text-muted">No se encontraron productos que coincidan con la búsqueda.</p>
            )}

            <div id="productos" className="tarjetas">
              {productosVisibles.map((producto) => (
                <TarjetaProducto key={producto.id} producto={producto} onAgregar={agregarAlCarrito} />
              ))}
            </div>
          </div>

          <Carrito
            items={carrito}
            onQuitar={quitarDelCarrito}
            onVaciar={vaciarCarrito}
            onConfirmar={confirmarPedido}
            enviando={enviando}
          />
        </div>
      </main>
    </>
  );
}