// Configuración de Next.js
// output: "export" -> `npm run build` genera la carpeta out/ con archivos
// HTML, CSS y JavaScript estáticos. No hace falta un servidor de Next.js:
// el navegador habla directamente con la API de Express (puerto 3001).

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Cada página queda como carpeta/index.html (catalogo/index.html),
  // así cualquier servidor de archivos estáticos la encuentra.
  trailingSlash: true,
};

export default nextConfig;