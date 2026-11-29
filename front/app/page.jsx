import Link from "next/link";
import Encabezado from "../components/Encabezado";

export default function Inicio() {
  return (
    <>
      <Encabezado
        titulo="VatioCero"
        subtitulo="Equipos de alta eficiencia para mitigar el alza energética de El Niño 2026."
      />

      <main>
        <div className="alert alert-warning" role="alert">
          <strong>Impacto en bolsa:</strong> En la hora pico (6:00 p. m. a 9:00 p. m.), el costo marginal en bolsa
          superó los <strong>1.612 COP/kWh</strong> durante septiembre de 2026, presionando alzas en la tarifa regulada.
        </div>

        <section id="intro">
          <h2>¿Por qué modernizar sus equipos ahora?</h2>
          <p>
            El fenómeno de El Niño 2026 redujo drásticamente el volumen útil de los embalses en Colombia por debajo del
            31 %, obligando al despacho térmico intensivo. El precio de bolsa trepó desde{" "}
            <strong>212 COP/kWh en enero</strong> hasta alcanzar picos sostenidos de{" "}
            <strong>942 COP/kWh en agosto</strong> (datos oficiales del operador del mercado XM).
          </p>
          <p>
            Sustituir electrodomésticos obsoletos o luminarias incandescentes por tecnologías Inverter y LED reduce el
            consumo en kilovatios-hora de forma inmediata, blindando el presupuesto familiar frente a las sobretasas de
            consumo de subsistencia.
          </p>
          <Link href="/catalogo/" className="btn btn-primary">
            Ver el catálogo
          </Link>
        </section>

        <section>
          <h2>Ventajas de la transición eficiente</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <h3>Disminución inmediata</h3>
              <p>
                Un sistema de iluminación LED reduce el consumo hasta en un 85 % respecto a la tecnología halógena
                tradicional con igual flujo lumínico.
              </p>
            </article>
            <article className="tarjeta">
              <h3>Retorno asegurado</h3>
              <p>
                El diferencial monetario ahorrado mes a mes en la factura amortiza el costo de adquisición del equipo
                en pocos ciclos de facturación.
              </p>
            </article>
            <article className="tarjeta">
              <h3>Alivio a la red eléctrica</h3>
              <p>
                Menor demanda agregada en horas pico minimiza la quema de combustibles fósiles en termoeléctricas y
                preserva las reservas hídricas.
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}