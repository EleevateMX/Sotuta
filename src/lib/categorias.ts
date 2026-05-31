/**
 * Catálogo de reportes — adaptado del modelo de Mérida Móvil a las
 * necesidades de un municipio de Yucatán (Sotuta y sus comisarías).
 */

export type Categoria = {
  id: string;
  nombre: string;
  descripcion: string;
  /** Emoji/ícono accesible para identificar la categoría de un vistazo. */
  icono: string;
  /** Color de acento de la tarjeta. */
  color: "ambar" | "verde" | "lima" | "vino";
  /** Atajos de "reporte exprés" frecuentes dentro de la categoría. */
  comunes: string[];
};

export const CATEGORIAS: Categoria[] = [
  {
    id: "baches",
    nombre: "Baches y calles",
    descripcion: "Baches, calles dañadas o sin pavimentar y banquetas.",
    icono: "🛣️",
    color: "ambar",
    comunes: ["Bache a la vista", "Calle dañada", "Banqueta rota"],
  },
  {
    id: "alumbrado",
    nombre: "Alumbrado público",
    descripcion: "Lámparas apagadas, fundidas o encendidas de día.",
    icono: "💡",
    color: "ambar",
    comunes: ["Lámpara apagada de noche", "Lámpara encendida de día", "Sector sin luz"],
  },
  {
    id: "basura",
    nombre: "Recolección de basura",
    descripcion: "Recolección, acumulación de residuos y limpieza.",
    icono: "🗑️",
    color: "verde",
    comunes: ["No pasó el camión", "Acumulación de basura", "Animal muerto en vía pública"],
  },
  {
    id: "agua-drenaje",
    nombre: "Agua y drenaje",
    descripcion: "Fugas, encharcamientos, alcantarillas y desazolve.",
    icono: "💧",
    color: "verde",
    comunes: ["Fuga de agua", "Alcantarilla destapada", "Calle inundada"],
  },
  {
    id: "parques",
    nombre: "Parques y áreas verdes",
    descripcion: "Mantenimiento de parques, poda y árboles caídos.",
    icono: "🌳",
    color: "lima",
    comunes: ["Árbol caído", "Poda de árbol", "Parque sin mantenimiento"],
  },
  {
    id: "limpieza",
    nombre: "Limpieza de vía pública",
    descripcion: "Maleza, escombro y limpieza de calles y plazas.",
    icono: "🧹",
    color: "lima",
    comunes: ["Maleza en la calle", "Escombro acumulado", "Terreno baldío sucio"],
  },
  {
    id: "seguridad",
    nombre: "Seguridad y vialidad",
    descripcion: "Señalética, semáforos y riesgos en la vía pública.",
    icono: "🚦",
    color: "vino",
    comunes: ["Señal dañada", "Punto de riesgo", "Falta de señalización"],
  },
  {
    id: "otros",
    nombre: "Otros y sugerencias",
    descripcion: "Cualquier otro tema, queja o sugerencia al Ayuntamiento.",
    icono: "📝",
    color: "verde",
    comunes: ["Sugerencia", "Queja", "Solicitud de servicio"],
  },
];

export const CATEGORIA_MAP: Record<string, Categoria> = Object.fromEntries(
  CATEGORIAS.map((c) => [c.id, c])
);

/** Localidades del municipio de Sotuta. */
export const LOCALIDADES = ["Sotuta", "Tabí", "Zavala", "Tibolón"] as const;

/** Estados del ciclo de vida de un reporte. */
export const ESTATUS = {
  recibido: { label: "Recibido", color: "#F49C1B" },
  en_proceso: { label: "En proceso", color: "#2E9D4E" },
  atendido: { label: "Atendido", color: "#0E5236" },
  cerrado: { label: "Cerrado", color: "#6b7280" },
} as const;

export type EstatusKey = keyof typeof ESTATUS;
