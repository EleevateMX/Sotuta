# Sistema de marca — Sotuta Reporta

Documento de diseño e investigación que sustenta la adaptación de la plataforma
de reportes (modelo **Mérida Móvil**) a la identidad del **Ayuntamiento de
Sotuta, Yucatán 2024-2027**.

---

## 1. Investigación: el modelo de Mérida

Referencias analizadas:

- **Reporta en línea / Con tu reporte hacemos mejor a Mérida** —
  <https://merida.gob.mx/reporta/> y <https://merida.gob.mx/reportaenlinea>
- **App Mérida Móvil** —
  [Google Play](https://play.google.com/store/apps/details?id=app.meridamovil.com) ·
  [App Store](https://apps.apple.com/mx/app/m%C3%A9rida-m%C3%B3vil/id1065129797)
- **Atención ciudadana** — <https://www.merida.gob.mx/atencionciudadana/>

### Funcionalidades clave del modelo Mérida (qué replicamos)

| Mérida Móvil                              | Sotuta Reporta                                   |
| ----------------------------------------- | ------------------------------------------------ |
| Reporte Express / Reportes rápidos        | **Reporte exprés** en el inicio + asuntos comunes |
| Catálogo de reportes                      | **Catálogo** de 8 categorías                     |
| Ubicación + foto/video                    | GPS del dispositivo + foto                       |
| Folio de seguimiento                      | Folio `SOT-AÑO-XXXXXX`                            |
| "Mis reportes" con estatus                | **Seguimiento** con línea de tiempo de estatus   |
| Reportes 24/7 sin trámite                 | Sin registro obligatorio                         |
| Ayuntatel (070) y canales de contacto     | Datos del Palacio Municipal en el pie            |

> Se omitieron, por alcance, módulos de Mérida no prioritarios para un
> municipio pequeño (bolsa de empleo, eventos culturales, trámites). La
> arquitectura permite añadirlos como nuevas secciones.

### Categorías del catálogo

Adaptadas del catálogo de Mérida (baches, alumbrado, recolección de basura,
desazolve/alcantarillas, árboles, malos olores, animales muertos, terrenos
baldíos…) a 8 grupos manejables para Sotuta y sus comisarías (Tabí, Zavala,
Tibolón): **Baches y calles, Alumbrado público, Recolección de basura, Agua y
drenaje, Parques y áreas verdes, Limpieza de vía pública, Seguridad y vialidad,
Otros y sugerencias.**

---

## 2. Paleta de color

Extraída del logotipo y de la línea gráfica oficial (flyers institucionales).

| Token Tailwind | Hex       | Uso                                             |
| -------------- | --------- | ----------------------------------------------- |
| `verde`        | `#0E5236` | Color institucional, texto del wordmark, fondos |
| `lima`         | `#2E9D4E` | Eslogan "Juntos Sigamos Avanzando", acentos      |
| `ambar`        | `#F49C1B` | Arco del logo, botón primario / CTA             |
| `ladrillo`     | `#C2762A` | Sombras del arco                                |
| `vino`         | `#7C1E2C` | Pie de los flyers, alertas/errores              |
| `hueso`        | `#F2F3F1` | Fondo gris claro institucional                  |

Jerarquía: **verde** = identidad y estructura; **ámbar** = acción (llamados a la
acción, "Crear reporte"); **lima** = confirmación y acentos.

## 3. Tipografía

- **Poppins** (400–800), cargada con `next/font`. Es una sans geométrica de
  trazo grueso muy cercana al wordmark "SOTUTA" del logotipo.
- Títulos en **ExtraBold** y `tracking-tight`; el eslogan en *itálica*
  reproduce "Juntos Sigamos Avanzando".

## 4. Componentes de marca

- **Isotipo SVG** (`src/components/Logo.tsx`): recreación vectorial del aro
  ámbar + el Arco de Sotuta, escalable sin pérdida. Sustituible por el PNG
  oficial en `/public` para piezas formales.
- **Botones**: `.btn-primary` (ámbar), `.btn-verde` (sólido institucional),
  `.btn-ghost` (contorno). Todos con esquinas tipo "pill".
- **Tarjetas** (`.card`) con sombra suave y barra de acento lateral por
  categoría.
- **`.hero-pattern`**: degradado verde institucional con destello ámbar, evoca
  el fondo curvo de los flyers.

## 5. Tono y voz

Cercano, claro y en español de México. Mensajes orientados a la acción
("Con tu reporte, mejoramos Sotuta") y cierre con el hashtag institucional
**#JuntosSigamosAvanzando**.

## 6. Pendientes / siguientes pasos sugeridos

1. ~~Conectar un **mapa** para seleccionar y visualizar la ubicación.~~ ✅
   Implementado con Leaflet + OpenStreetMap (sin API key).
2. Reemplazar el isotipo SVG por el **PNG/vector oficial** (slot ya listo:
   `public/logo-sotuta.png` + `<LogoImagen />`).
3. Notificaciones al ciudadano (SMS/WhatsApp/correo) al cambiar el estatus.
4. Migrar a **Postgres** y almacenamiento de objetos para las fotos en
   producción.
5. Roles y autenticación real en el panel de administración (hoy: clave simple).
