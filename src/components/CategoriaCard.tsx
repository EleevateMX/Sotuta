import Link from "next/link";
import type { Categoria } from "@/lib/categorias";

const ACCENT: Record<Categoria["color"], string> = {
  ambar: "before:bg-ambar",
  verde: "before:bg-verde",
  lima: "before:bg-lima",
  vino: "before:bg-vino",
};

export function CategoriaCard({ categoria }: { categoria: Categoria }) {
  return (
    <Link
      href={`/reportar/${categoria.id}`}
      className={`card group relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-lg before:absolute before:left-0 before:top-0 before:h-full before:w-1.5 ${ACCENT[categoria.color]}`}
    >
      <span className="text-3xl" aria-hidden>
        {categoria.icono}
      </span>
      <h3 className="mt-3 text-base font-bold text-verde">{categoria.nombre}</h3>
      <p className="mt-1 text-sm text-verde/60">{categoria.descripcion}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-lima-600 group-hover:gap-2 transition-[gap]">
        Reportar →
      </span>
    </Link>
  );
}
