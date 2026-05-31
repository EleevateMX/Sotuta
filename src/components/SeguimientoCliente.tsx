"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { CATEGORIA_MAP, ESTATUS, type EstatusKey } from "@/lib/categorias";
import { EstatusBadge } from "./EstatusBadge";

const MapaUbicacion = dynamic(() => import("./MapaUbicacion"), { ssr: false });

type Seguimiento = {
  id: string;
  estatus: string;
  nota: string | null;
  createdAt: string;
};
type Reporte = {
  folio: string;
  categoria: string;
  descripcion: string;
  localidad: string;
  direccion: string | null;
  estatus: string;
  fotoUrl: string | null;
  lat: number | null;
  lng: number | null;
  createdAt: string;
  historial: Seguimiento[];
};

const FECHA = new Intl.DateTimeFormat("es-MX", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function SeguimientoCliente() {
  const params = useSearchParams();
  const [folio, setFolio] = useState(params.get("folio") ?? "");
  const [estado, setEstado] = useState<
    "idle" | "cargando" | "listo" | "noencontrado" | "error"
  >("idle");
  const [reporte, setReporte] = useState<Reporte | null>(null);

  const buscar = useCallback(async (f: string) => {
    const limpio = f.trim().toUpperCase();
    if (!limpio) return;
    setEstado("cargando");
    try {
      const res = await fetch(`/api/reportes/${encodeURIComponent(limpio)}`);
      if (res.status === 404) {
        setReporte(null);
        return setEstado("noencontrado");
      }
      if (!res.ok) throw new Error();
      const data = await res.json();
      setReporte(data.reporte);
      setEstado("listo");
    } catch {
      setEstado("error");
    }
  }, []);

  useEffect(() => {
    const f = params.get("folio");
    if (f) buscar(f);
  }, [params, buscar]);

  return (
    <div className="mt-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          buscar(folio);
        }}
        className="flex gap-2"
      >
        <input
          value={folio}
          onChange={(e) => setFolio(e.target.value)}
          placeholder="SOT-2026-XXXXXX"
          className="input uppercase tracking-wider"
          aria-label="Número de folio"
        />
        <button className="btn-primary shrink-0">Consultar</button>
      </form>

      {estado === "cargando" && (
        <p className="mt-6 text-verde/50">Buscando tu reporte…</p>
      )}
      {estado === "noencontrado" && (
        <p className="mt-6 rounded-xl bg-vino/10 px-4 py-3 text-sm font-semibold text-vino">
          No encontramos un reporte con ese folio. Verifica e intenta de nuevo.
        </p>
      )}
      {estado === "error" && (
        <p className="mt-6 rounded-xl bg-vino/10 px-4 py-3 text-sm font-semibold text-vino">
          Ocurrió un error. Intenta nuevamente en un momento.
        </p>
      )}

      {estado === "listo" && reporte && (
        <article className="card mt-6 overflow-hidden">
          <div className="flex items-start justify-between gap-3 border-b border-black/5 p-5">
            <div>
              <span className="text-xs font-semibold uppercase text-verde/50">
                Folio
              </span>
              <p className="text-lg font-extrabold tracking-wide text-verde">
                {reporte.folio}
              </p>
            </div>
            <EstatusBadge estatus={reporte.estatus} />
          </div>

          <div className="space-y-3 p-5 text-sm">
            <p>
              <span className="font-semibold text-verde">Categoría:</span>{" "}
              {CATEGORIA_MAP[reporte.categoria]?.icono}{" "}
              {CATEGORIA_MAP[reporte.categoria]?.nombre ?? reporte.categoria}
            </p>
            <p>
              <span className="font-semibold text-verde">Detalle:</span>{" "}
              {reporte.descripcion}
            </p>
            <p>
              <span className="font-semibold text-verde">Ubicación:</span>{" "}
              {reporte.localidad}
              {reporte.direccion ? ` · ${reporte.direccion}` : ""}
            </p>
            <p className="text-verde/50">
              Creado el {FECHA.format(new Date(reporte.createdAt))}
            </p>
            {reporte.fotoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={reporte.fotoUrl}
                alt="Evidencia del reporte"
                className="mt-2 max-h-64 rounded-xl object-cover"
              />
            )}
            {typeof reporte.lat === "number" &&
              typeof reporte.lng === "number" && (
                <div className="mt-2">
                  <MapaUbicacion
                    readOnly
                    value={{ lat: reporte.lat, lng: reporte.lng }}
                    className="h-56 w-full"
                  />
                </div>
              )}
          </div>

          {/* Línea de tiempo */}
          <div className="border-t border-black/5 bg-hueso/60 p-5">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-verde/70">
              Historial
            </h2>
            <ol className="relative space-y-5 border-l-2 border-verde/15 pl-5">
              {reporte.historial.map((h) => {
                const meta =
                  ESTATUS[h.estatus as EstatusKey] ?? ESTATUS.recibido;
                return (
                  <li key={h.id} className="relative">
                    <span
                      className="absolute -left-[1.55rem] top-1 h-3 w-3 rounded-full ring-4 ring-hueso"
                      style={{ backgroundColor: meta.color }}
                    />
                    <p className="text-sm font-bold text-verde">{meta.label}</p>
                    {h.nota && (
                      <p className="text-sm text-verde/60">{h.nota}</p>
                    )}
                    <p className="text-xs text-verde/40">
                      {FECHA.format(new Date(h.createdAt))}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </article>
      )}
    </div>
  );
}
