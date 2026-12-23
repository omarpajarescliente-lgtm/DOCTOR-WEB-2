#!/usr/bin/env node
/**
 * Descarga las fotos reales del consultorio (hospedadas temporalmente en un
 * sitio de recursos) y las guarda como JPEG en public/images/blog/ antes del
 * build. Vite copia public/ → dist/, así que las imágenes quedan servidas por
 * el propio dominio (www.dromarpajares.com/images/blog/...).
 *
 * ¿Por qué así? La herramienta de publicación disponible para este repositorio
 * solo permite escribir archivos de texto; los binarios se incorporan en
 * tiempo de build. El script es idempotente y tolerante a fallos: si una
 * imagen ya existe y es un JPEG válido no se vuelve a descargar, y si la
 * fuente no está disponible el build continúa (el sitio usa sus respaldos
 * visuales habituales).
 *
 * Variables de entorno:
 *   BLOG_IMAGES_SOURCE — URL base de las imágenes (por defecto el sitio de
 *                        recursos desplegado para este proyecto).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_BASE =
  process.env.BLOG_IMAGES_SOURCE || 'https://dromar-blog-fotos-dhdg.zai-ai.site/images/blog';
const OUT_DIR = 'public/images/blog';

const IMAGES = [
  'prp-rodilla-evaluacion-ecografica.jpg',
  'centrifugado-plasma-rico-en-plaquetas.jpg',
  'infiltracion-rodilla-prp-ecoguiada.jpg',
  'sala-procedimientos-ecografia.jpg',
  'modelo-columna-lumbar-hernia-discal.jpg',
  'campana-flujo-laminar-prp.jpg',
  'autor-dr-omar-pajares.jpg',
];

const isJpeg = (buf) => buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;

mkdirSync(OUT_DIR, { recursive: true });

let ok = 0;
for (const name of IMAGES) {
  const dest = join(OUT_DIR, name);
  if (existsSync(dest)) {
    const current = readFileSync(dest);
    if (isJpeg(current)) {
      console.log(`[blog-images] ya existe: ${name}`);
      ok++;
      continue;
    }
  }
  try {
    const res = await fetch(`${SOURCE_BASE}/${name}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (!isJpeg(buf)) throw new Error('la respuesta no es un JPEG válido');
    writeFileSync(dest, buf);
    console.log(`[blog-images] descargada: ${name} (${Math.round(buf.length / 1024)} KB)`);
    ok++;
  } catch (err) {
    console.warn(`[blog-images] AVISO: no se pudo obtener ${name}: ${err.message}`);
  }
}
console.log(`[blog-images] ${ok}/${IMAGES.length} imágenes listas en ${OUT_DIR}`);
