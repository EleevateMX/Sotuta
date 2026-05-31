import { ESTATUS, type EstatusKey } from "@/lib/categorias";

export function EstatusBadge({ estatus }: { estatus: string }) {
  const e = ESTATUS[estatus as EstatusKey] ?? ESTATUS.recibido;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
      style={{ backgroundColor: e.color }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
      {e.label}
    </span>
  );
}
