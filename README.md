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

## 🚀 Puesta en marcha (local)

Requiere una base de datos **PostgreSQL** (local, o un proyecto gratuito en
Neon/Supabase/Vercel Postgres).

```bash
cp .env.example .env   # y completa DATABASE_URL, DIRECT_URL y ADMIN_KEY
npm install            # instala dependencias (genera el cliente Prisma)
npm run db:migrate     # aplica las migraciones a la BD
npm run db:seed        # (opcional) carga reportes de ejemplo
npm run dev            # http://localhost:3000
```

### Variables de entorno

| Variable       | Descripción                                              |
| -------------- | -------------------------------------------------------- |
| `DATABASE_URL` | Conexión PostgreSQL **con pooling** (runtime de la app). |
| `DIRECT_URL`   | Conexión PostgreSQL **directa** (migraciones).           |
| `ADMIN_KEY`    | Clave del panel `/admin`. **Cámbiala en producción.**    |

## ▲ Despliegue en Vercel

1. **Importa el repositorio** en Vercel (detecta Next.js automáticamente).
2. **Crea una base de datos Postgres** (Vercel Storage → Postgres, o Neon/Supabase).
3. **Configura las variables de entorno** del proyecto:
   - `DATABASE_URL` → URL con pooling (en Vercel Postgres: `POSTGRES_PRISMA_URL`)
   - `DIRECT_URL` → URL directa (en Vercel Postgres: `POSTGRES_URL_NON_POOLING`)
   - `ADMIN_KEY` → una clave segura
4. **Deploy.** El build (`vercel.json`) ejecuta automáticamente
   `prisma generate && prisma migrate deploy && next build`, así que las tablas
   se crean en el primer despliegue.
5. (Opcional) Carga datos de ejemplo: `npm run db:seed` apuntando a la BD de Vercel.

> Las fotos se guardan como data URL en la BD cuando el filesystem es de solo
> lectura (serverless). Para volúmenes grandes, conviene mover las fotos a
> almacenamiento de objetos (Vercel Blob / S3 / Cloudinary) en `src/lib/storage.ts`.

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

- **Autenticación del panel**: hoy el acceso a `/admin` usa una clave simple
  (`ADMIN_KEY`). Para producción conviene roles y autenticación real.
- **Fotos**: se guardan en `/public/uploads` si el filesystem permite escritura
  (servidor propio) o como data URL en la BD en serverless. Para volúmenes
  grandes, usa almacenamiento de objetos (Vercel Blob / S3 / Cloudinary) en
  `src/lib/storage.ts`.
- **Notificaciones**: se puede avisar al ciudadano (SMS/WhatsApp/correo) al
  cambiar el estatus de su reporte.
