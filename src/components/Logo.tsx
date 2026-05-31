/**
 * Isotipo del Ayuntamiento de Sotuta recreado en SVG: el aro ámbar con su
 * listón inferior y el Arco de Sotuta bicolor con balaustrada. Vectorial, se
 * usa a cualquier tamaño sin pixelado.
 *
 * Para piezas oficiales se puede sustituir por el PNG colocando el archivo en
 * /public/logo-sotuta.png y usando <LogoImagen /> (ver más abajo).
 */
export function Isotipo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Arco de Sotuta"
    >
      {/* Aro ámbar abierto con listón inferior (estilo del logo) */}
      <path
        d="M50 9 a41 41 0 1 1 -28 11"
        fill="none"
        stroke="#F49C1B"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M22 80 q14 16 40 8"
        fill="none"
        stroke="#F49C1B"
        strokeWidth="8.5"
        strokeLinecap="round"
        opacity="0.95"
      />

      {/* Arco de Sotuta */}
      <g>
        {/* torre/columna izquierda en tono ladrillo (profundidad) */}
        <rect x="29" y="34" width="12" height="46" fill="#C2762A" />
        <path d="M29 38 h12 M29 50 h12 M29 62 h12" stroke="#a8631f" strokeWidth="1" />
        {/* entablamento superior */}
        <rect x="29" y="34" width="42" height="10" rx="1" fill="#F49C1B" />
        {/* balaustrada */}
        <g fill="#ffffff" opacity="0.9">
          <rect x="43" y="36" width="2.5" height="6" />
          <rect x="48" y="36" width="2.5" height="6" />
          <rect x="53" y="36" width="2.5" height="6" />
          <rect x="58" y="36" width="2.5" height="6" />
          <rect x="63" y="36" width="2.5" height="6" />
        </g>
        {/* cuerpo derecho con el vano */}
        <rect x="43" y="44" width="28" height="36" fill="#F49C1B" />
        {/* vano del arco */}
        <path d="M50 80 v-19 a7.5 7.5 0 0 1 15 0 v19 z" fill="#F2F3F1" />
      </g>
    </svg>
  );
}

/**
 * Variante con la imagen oficial (PNG/SVG). Activa cuando exista el archivo
 * /public/logo-sotuta.png. Mientras tanto, usa <Isotipo /> como predeterminado.
 */
export function LogoImagen({ className = "h-11 w-auto" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo-sotuta.png" alt="Ayuntamiento de Sotuta" className={className} />;
}

/** Logotipo completo: isotipo + wordmark, en disposición horizontal. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Isotipo className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="leading-none">
        <span className="block text-xl font-extrabold tracking-tight text-verde">
          SOTUTA
        </span>
        {!compact && (
          <span className="block text-[10px] font-semibold italic text-lima">
            Juntos Sigamos Avanzando
          </span>
        )}
      </span>
    </span>
  );
}
