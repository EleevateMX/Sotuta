import Link from "next/link";
import { Isotipo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <Isotipo className="h-20 w-20 opacity-80" />
      <h1 className="mt-6 text-3xl">Página no encontrada</h1>
      <p className="mt-2 text-verde/60">
        La página que buscas no existe o fue movida.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Volver al inicio
      </Link>
    </div>
  );
}
