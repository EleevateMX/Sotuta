/**
 * Isotipo del Ayuntamiento de Sotuta recreado en SVG: el aro ámbar y el
 * Arco de Sotuta. Permite usar la marca a cualquier tamaño sin pixelado.
 * (Para piezas oficiales puede sustituirse por el PNG en /public.)
 */
export function Isotipo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Arco de Sotuta"
    >
      {/* Aro ámbar abierto */}
      <path
        d="M50 8 a42 42 0 1 1 -22 7"
        fill="none"
        stroke="#F49C1B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Cuerpo del arco */}
      <g>
        {/* torre izquierda (sombra ladrillo) */}
        <rect x="30" y="36" width="13" height="42" fill="#C2762A" />
        {/* cuerpo principal y entablamento */}
        <rect x="30" y="36" width="40" height="9" fill="#F49C1B" />
        <rect x="43" y="45" width="27" height="33" fill="#F49C1B" />
        {/* balaustrada */}
        <rect x="44" y="38" width="25" height="4" fill="#fff" opacity="0.85" />
        {/* vano del arco */}
        <path d="M50 78 v-18 a8 8 0 0 1 16 0 v18 z" fill="#F2F3F1" />
      </g>
    </svg>
  );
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
