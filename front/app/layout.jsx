import "./globals.css";
import Pie from "../components/Pie";

export const metadata = {
  title: "VatioCero · Eficiencia energética contra El Niño 2026",
  description: "Tienda de equipos de alta eficiencia energética. Proyecto de Ingeniería Web I.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;700&display=swap"
        />
      </head>
      <body className="container py-3">
        {children}
        <Pie />
      </body>
    </html>
  );
}