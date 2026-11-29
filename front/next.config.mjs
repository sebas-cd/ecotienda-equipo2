// Configuración de Next.js
// output: "export" -> `npm run build` genera la carpeta out/ con archivos
// HTML, CSS y JavaScript estáticos. No hace falta un servidor de Next.js:
// el navegador habla directamente con la API de Express (puerto 3001).

// En GitHub Pages la tienda vive en https://sebas-cd.github.io/ecotienda-equipo2/
// así que todas las rutas deben empezar por /ecotienda-equipo2. Esa ruta la pone
// el flujo de GitHub Actions con la variable NEXT_PUBLIC_BASE_PATH.
// En el computador (npm run dev) la variable no existe y las rutas quedan normales.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Cada página queda como carpeta/index.html (catalogo/index.html),
  // así cualquier servidor de archivos estáticos la encuentra.
  trailingSlash: true,
  basePath,
};

export default nextConfig;