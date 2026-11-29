"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/catalogo/", texto: "Catálogo" },
  { href: "/nosotros/", texto: "Nosotros" },
  { href: "/admin/", texto: "Administración" },
];

export default function Encabezado({ titulo, subtitulo }) {
  const rutaActual = usePathname();

  const esActivo = (href) => rutaActual.replace(/\/$/, "") === href.replace(/\/$/, "");

  return (
    <header className="encabezado">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
      <nav className="menu">
        {ENLACES.map(({ href, texto }) => (
          <Link key={href} href={href} className={esActivo(href) ? "activo" : ""}>
            {texto}
          </Link>
        ))}
      </nav>
    </header>
  );
}