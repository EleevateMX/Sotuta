/**
 * Genera un folio legible para el ciudadano, p.ej. SOT-2026-4F9X2A.
 * El prefijo SOT identifica al municipio de Sotuta.
 */
export function generarFolio(): string {
  const anio = new Date().getFullYear();
  const aleatorio = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `SOT-${anio}-${aleatorio}`;
}
