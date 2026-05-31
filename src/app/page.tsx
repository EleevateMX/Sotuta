import Link from "next/link";
import { CATEGORIAS } from "@/lib/categorias";
import { CategoriaCard } from "@/components/CategoriaCard";

const PASOS = [
  {
    n: "1",
    t: "Elige el tema",
    d: "Selecciona la categoría del reporte: bache, alumbrado, basura y más.",
  },
  {
    n: "2",
    t: "Cuéntanos qué pasa",
    d: "Agrega ubicación, una foto y una breve descripción del problema.",
  },
  {
    n: "3",
    t: "Recibe tu folio",
    d: "Te damos un folio único para dar seguimiento hasta su atención.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-pattern relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lima-400 ring-1 ring-white/15">
              Ayuntamiento de Sotuta · 2024-2027
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] text-white md:text-5xl">
              Con tu reporte,
              <br />
              <span className="text-ambar">mejoramos Sotuta</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-white/80">
              Levanta reportes de servicios públicos las 24 horas y dale
              seguimiento por folio. Juntos Sigamos Avanzando.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/reportar" className="btn-primary">
                Crear un reporte
              </Link>
              <Link href="/seguimiento" className="btn-ghost bg-white/0 text-white border-white/30 hover:border-white">
                Consultar mi folio
              </Link>
            </div>
          </div>

          {/* Reporte exprés */}
          <div className="card bg-white/95 p-6 backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-wide text-ambar-600">
              Reporte exprés
            </p>
            <h2 className="mt-1 text-xl">Lo más reportado</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { id: "baches", icono: "🛣️", t: "Bache" },
                { id: "alumbrado", icono: "💡", t: "Lámpara apagada" },
                { id: "basura", icono: "🗑️", t: "Basura" },
                { id: "agua-drenaje", icono: "💧", t: "Fuga / drenaje" },
              ].map((q) => (
                <Link
                  key={q.id}
                  href={`/reportar/${q.id}`}
                  className="flex flex-col items-start gap-2 rounded-xl border-2 border-verde/10 p-4 transition hover:border-lima hover:bg-lima/5"
                >
                  <span className="text-2xl">{q.icono}</span>
                  <span className="text-sm font-bold text-verde">{q.t}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl">Catálogo de reportes</h2>
            <p className="mt-1 text-verde/60">
              Elige el tema que quieres reportar al Ayuntamiento.
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIAS.map((c) => (
            <CategoriaCard key={c.id} categoria={c} />
          ))}
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl md:text-3xl">¿Cómo funciona?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PASOS.map((p) => (
              <div key={p.n} className="relative rounded-xl2 bg-hueso p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-verde text-lg font-extrabold text-white">
                  {p.n}
                </span>
                <h3 className="mt-4 text-lg">{p.t}</h3>
                <p className="mt-1 text-sm text-verde/60">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="hero-pattern flex flex-col items-center gap-4 rounded-xl2 px-6 py-12 text-center text-white">
          <h2 className="text-2xl text-white md:text-3xl">
            ¿Detectaste algo en tu colonia o comisaría?
          </h2>
          <p className="max-w-lg text-white/80">
            Repórtalo en menos de un minuto. Atendemos Sotuta, Tabí, Zavala y
            Tibolón.
          </p>
          <Link href="/reportar" className="btn-primary mt-2">
            Levantar reporte ahora
          </Link>
        </div>
      </section>
    </>
  );
}
