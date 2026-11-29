import { formatearPesos, obtenerNombreCategoria, calcularReduccionCO2 } from "../lib/formatos";

export default function TarjetaProducto({ producto, onAgregar }) {
  const { nombre, categoria, precio, potenciaViejo, potenciaNuevo, horasDia, ahorroKwhMes, ahorroPesosMes } =
    producto;

  return (
    <article className="tarjeta">
      <div>
        <span className="badge bg-secondary mb-2">{obtenerNombreCategoria(categoria)}</span>
        <h3>{nombre}</h3>
        <p className="badge-potencia">
          Reemplaza equipo de {potenciaViejo} W por {potenciaNuevo} W ({horasDia} h/día).
        </p>
        {/* ahorroKwhMes y ahorroPesosMes vienen calculados desde la API (capa de servicios) */}
        <p className="ahorro mb-1">
          Ahorro: ~{Number(ahorroKwhMes).toFixed(1)} kWh/mes ({formatearPesos(ahorroPesosMes)}/mes)
        </p>
        <p className="small text-muted mb-2">
          Impacto ambiental: evita <strong>{calcularReduccionCO2(ahorroKwhMes)} kg de CO₂</strong>/mes
        </p>
      </div>
      <div>
        <p className="precio my-2">{formatearPesos(precio)}</p>
        <button className="btn btn-primary w-100" onClick={() => onAgregar(producto)}>
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}