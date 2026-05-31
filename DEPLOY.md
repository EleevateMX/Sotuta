# 🚀 Guía de despliegue — Sotuta Reporta en Vercel

Paso a paso para publicar la plataforma. Tiempo aproximado: **10–15 minutos**.
No necesitas saber programar: solo seguir los pasos y copiar/pegar URLs.

---

## 0. Requisitos previos

- Una cuenta de **GitHub** (donde vive el repo `EleevateMX/Sotuta`).
- Una cuenta de **Vercel** → crea una gratis en <https://vercel.com> usando
  "Continue with GitHub" (así queda conectada al repositorio).

---

## 1. Crear la base de datos PostgreSQL

Elige **una** de estas opciones (ambas tienen plan gratuito):

### Opción A — Vercel Postgres (la más sencilla)

1. Entra a <https://vercel.com/dashboard> → pestaña **Storage**.
2. **Create Database → Postgres** → ponle nombre `sotuta-db` → región
   **Washington D.C. (iad1)** → **Create**.
3. Cuando se cree, abre la pestaña **`.env.local`** de esa base de datos.
   Verás varias variables; las que usaremos son:
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`

   👉 Déjalas a la mano (las copiarás en el paso 3).

### Opción B — Neon (alternativa gratuita)

1. Crea cuenta en <https://neon.tech> → **New Project** → nombre `sotuta`.
2. En **Connection Details** copia el **Connection string**. Te dará dos:
   - Uno **Pooled connection** (incluye `-pooler` en el host) → será `DATABASE_URL`.
   - Uno **directo** (sin `-pooler`) → será `DIRECT_URL`.
3. Asegúrate de que termine en `?sslmode=require`.

---

## 2. Importar el proyecto en Vercel

1. Ve a <https://vercel.com/new>.
2. En **Import Git Repository**, busca y selecciona **`EleevateMX/Sotuta`**
   → botón **Import**.
3. Vercel detecta **Next.js** automáticamente. **No cambies** Build Command ni
   Output Directory (el repo ya trae `vercel.json` con todo configurado).
4. **Branch a desplegar**:
   - Para una **vista previa**: elige la rama `claude/epic-knuth-VGvnF`.
   - Para **producción**: primero haz *merge* del Pull Request #1 a `main`
     (ver paso 6) y deja `main`.
5. **No hagas Deploy todavía** → primero configura las variables (paso 3).

---

## 3. Configurar las variables de entorno

En la pantalla de importación (o luego en **Project → Settings → Environment
Variables**), agrega estas **tres** variables:

| Name           | Value                                                              |
| -------------- | ------------------------------------------------------------------ |
| `DATABASE_URL` | La URL **con pooling** (Vercel: `POSTGRES_PRISMA_URL` · Neon: la `-pooler`) |
| `DIRECT_URL`   | La URL **directa** (Vercel: `POSTGRES_URL_NON_POOLING` · Neon: la directa) |
| `ADMIN_KEY`    | Una clave secreta tuya, p.ej. `Sotuta-2027-#claves`                |

> Marca las 3 para los entornos **Production, Preview y Development**.
> Si usaste **Opción A** y conectaste la base a este mismo proyecto, las
> `POSTGRES_*` ya aparecen solas; solo agrega `DATABASE_URL`, `DIRECT_URL`
> (apuntando a esas) y `ADMIN_KEY`.

---

## 4. Desplegar

1. Pulsa **Deploy**.
2. Vercel ejecutará automáticamente:
   `prisma generate && prisma migrate deploy && next build`.
   Esto **crea las tablas** en tu base de datos en el primer despliegue.
3. Al terminar verás **"Congratulations"** y un botón **Visit**.
   ¡Tu sitio ya está en línea! (URL tipo `https://sotuta.vercel.app`).

---

## 5. (Opcional) Cargar reportes de ejemplo

Para ver la plataforma con datos de muestra:

1. En tu computadora, clona el repo y crea un archivo `.env` con la misma
   `DATABASE_URL` y `DIRECT_URL` de Vercel.
2. Ejecuta:
   ```bash
   npm install
   npm run db:seed
   ```
3. Recarga el sitio: ya verás reportes de ejemplo en `/admin`
   (clave = tu `ADMIN_KEY`).

---

## 6. Pasar a producción (merge del PR)

Mientras revisas la vista previa, el código vive en la rama
`claude/epic-knuth-VGvnF`. Para hacerlo oficial:

1. Abre el **Pull Request #1**: <https://github.com/EleevateMX/Sotuta/pull/1>
2. Pulsa **Merge pull request** → **Confirm merge**.
3. Vercel desplegará `main` automáticamente como **producción**.

---

## 7. Probar que todo funciona

- **/** → inicio con catálogo y reporte exprés.
- **/reportar/baches** → crea un reporte (prueba el mapa y la foto). Te dará un
  folio `SOT-2026-XXXXXX`.
- **/seguimiento?folio=…** → consulta ese folio.
- **/admin** → entra con tu `ADMIN_KEY` y cambia el estatus de un reporte.

---

## 🌐 Dominio propio (opcional)

En **Project → Settings → Domains** puedes conectar un dominio como
`reporta.sotuta.gob.mx`. Vercel te indica qué registros DNS agregar.

## 🆘 Si algo falla

- **El build falla en `prisma migrate deploy`** → revisa que `DIRECT_URL` sea
  la conexión **directa** (sin `-pooler`) y que incluya `sslmode=require`.
- **"Can't reach database"** en runtime → revisa que `DATABASE_URL` sea la
  **pooled** y esté en el entorno correcto (Production/Preview).
- **El mapa se ve gris** → es la red; en producción los tiles de OpenStreetMap
  cargan normalmente.
- **No entro a `/admin`** → la clave es exactamente el valor de `ADMIN_KEY`.
