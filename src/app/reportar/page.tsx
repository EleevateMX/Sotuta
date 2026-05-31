import type { Metadata } from "next";
import { CATEGORIAS } from "@/lib/categorias";
import { CategoriaCard } from "@/components/CategoriaCard";

export const metadata: Metadata = {
  title: "Reportar · Sotuta Reporta",
  description: "Elige el tema que quieres reportar al Ayuntamiento de Sotuta.",
};

export default function ReportarPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl">¿Qué quieres reportar?</h1>
      <p className="mt-2 text-verde/60">
        Selecciona una categoría para iniciar tu reporte.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIAS.map((c) => (
          <CategoriaCard key={c.id} categoria={c} />
        ))}
      </div>
    </div>
  );
}
