export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
}

export function uniqueSlug(text: string): string {
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${slugify(text) || "rota"}-${suffix}`;
}

/** Data do rolé extraída do slug (passeio-de-moto-DDMMYYYY-xxxxx). O slug não muda
 *  quando o título é editado, então a data sobrevive a renomeações. */
export function rideDateFromSlug(slug: string): string | null {
  const m = slug.match(/(\d{2})(\d{2})(\d{4})/);
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return `${m[1]}/${m[2]}/${m[3]}`;
}
