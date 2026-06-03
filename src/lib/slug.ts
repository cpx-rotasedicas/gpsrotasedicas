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
