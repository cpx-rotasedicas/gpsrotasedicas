import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import type { Post } from "@/data/posts";
import { Badge } from "@/components/ui/badge";

export function PostCard({ post }: { post: Post }) {
  const Icon = post.icon;
  return (
    <Link
      to="/dicas/$slug"
      params={{ slug: post.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-elegant)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          src={post.image}
          alt={post.imageAlt ?? post.title}
          loading="lazy"
          width={1280}
          height={720}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge variant="outline" className="absolute right-3 top-3 bg-background/90 text-[10px] uppercase tracking-wider backdrop-blur">
          {post.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6">
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70 text-primary-foreground">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <h2 className="mt-4 text-base font-bold text-foreground">{post.title}</h2>
      <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{post.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" /> {post.readingTime}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:gap-2 transition-all">
          Ler artigo <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
      </div>
    </Link>
  );
}
