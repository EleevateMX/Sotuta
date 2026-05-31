"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { LOCALIDADES, type Categoria } from "@/lib/categorias";

// El mapa usa Leaflet (depende de window), así que se carga solo en el cliente.
const MapaUbicacion = dynamic(() => import("./MapaUbicacion"), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full animate-pulse rounded-xl bg-verde/5" />
  ),
});

type Estado =
  | { fase: "form" }
  | { fase: "enviando" }
  | { fase: "ok"; folio: string }
  | { fase: "error"; mensaje: string };

export function ReporteForm({ categoria }: { categoria: Categoria }) {
  const [estado, setEstado] = useState<Estado>({ fase: "form" });
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoMsg, setGeoMsg] = useState<string>("");
  const [foto, setFoto] = useState<string>("");

  function ubicarme() {
    if (!navigator.geolocation) {
      setGeoMsg("Tu dispositivo no permite ubicación automática.");
      return;
    }
    setGeoMsg("Obteniendo ubicación…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoMsg("Ubicación capturada ✓");
      },
      () => setGeoMsg("No se pudo obtener la ubicación. Escribe la dirección."),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function onFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return setFoto("");
    if (file.size > 5 * 1024 * 1024) {
      setEstado({ fase: "error", mensaje: "La imagen no debe superar 5 MB." });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setFoto(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado({ fase: "enviando" });

    const payload = {
      categoria: categoria.id,
      asunto: String(form.get("asunto") || ""),
      descripcion: String(form.get("descripcion") || ""),
      localidad: String(form.get("localidad") || ""),
      direccion: String(form.get("direccion") || ""),
      nombre: String(form.get("nombre") || ""),
      telefono: String(form.get("telefono") || ""),
      lat: coords?.lat ?? null,
      lng: coords?.lng ?? null,
      foto: foto || null,
    };

    try {
      const res = await fetch("/api/reportes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al enviar el reporte.");
      setEstado({ fase: "ok", folio: data.folio });
    } catch (err) {
      setEstado({
        fase: "error",
        mensaje: err instanceof Error ? err.message : "Error inesperado.",
      });
    }
  }

  if (estado.fase === "ok") {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lima/15 text-3xl">
          ✅
        </div>
        <h2 className="mt-4 text-2xl">¡Reporte recibido!</h2>
        <p className="mt-2 text-verde/60">
          Guarda tu folio para dar seguimiento:
        </p>
        <p className="mt-4 select-all rounded-xl bg-hueso px-4 py-3 text-2xl font-extrabold tracking-wider text-verde">
          {estado.folio}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={`/seguimiento?folio=${estado.folio}`} className="btn-verde">
            Ver seguimiento
          </Link>
          <Link href="/reportar" className="btn-ghost">
            Hacer otro reporte
          </Link>
        </div>
      </div>
    );
  }

  const enviando = estado.fase === "enviando";

  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6">
      {estado.fase === "error" && (
        <p className="rounded-xl bg-vino/10 px-4 py-3 text-sm font-semibold text-vino">
          {estado.mensaje}
        </p>
      )}

      <div>
        <label className="label" htmlFor="asunto">
          Asunto del reporte
        </label>
        <input
          id="asunto"
          name="asunto"
          list="comunes"
          required
          placeholder={categoria.comunes[0]}
          className="input"
        />
        <datalist id="comunes">
          {categoria.comunes.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        <p className="mt-1 text-xs text-verde/50">
          Sugerencias: {categoria.comunes.join(" · ")}
        </p>
      </div>

      <div>
        <label className="label" htmlFor="descripcion">
          Descripción
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          required
          rows={4}
          placeholder="Describe el problema con el mayor detalle posible…"
          className="input resize-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="localidad">
            Localidad
          </label>
          <select id="localidad" name="localidad" required className="input">
            {LOCALIDADES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="direccion">
            Calle / referencia
          </label>
          <input
            id="direccion"
            name="direccion"
            placeholder="Calle 20 x 15 y 17, frente a…"
            className="input"
          />
        </div>
      </div>

      <div className="rounded-xl border-2 border-dashed border-verde/15 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-verde">Ubicación en el mapa</p>
            <p className="text-xs text-verde/50">
              {geoMsg ||
                "Opcional: toca el mapa para marcar el punto exacto o usa tu ubicación."}
            </p>
          </div>
          <button type="button" onClick={ubicarme} className="btn-ghost">
            📍 Usar mi ubicación
          </button>
        </div>
        <div className="mt-3">
          <MapaUbicacion
            value={coords}
            onChange={(lat, lng) => {
              setCoords({ lat, lng });
              setGeoMsg("Punto marcado en el mapa ✓");
            }}
          />
        </div>
        {coords && (
          <p className="mt-2 text-xs text-lima-600">
            Coordenadas: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
          </p>
        )}
      </div>

      <div>
        <label className="label" htmlFor="foto">
          Foto (opcional)
        </label>
        <input
          id="foto"
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onFoto}
          className="input file:mr-3 file:rounded-full file:border-0 file:bg-verde file:px-4 file:py-1.5 file:text-white"
        />
        {foto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={foto}
            alt="Vista previa"
            className="mt-3 h-40 w-full rounded-xl object-cover"
          />
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="nombre">
            Tu nombre (opcional)
          </label>
          <input id="nombre" name="nombre" className="input" />
        </div>
        <div>
          <label className="label" htmlFor="telefono">
            Teléfono (opcional)
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            inputMode="tel"
            placeholder="999 000 0000"
            className="input"
          />
        </div>
      </div>

      <button type="submit" disabled={enviando} className="btn-primary w-full">
        {enviando ? "Enviando…" : "Enviar reporte"}
      </button>
      <p className="text-center text-xs text-verde/50">
        Tus datos de contacto son opcionales y se usan solo para dar
        seguimiento a tu reporte.
      </p>
    </form>
  );
}
