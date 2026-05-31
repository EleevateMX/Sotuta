# Sotuta Reporta

Plataforma de **reportes ciudadanos** del Ayuntamiento de Sotuta, Yucatán
(2024-2027), inspirada en el modelo de **Mérida Móvil / Reporta en línea** del
Ayuntamiento de Mérida, adaptada a la línea gráfica e identidad de Sotuta.

> _Juntos Sigamos Avanzando._

---

## ✨ Qué hace

- **Catálogo de reportes** por categoría (baches, alumbrado, basura, agua y
  drenaje, parques, limpieza, seguridad, otros).
- **Reporte exprés**: accesos directos a lo más reportado desde el inicio.
- **Levantar un reporte** con asunto, descripción, localidad, dirección,
  **ubicación en mapa interactivo** (Leaflet + OpenStreetMap, sin API key:
  toca el mapa o usa tu GPS) y **foto** (cámara o galería), sin registrarse.
- **Folio único** (`SOT-2026-XXXXXX`) y **seguimiento por estatus** con línea de
  tiempo (Recibido → En proceso → Atendido → Cerrado).
- **Panel de administración** para que el personal del Ayuntamiento gestione y
  actualice el estatus de los reportes.
- **PWA**: instalable en el celular como una app (manifest + tema de color).

## 🧱 Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** con el sistema de marca de Sotuta
- **Prisma** + **SQLite** (cambiable a Postgres para producción)
- **Leaflet** + **OpenStreetMap** para los mapas (sin clave de API)

### Logotipo

El isotipo se renderiza en **SVG** (`src/components/Logo.tsx`), escalable y
nítido a cualquier tamaño. Para usar el **PNG oficial**, coloca el archivo en
`public/logo-sotuta.png` y usa el componente `<LogoImagen />` ya incluido.

## 🚀 Puesta en marcha

```bash
npm install            # instala dependencias (genera el cliente Prisma)
npm run db:push        # crea la base de datos SQLite (dev.db)
npm run db:seed        # (opcional) carga reportes de ejemplo
npm run dev            # http://localhost:3000
```

Para producción:

```bash
npm run build && npm run start
```

### Variables de entorno (`.env`)

| Variable       | Descripción                                        |
| -------------- | -------------------------------------------------- |
| `DATABASE_URL` | Conexión a la BD. Por defecto SQLite (`file:./dev.db`). |
| `ADMIN_KEY`    | Clave del panel `/admin`. **Cámbiala en producción.** |

## 🗺️ Rutas

| Ruta                     | Descripción                                   |
| ------------------------ | --------------------------------------------- |
| `/`                      | Inicio: hero, reporte exprés y catálogo       |
| `/reportar`              | Catálogo completo de categorías               |
| `/reportar/[categoria]`  | Formulario de reporte                         |
| `/seguimiento`           | Consulta de reporte por folio                 |
| `/ayuda`                 | Preguntas frecuentes                          |
| `/admin`                 | Panel de gestión (requiere `ADMIN_KEY`)       |

### API

| Método  | Endpoint                | Uso                                   |
| ------- | ----------------------- | ------------------------------------- |
| `POST`  | `/api/reportes`         | Crear reporte → devuelve folio        |
| `GET`   | `/api/reportes`         | Listar (admin, header `x-admin-key`)  |
| `GET`   | `/api/reportes/:folio`  | Consultar reporte por folio (público) |
| `PATCH` | `/api/reportes/:folio`  | Actualizar estatus (admin)            |

## 🎨 Identidad de marca

Ver [`DISENO.md`](./DISENO.md) para el sistema de marca completo (colores,
tipografía, componentes) y la investigación del modelo de Mérida Móvil que
sirvió de base.

## 📌 Notas de producción

- En **SQLite** la BD vive en un archivo (`prisma/dev.db`). Para un despliegue
  con varios usuarios, cambia el `provider` en `prisma/schema.prisma` a
  `postgresql` y ajusta `DATABASE_URL`.
- Las fotos se guardan en `/public/uploads`. En hosting serverless (p.ej.
  Vercel) este directorio no es persistente; usa almacenamiento de objetos
  (S3/Supabase Storage/Cloudinary) ajustando `src/lib/storage.ts`.
