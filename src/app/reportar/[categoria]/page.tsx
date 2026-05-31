import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIA_MAP, CATEGORIAS } from "@/lib/categorias";
import { ReporteForm } from "@/components/ReporteForm";

export function generateStaticParams() {
  return CATEGORIAS.map((c) => ({ categoria: c.id }));
}

export function generateMetadata({
  params,
}: {
  params: { categoria: string };
}): Metadata {
  const cat = CATEGORIA_MAP[params.categoria];
  return { title: cat ? `Reportar: ${cat.nombre} · Sotuta` : "Reportar" };
}

export default function NuevoReportePage({
  params,
}: {
  params: { categoria: string };
}) {
  const categoria = CATEGORIA_MAP[params.categoria];
  if (!categoria) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link
        href="/reportar"
        className="text-sm font-semibold text-lima-600 hover:underline"
      >
        ← Volver al catálogo
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-4xl">{categoria.icono}</span>
        <div>
          <h1 className="text-2xl">{categoria.nombre}</h1>
          <p className="text-sm text-verde/60">{categoria.descripcion}</p>
        </div>
      </div>

      <div className="mt-8">
        <ReporteForm categoria={categoria} />
      </div>
    </div>
  );
}
