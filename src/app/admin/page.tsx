import { AdminPanel } from "@/components/AdminPanel";

export const metadata = {
  title: "Administración · Sotuta Reporta",
  robots: { index: false },
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl">Panel de reportes</h1>
      <p className="mt-2 text-verde/60">
        Acceso para personal del Ayuntamiento. Gestiona y actualiza el estatus
        de los reportes ciudadanos.
      </p>
      <AdminPanel />
    </div>
  );
}
