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
 * Guarda una imagen recibida como data URL (base64) en /public/uploads y
 * devuelve la ruta pública. Si el guardado falla (p.ej. filesystem de solo
 * lectura en serverless), devuelve null sin romper el reporte.
 */
export async function guardarFoto(
  dataUrl: string,
  folio: string
): Promise<string | null> {
  try {
    const match = /^data:(image\/\w+);base64,(.+)$/s.exec(dataUrl);
    if (!match) return null;
    const [, mime, b64] = match;
    const ext = EXT[mime] ?? "img";
    const buffer = Buffer.from(b64, "base64");
    if (buffer.byteLength > 5 * 1024 * 1024) return null;

    await mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${folio}.${ext}`;
    await writeFile(path.join(UPLOAD_DIR, filename), buffer);
    return `/uploads/${filename}`;
  } catch {
    return null;
  }
}
