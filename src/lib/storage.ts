import { writeFile, mkdir } from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

/**
 * Persiste una imagen recibida como data URL (base64) y devuelve un valor
 * utilizable como `src` de <img>.
 *
 * - En entornos con filesystem de escritura (desarrollo / servidor propio)
 *   guarda el archivo en /public/uploads y devuelve la ruta pública.
 * - En serverless (p.ej. Vercel, filesystem de solo lectura) cae de vuelta a
 *   devolver el propio data URL para almacenarlo en la base de datos, de modo
 *   que la foto siga funcionando sin almacenamiento externo.
 *
 * Devuelve `null` solo si el contenido no es una imagen válida o excede 5 MB.
 */
export async function guardarFoto(
  dataUrl: string,
  folio: string
): Promise<string | null> {
  const match = /^data:(image\/\w+);base64,(.+)$/s.exec(dataUrl);
  if (!match) return null;
  const [, mime, b64] = match;
  const ext = EXT[mime] ?? "img";
  const buffer = Buffer.from(b64, "base64");
  if (buffer.byteLength > 5 * 1024 * 1024) return null;

  try {
    await mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${folio}.${ext}`;
    await writeFile(path.join(UPLOAD_DIR, filename), buffer);
    return `/uploads/${filename}`;
  } catch {
    // Filesystem de solo lectura (serverless): guardamos la imagen en la BD.
    return dataUrl;
  }
}
