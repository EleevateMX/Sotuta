import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ESTATUS } from "@/lib/categorias";

export const runtime = "nodejs";

// GET /api/reportes/:folio — consulta pública por folio
export async function GET(
  _req: Request,
  { params }: { params: { folio: string } }
) {
  const reporte = await prisma.reporte.findUnique({
    where: { folio: params.folio.toUpperCase() },
    include: { historial: { orderBy: { createdAt: "asc" } } },
  });

  if (!reporte) {
    return NextResponse.json(
      { error: "No encontramos un reporte con ese folio." },
      { status: 404 }
    );
  }
  return NextResponse.json({ reporte });
}

// PATCH /api/reportes/:folio — actualiza estatus (panel de administración)
export async function PATCH(
  req: Request,
  { params }: { params: { folio: string } }
) {
  if (req.headers.get("x-admin-key") !== process.env.ADMIN_KEY) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const estatus = String(body.estatus || "");
  const nota = body.nota ? String(body.nota) : null;
  const prioridad = body.prioridad ? String(body.prioridad) : undefined;

  if (!(estatus in ESTATUS)) {
    return NextResponse.json({ error: "Estatus no válido." }, { status: 400 });
  }

  const reporte = await prisma.reporte.findUnique({
    where: { folio: params.folio.toUpperCase() },
  });
  if (!reporte) {
    return NextResponse.json({ error: "Reporte no encontrado." }, { status: 404 });
  }

  const actualizado = await prisma.reporte.update({
    where: { id: reporte.id },
    data: {
      estatus,
      ...(prioridad ? { prioridad } : {}),
      historial: { create: { estatus, nota } },
    },
    include: { historial: { orderBy: { createdAt: "asc" } } },
  });

  return NextResponse.json({ reporte: actualizado });
}
