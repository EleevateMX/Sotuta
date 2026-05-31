import Link from "next/link";
import { Isotipo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-verde text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white/10 p-1.5">
              <Isotipo className="h-10 w-10" />
            </span>
            <div className="leading-tight">
              <p className="text-lg font-extrabold">SOTUTA</p>
              <p className="text-xs italic text-lima-400">
                Juntos Sigamos Avanzando
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Ayuntamiento de Sotuta, Yucatán · 2024-2027. Plataforma ciudadana
            para levantar y dar seguimiento a reportes de servicios públicos.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-lima-400">
            Enlaces
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link href="/reportar" className="hover:text-ambar">Crear reporte</Link></li>
            <li><Link href="/seguimiento" className="hover:text-ambar">Consultar folio</Link></li>
            <li><Link href="/ayuda" className="hover:text-ambar">Preguntas frecuentes</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-lima-400">
            Contacto
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>Palacio Municipal, Sotuta, Yuc.</li>
            <li>Atención: Lun a Vie, 8:00 – 15:00 h</li>
            <li>Tel. 999 264 9111</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        #JuntosSigamosAvanzando · © {new Date().getFullYear()} Ayuntamiento de Sotuta
      </div>
    </footer>
  );
}
