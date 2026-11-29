// =============================================================
// Funciones de presentación (solo formato para mostrar en pantalla).
// Los cálculos del negocio (ahorro en kWh y en pesos) los hace la API
// en la capa de servicios; aquí solo se les da formato.
// =============================================================

// Factor de emisión de la red colombiana (kg de CO2 por kWh), el mismo de la EA2
const FACTOR_EMISION_CO2 = 0.164;

// Las categorías válidas de la tienda (las mismas que valida la API)
export const CATEGORIAS = [
  { codigo: "todas", nombre: "Todas" },
  { codigo: "iluminacion", nombre: "Iluminación" },
  { codigo: "electrodomesticos", nombre: "Electrodomésticos" },
  { codigo: "solar", nombre: "Energía solar" },
];

// 12000 -> "$ 12.000"
export function formatearPesos(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor);
}

// "iluminacion" -> "Iluminación Eficiente"
export function obtenerNombreCategoria(codigo) {
  const nombres = {
    iluminacion: "Iluminación Eficiente",
    electrodomesticos: "Línea Blanca Inverter",
    solar: "Energía Solar y Aislada",
  };
  return nombres[codigo] || "General";
}

// kWh ahorrados al mes -> kg de CO2 evitados al mes
export function calcularReduccionCO2(kwhAhorrados) {
  return (kwhAhorrados * FACTOR_EMISION_CO2).toFixed(2);
}