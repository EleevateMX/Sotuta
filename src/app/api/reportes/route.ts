import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generarFolio } from "@/lib/folio";
import { guardarFoto } from "@/lib/storage";
import { CATEGORIA_MAP } from "@/lib/categorias";

export const runtime = "nodejs";

// POST /api/reportes — crea un reporte ciudadano
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const categoria = String(body.categoria || "");
  const asunto = String(body.asunto || "").trim();
  const descripcion = String(body.descripcion || "").trim();
  const localidad = String(body.localidad || "").trim();

  if (!CATEGORIA_MAP[categoria]) {
    return NextResponse.json({ error: "Categoría no válida." }, { status: 400 });
  }
  if (descripcion.length < 5) {
    return NextResponse.json(
      { error: "Describe el problema con un poco más de detalle." },
      { status: 400 }
    );
  }
  if (!localidad) {
    return NextResponse.json({ error: "Indica la localidad." }, { status: 400 });
  }

  const folio = generarFolio();

  let fotoUrl: string | null = null;
  if (typeof body.foto === "string" && body.foto.startsWith("data:image")) {
    fotoUrl = await guardarFoto(body.foto, folio);
  }

  const descripcionFinal = asunto ? `${asunto} — ${descripcion}` : descripcion;

  const reporte = await prisma.reporte.create({
    data: {
      folio,
      categoria,
      descripcion: descripcionFinal,
      localidad,
      direccion: body.direccion ? String(body.direccion).trim() : null,
      lat: typeof body.lat === "number" ? body.lat : null,
      lng: typeof body.lng === "number" ? body.lng : null,
      nombre: body.nombre ? String(body.nombre).trim() : null,
      telefono: body.telefono ? String(body.telefono).trim() : null,
      fotoUrl,
      historial: {
        create: { estatus: "recibido", nota: "Reporte recibido por el ciudadano." },
      },
    },
  });

  return NextResponse.json({ folio: reporte.folio, id: reporte.id }, { status: 201 });
}

// GET /api/reportes — listado (panel de administración)
export async function GET(req: Request) {
  if (req.headers.get("x-admin-key") !== process.env.ADMIN_KEY) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const estatus = searchParams.get("estatus");

  const reportes = await prisma.reporte.findMany({
    where: estatus ? { estatus } : undefined,
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return NextResponse.json({ reportes });
}
