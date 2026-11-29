"use client";

import { useState, useEffect } from "react";
import Encabezado from "../../components/Encabezado";
import { obtenerProductos, crearProducto, eliminarProducto, obtenerPedidos } from "../../lib/api";
import { CATEGORIAS, formatearPesos, obtenerNombreCategoria } from "../../lib/formatos";

const FORMULARIO_VACIO = {
  nombre: "",
  categoria: "iluminacion",
  precio: "",
  potenciaViejo: "",
  potenciaNuevo: "",
  horasDia: "",
};

export default function Admin() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(null);
  const [cargando, setCargando] = useState(true);

  async function cargarDatos() {
    try {
      const [listaProductos, listaPedidos] = await Promise.all([obtenerProductos(), obtenerPedidos()]);
      setProductos(listaProductos);
      setPedidos(listaPedidos);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError(null);
    setExito(null);

    const { nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia } = formulario;
    const nuevoProducto = {
      nombre: nombre.trim(),
      categoria,
      precio: Number(precio),
      potenciaViejo: Number(potenciaViejo),
      potenciaNuevo: Number(potenciaNuevo),
      horasDia: Number(horasDia),
    };

    try {
      const creado = await crearProducto(nuevoProducto);
      setExito(`Producto "${creado.nombre}" creado con el id ${creado.id}. Ya aparece en el catálogo.`);
      setFormulario(FORMULARIO_VACIO);
      cargarDatos();
    } catch (err) {
      setError(err.message);
    }
  }

  async function manejarBorrar({ id, nombre }) {
    if (!window.confirm(`¿Borrar "${nombre}"?`)) return;
    setError(null);
    setExito(null);
    try {
      await eliminarProducto(id);
      setExito(`Producto "${nombre}" eliminado.`);
      setProductos(productos.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <Encabezado titulo="Administración" subtitulo="Crear y borrar productos de la tienda, y revisar los pedidos." />

      <main>
        {error && (
          <div className="mensaje mensaje-error" role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}
        {exito && (
          <div className="mensaje mensaje-exito" role="status">
            {exito}
          </div>
        )}

        <section className="panel">
          <h2>Nuevo producto</h2>
          <form className="formulario-producto" onSubmit={manejarEnvio}>
            <div className="campo-ancho">
              <label htmlFor="nombre" className="form-label">Nombre</label>
              <input id="nombre" name="nombre" className="form-control" value={formulario.nombre}
                onChange={manejarCambio} placeholder="Ej. Luminaria Vial Solar 60W" />
            </div>

            <div>
              <label htmlFor="categoria" className="form-label">Categoría</label>
              <select id="categoria" name="categoria" className="form-select" value={formulario.categoria}
                onChange={manejarCambio}>
                {CATEGORIAS.filter(({ codigo }) => codigo !== "todas").map(({ codigo, nombre }) => (
                  <option key={codigo} value={codigo}>{nombre}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="precio" className="form-label">Precio (COP)</label>
              <input id="precio" name="precio" type="number" min="0" className="form-control"
                value={formulario.precio} onChange={manejarCambio} />
            </div>

            <div>
              <label htmlFor="horasDia" className="form-label">Horas de uso al día</label>
              <input id="horasDia" name="horasDia" type="number" step="0.1" min="0" max="24" className="form-control"
                value={formulario.horasDia} onChange={manejarCambio} />
            </div>

            <div>
              <label htmlFor="potenciaViejo" className="form-label">Potencia equipo anterior (W)</label>
              <input id="potenciaViejo" name="potenciaViejo" type="number" min="0" className="form-control"
                value={formulario.potenciaViejo} onChange={manejarCambio} />
            </div>

            <div>
              <label htmlFor="potenciaNuevo" className="form-label">Potencia equipo nuevo (W)</label>
              <input id="potenciaNuevo" name="potenciaNuevo" type="number" min="0" className="form-control"
                value={formulario.potenciaNuevo} onChange={manejarCambio} />
            </div>

            <div className="d-flex align-items-end">
              <button type="submit" className="btn btn-primary w-100">Crear producto</button>
            </div>
          </form>
          <p className="small text-muted mt-2 mb-0">
            Las validaciones las hace la API: si un dato está mal, responde 400 y el mensaje aparece arriba.
          </p>
        </section>

        <section className="panel">
          <h2>Productos ({productos.length})</h2>
          {cargando ? (
            <p>Cargando productos desde la API...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle tabla-admin">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th className="text-end">Precio</th>
                    <th className="text-end">Ahorro/mes</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((producto) => (
                    <tr key={producto.id}>
                      <td>{producto.id}</td>
                      <td>{producto.nombre}</td>
                      <td>{obtenerNombreCategoria(producto.categoria)}</td>
                      <td className="text-end">{formatearPesos(producto.precio)}</td>
                      <td className="text-end">{formatearPesos(producto.ahorroPesosMes)}</td>
                      <td className="text-end">
                        <button className="btn btn-outline-danger btn-sm" onClick={() => manejarBorrar(producto)}>
                          Borrar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="panel">
          <h2>Pedidos recibidos ({pedidos.length})</h2>
          {pedidos.length === 0 ? (
            <p className="text-muted mb-0">Todavía no hay pedidos.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle tabla-admin">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Cliente</th>
                    <th>Fecha</th>
                    <th>Productos</th>
                    <th className="text-end">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map(({ id, cliente, fecha, productos: items, total }) => (
                    <tr key={id}>
                      <td>{id}</td>
                      <td>{cliente}</td>
                      <td>{new Date(fecha).toLocaleString("es-CO")}</td>
                      <td className="small">{items.map(({ nombre }) => nombre).join(", ")}</td>
                      <td className="text-end">{formatearPesos(total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  );
}