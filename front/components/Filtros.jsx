import { CATEGORIAS } from "../lib/formatos";

export default function Filtros({ categoria, busqueda, onCambiarCategoria, onCambiarBusqueda }) {
  return (
    <section className="barra-herramientas mb-4">
      <div className="buscador-caja mb-3">
        <label htmlFor="buscador" className="form-label fw-bold">
          Buscar por producto:
        </label>
        <input
          type="text"
          id="buscador"
          className="form-control"
          placeholder="Ej. Nevera, Panel, Bombillo..."
          value={busqueda}
          onChange={(evento) => onCambiarBusqueda(evento.target.value)}
        />
      </div>

      <div className="filtros">
        {CATEGORIAS.map(({ codigo, nombre }) => (
          <button
            key={codigo}
            className={`filtro ${categoria === codigo ? "activo" : ""}`}
            onClick={() => onCambiarCategoria(codigo)}
          >
            {nombre}
          </button>
        ))}
      </div>
    </section>
  );
}