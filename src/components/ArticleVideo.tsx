import { useState } from "react";
import { Play } from "lucide-react";
import type { Post } from "@/data/posts";

export function ArticleVideo({ video }: { video: NonNullable<Post["video"]> }) {
  const [active, setActive] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`;
  return (
    <section className="mb-8" aria-labelledby="article-video-title">
      <h2 id="article-video-title" className="mb-2 text-xl font-bold">
        Vídeo: {video.title}
      </h2>
      <p className="mb-4 text-muted-foreground">{video.description}</p>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        {active ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            title={video.title}
            className="absolute inset-0 h-full w-full border-0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="group absolute inset-0 grid w-full cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            aria-label={`Reproduzir: ${video.title}`}
            onClick={() => setActive(true)}
          >
            <img
              src={video.poster}
              alt=""
              loading="lazy"
              width={1280}
              height={720}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="relative grid h-12 w-[72px] place-items-center rounded-xl bg-[#df1915] text-white shadow-md transition-colors group-hover:bg-red-700">
              <Play aria-hidden="true" className="h-6 w-6 fill-current stroke-0" />
            </span>
          </button>
        )}
      </div>
      <a
        className="mt-3 inline-flex font-medium text-primary underline underline-offset-4"
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Assistir no YouTube
      </a>
    </section>
  );
}
