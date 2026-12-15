import { absoluteUrl } from "@/lib/seo";

export function articleShareUrl(slug: string) {
  return absoluteUrl(`/dicas/${encodeURIComponent(slug)}`);
}

export function articleWhatsAppShareUrl(slug: string, title: string) {
  const url = new URL("https://wa.me/");
  url.searchParams.set("text", `${title}\n${articleShareUrl(slug)}`);
  return url.toString();
}
