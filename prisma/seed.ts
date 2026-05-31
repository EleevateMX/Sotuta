import { PrismaClient } from "@prisma/client";
import { generarFolio } from "../src/lib/folio";

const prisma = new PrismaClient();

const EJEMPLOS = [
  {
    categoria: "baches",
    descripcion: "Bache a la vista — Bache grande frente a la escuela primaria.",
    localidad: "Sotuta",
    direccion: "Calle 24 x 19 y 21",
    estatus: "en_proceso",
  },
  {
    categoria: "alumbrado",
    descripcion: "Lámpara apagada de noche — Poste sin luz en la esquina del parque.",
    localidad: "Tabí",
    direccion: "Plaza principal",
    estatus: "atendido",
  },
  {
    categoria: "basura",
    descripcion: "No pasó el camión — Acumulación de basura desde hace 3 días.",
    localidad: "Zavala",
    direccion: "Calle 18",
    estatus: "recibido",
  },
  {
    categoria: "agua-drenaje",
    descripcion: "Fuga de agua — Fuga en la tubería de la calle principal.",
    localidad: "Tibolón",
    direccion: "Entrada de la comisaría",
    estatus: "recibido",
  },
];

async function main() {
  for (const e of EJEMPLOS) {
    const folio = generarFolio();
    await prisma.reporte.create({
      data: {
        ...e,
        folio,
        historial: {
          create: [
            { estatus: "recibido", nota: "Reporte recibido por el ciudadano." },
            ...(e.estatus !== "recibido"
              ? [{ estatus: e.estatus, nota: "Actualizado por el Ayuntamiento." }]
              : []),
          ],
        },
      },
    });
    console.log(`Creado ${folio} (${e.categoria})`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
