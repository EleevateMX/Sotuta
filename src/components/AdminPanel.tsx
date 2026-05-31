"use client";

import { useState, useCallback } from "react";
import { CATEGORIA_MAP, ESTATUS, type EstatusKey } from "@/lib/categorias";
import { EstatusBadge } from "./EstatusBadge";

type Reporte = {
  folio: string;
  categoria: string;
  descripcion: string;
  localidad: string;
  direccion: string | null;
  estatus: string;
  prioridad: string;
  createdAt: string;
};

const FECHA = new Intl.DateTimeFormat("es-MX", { dateStyle: "short", timeStyle: "short" });
const ORDEN_ESTATUS: EstatusKey[] = ["recibido", "en_proceso", "atendido", "cerrado"];

export function AdminPanel() {
  const [key, setKey] = useState("");
  const [autenticado, setAutenticado] = useState(false);
  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [error, setError] = useState("");
  const [filtro, setFiltro] = useState("");

  const cargar = useCallback(
    async (adminKey: string) => {
      setError("");
      const url = filtro ? `/api/reportes?estatus=${filtro}` : "/api/reportes";
      const res = await fetch(url, { headers: { "x-admin-key": adminKey } });
      if (res.status === 401) {
        setError("Clave incorrecta.");
        setAutenticado(false);
        return;
      }
      const data = await res.json();
      setReportes(data.reportes ?? []);
      setAutenticado(true);
    },
    [filtro]
  );

  async function cambiarEstatus(folio: string, estatus: string) {
    const res = await fetch(`/api/reportes/${folio}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": key },
      body: JSON.stringify({ estatus }),
    });
    if (res.ok) {
      setReportes((prev) =>
        prev.map((r) => (r.folio === folio ? { ...r, estatus } : r))
      );
    }
  }

  if (!autenticado) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          cargar(key);
        }}
        className="card mt-8 max-w-sm space-y-4 p-6"
      >
        <div>
          <label className="label" htmlFor="key">
            Clave de acceso
          </label>
          <input
            id="key"
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="input"
            autoComplete="off"
          />
        </div>
        {error && <p className="text-sm font-semibold text-vino">{error}</p>}
        <button className="btn-verde w-full">Entrar</button>
      </form>
    );
  }

  return (
    <div className="mt-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            setFiltro("");
            cargar(key);
          }}
          className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
            filtro === "" ? "bg-verde text-white" : "bg-white text-verde ring-1 ring-black/5"
          }`}
        >
          Todos
        </button>
        {ORDEN_ESTATUS.map((e) => (
          <button
            key={e}
            onClick={() => {
              setFiltro(e);
              setTimeout(() => cargar(key), 0);
            }}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              filtro === e ? "bg-verde text-white" : "bg-white text-verde ring-1 ring-black/5"
            }`}
          >
            {ESTATUS[e].label}
          </button>
        ))}
        <button onClick={() => cargar(key)} className="ml-auto btn-ghost py-1.5">
          ↻ Actualizar
        </button>
      </div>

      {reportes.length === 0 ? (
        <p className="card p-8 text-center text-verde/50">
          No hay reportes para mostrar.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl2 bg-white shadow-card ring-1 ring-black/5">
          <table className="w-full text-left text-sm">
            <thead className="bg-hueso text-xs uppercase text-verde/60">
              <tr>
                <th className="px-4 py-3">Folio</th>
                <th className="px-4 py-3">Categoría</th>
                <th className="px-4 py-3">Ubicación</th>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Estatus</th>
                <th className="px-4 py-3">Cambiar a</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {reportes.map((r) => (
                <tr key={r.folio} className="align-top">
                  <td className="px-4 py-3 font-bold text-verde">{r.folio}</td>
                  <td className="px-4 py-3">
                    {CATEGORIA_MAP[r.categoria]?.icono}{" "}
                    {CATEGORIA_MAP[r.categoria]?.nombre ?? r.categoria}
                    <p className="max-w-xs truncate text-xs text-verde/50">
                      {r.descripcion}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    {r.localidad}
                    {r.direccion && (
                      <span className="block text-xs text-verde/50">
                        {r.direccion}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-verde/60">
                    {FECHA.format(new Date(r.createdAt))}
                  </td>
                  <td className="px-4 py-3">
                    <EstatusBadge estatus={r.estatus} />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={r.estatus}
                      onChange={(e) => cambiarEstatus(r.folio, e.target.value)}
                      className="rounded-lg border-2 border-verde/15 bg-white px-2 py-1 text-xs"
                    >
                      {ORDEN_ESTATUS.map((e) => (
                        <option key={e} value={e}>
                          {ESTATUS[e].label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
