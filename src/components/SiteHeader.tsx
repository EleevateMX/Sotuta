"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/reportar", label: "Reportar" },
  { href: "/seguimiento", label: "Mis reportes" },
  { href: "/ayuda", label: "Ayuda" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" aria-label="Inicio — Sotuta Reporta">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-verde-50 text-verde"
                    : "text-verde/70 hover:bg-hueso hover:text-verde"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/reportar" className="btn-primary ml-2">
            Crear reporte
          </Link>
        </nav>

        <button
          className="rounded-lg p-2 text-verde md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-black/5 bg-white px-4 py-2 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-semibold text-verde hover:bg-hueso"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/reportar"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            Crear reporte
          </Link>
        </nav>
      )}
    </header>
  );
}
