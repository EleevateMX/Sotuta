import Link from "next/link";

export const metadata = {
  title: "Ayuda · Sotuta Reporta",
  description: "Preguntas frecuentes sobre los reportes ciudadanos en Sotuta.",
};

const FAQ = [
  {
    q: "¿Qué puedo reportar?",
    a: "Baches y calles, alumbrado público, recolección de basura, agua y drenaje, parques y áreas verdes, limpieza de vía pública, seguridad y vialidad, además de otras solicitudes y sugerencias.",
  },
  {
    q: "¿Necesito registrarme?",
    a: "No. Puedes levantar tu reporte sin crear cuenta. Tus datos de contacto son opcionales y solo se usan para dar seguimiento.",
  },
  {
    q: "¿Cómo doy seguimiento a mi reporte?",
    a: "Al enviar tu reporte recibes un folio único (por ejemplo SOT-2026-XXXXXX). Ingrésalo en la sección «Mis reportes» para ver su estatus.",
  },
  {
    q: "¿Qué significan los estatus?",
    a: "Recibido: tu reporte llegó al Ayuntamiento. En proceso: ya fue turnado al área correspondiente. Atendido: el trabajo se realizó. Cerrado: el reporte se concluyó.",
  },
  {
    q: "¿En qué localidades aplica?",
    a: "En la cabecera municipal de Sotuta y en sus comisarías: Tabí, Zavala y Tibolón.",
  },
  {
    q: "¿Hay otros canales de atención?",
    a: "Sí. También puedes acudir al Palacio Municipal de Sotuta de lunes a viernes de 8:00 a 15:00 h, o llamar al 999 264 9111.",
  },
];

export default function AyudaPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl">Preguntas frecuentes</h1>
      <p className="mt-2 text-verde/60">
        Todo lo que necesitas saber para usar Sotuta Reporta.
      </p>

      <div className="mt-8 space-y-3">
        {FAQ.map((f) => (
          <details
            key={f.q}
            className="card group p-5 [&_summary]:cursor-pointer"
          >
            <summary className="flex items-center justify-between text-base font-bold text-verde marker:content-none">
              {f.q}
              <span className="text-ambar transition group-open:rotate-45">
                ＋
              </span>
            </summary>
            <p className="mt-3 text-sm text-verde/70">{f.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-xl2 bg-verde p-6 text-center text-white">
        <p className="text-lg font-bold">¿Listo para reportar?</p>
        <Link href="/reportar" className="btn-primary mt-3">
          Crear un reporte
        </Link>
      </div>
    </div>
  );
}
