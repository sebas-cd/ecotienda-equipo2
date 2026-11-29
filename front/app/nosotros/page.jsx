import Encabezado from "../../components/Encabezado";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const INTEGRANTES = [
  {
    nombre: "Sebastián Castaño Duque",
    foto: "/img/sebastian.svg",
    rol: "Desarrollo de JavaScript (catálogo, filtros y carrito).",
  },
  {
    nombre: "Sara Jaramillo Causil",
    foto: "/img/sara.svg",
    rol: "Estilos con CSS y Sass, y diseño responsivo.",
  },
];

export default function Nosotros() {
  return (
    <>
      <Encabezado titulo="Nosotros" subtitulo="El equipo detrás de VatioCero." />
      <main>
        <section id="intro">
          <h2>Quiénes somos</h2>
          <p>
            Somos un equipo de estudiantes de Ingeniería Web I que construyó esta tienda para ayudar a las familias a
            pagar menos energía durante El Niño 2026.
          </p>
        </section>

        <section>
          <h2>Nuestro equipo</h2>
          <div className="tarjetas">
            {INTEGRANTES.map(({ nombre, foto, rol }) => (
              <article className="tarjeta" key={nombre}>
                <div>
                  <img className="foto-integrante" src={`${BASE}${foto}`} alt={`Ilustración de ${nombre}`} width="120" height="120" />
                  <h3>{nombre}</h3>
                  <p>
                    <strong>Rol:</strong> {rol}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}