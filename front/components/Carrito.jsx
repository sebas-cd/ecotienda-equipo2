"use client";

import { useState } from "react";
import { formatearPesos } from "../lib/formatos";

export default function Carrito({ items, onQuitar, onVaciar, onConfirmar, enviando }) {
  const [cliente, setCliente] = useState("");

  const totalCosto = items.reduce((suma, { precio }) => suma + precio, 0);
  const totalAhorro = items.reduce((suma, { ahorroPesosMes }) => suma + ahorroPesosMes, 0);
  const mesesRetorno = totalAhorro > 0 ? (totalCosto / totalAhorro).toFixed(1) : null;

  async function manejarEnvio(evento) {
    evento.preventDefault();
    const exito = await onConfirmar(cliente.trim());
    if (exito) setCliente("");
  }

  return (
    <aside id="carrito">
      <h2>Su Carrito</h2>

      {items.length === 0 ? (
        <p className="text-muted small">El carrito está vacío. Agregue productos del catálogo.</p>
      ) : (
        <ul id="lista-carrito">
          {items.map((item, indice) => (
            <li key={indice}>
              <span>{item.nombre}</span>
              <div className="d-flex align-items-center gap-2">
                <strong>{formatearPesos(item.precio)}</strong>
                <button
                  className="btn btn-outline-danger btn-sm py-0 px-2"
                  onClick={() => onQuitar(indice)}
                  title="Quitar producto"
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="metricas-carrito">
        <p>Total inversión: {formatearPesos(totalCosto)}</p>
        <p>Ahorro mensual total: {formatearPesos(totalAhorro)}</p>
        {mesesRetorno && (
          <p className="fw-bold text-success">
            Tiempo de recuperación: la inversión se paga sola en ~{mesesRetorno} meses.
          </p>
        )}
      </div>

      <form onSubmit={manejarEnvio}>
        <label htmlFor="cliente" className="form-label fw-bold small">
          Nombre del cliente
        </label>
        <input
          id="cliente"
          className="form-control form-control-sm mb-2"
          placeholder="Ej. Ana Gómez"
          value={cliente}
          onChange={(evento) => setCliente(evento.target.value)}
          required
          minLength={2}
        />
        <button type="submit" className="btn btn-primary btn-sm w-100 mb-2" disabled={items.length === 0 || enviando}>
          {enviando ? "Enviando..." : "Confirmar pedido"}
        </button>
      </form>

      <button className="btn btn-outline-secondary btn-sm w-100" onClick={onVaciar} disabled={items.length === 0}>
        Vaciar carrito
      </button>
    </aside>
  );
}