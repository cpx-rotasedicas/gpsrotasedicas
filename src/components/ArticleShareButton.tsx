import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { articleWhatsAppShareUrl } from "@/lib/articleShare";

export function ArticleShareButton({ slug, title }: { slug: string; title: string }) {
  return (
    <Button
      asChild
      variant="outline"
      className="mt-5 border-green-600/40 text-green-700 hover:bg-green-600/10 hover:text-green-700"
    >
      <a href={articleWhatsAppShareUrl(slug, title)} target="_blank" rel="noopener noreferrer">
        <Share2 className="h-4 w-4" aria-hidden="true" /> Compartilhar no WhatsApp
      </a>
    </Button>
  );
}
