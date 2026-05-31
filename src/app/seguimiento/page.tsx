import { Suspense } from "react";
import { SeguimientoCliente } from "@/components/SeguimientoCliente";

export const metadata = {
  title: "Mis reportes · Sotuta Reporta",
  description: "Consulta el estatus de tu reporte con tu número de folio.",
};

export default function SeguimientoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl">Seguimiento de reporte</h1>
      <p className="mt-2 text-verde/60">
        Ingresa el folio que recibiste al crear tu reporte.
      </p>
      <Suspense fallback={<p className="mt-8 text-verde/50">Cargando…</p>}>
        <SeguimientoCliente />
      </Suspense>
    </div>
  );
}
