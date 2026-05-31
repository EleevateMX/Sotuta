-- CreateTable
CREATE TABLE "Reporte" (
    "id" TEXT NOT NULL,
    "folio" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "localidad" TEXT NOT NULL,
    "direccion" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "nombre" TEXT,
    "telefono" TEXT,
    "fotoUrl" TEXT,
    "estatus" TEXT NOT NULL DEFAULT 'recibido',
    "prioridad" TEXT NOT NULL DEFAULT 'media',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Reporte_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Seguimiento" (
    "id" TEXT NOT NULL,
    "reporteId" TEXT NOT NULL,
    "estatus" TEXT NOT NULL,
    "nota" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Seguimiento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Reporte_folio_key" ON "Reporte"("folio");

-- CreateIndex
CREATE INDEX "Reporte_categoria_idx" ON "Reporte"("categoria");

-- CreateIndex
CREATE INDEX "Reporte_estatus_idx" ON "Reporte"("estatus");

-- CreateIndex
CREATE INDEX "Seguimiento_reporteId_idx" ON "Seguimiento"("reporteId");

-- AddForeignKey
ALTER TABLE "Seguimiento" ADD CONSTRAINT "Seguimiento_reporteId_fkey" FOREIGN KEY ("reporteId") REFERENCES "Reporte"("id") ON DELETE CASCADE ON UPDATE CASCADE;

