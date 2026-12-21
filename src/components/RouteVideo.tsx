import { useRef, useState } from "react";
import { Maximize, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

type WebKitVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

export function RouteVideo({
  videoUrl,
  youtubeId,
  title,
}: {
  videoUrl: string | null;
  youtubeId: string | null;
  title: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<WebKitVideo>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const [showExpanded, setShowExpanded] = useState(false);

  async function openFullscreen() {
    const target = video.current ?? frame.current;
    try {
      if (document.fullscreenEnabled && target?.requestFullscreen) {
        await target.requestFullscreen();
        return;
      }
    } catch {
      // Some browsers only allow fullscreen through the native video player.
    }

    if (video.current) {
      if (video.current.webkitEnterFullscreen) {
        try {
          video.current.webkitEnterFullscreen();
          return;
        } catch {
          if (!video.current.readyState) {
            toast.info("Aguarde o vídeo carregar e tente de novo.");
            return;
          }
        }
      }
      toast.info("Use o ícone de tela cheia nos controles do vídeo neste navegador.");
    } else if (youtubeId) {
      // iPhone and embedded browsers may disallow fullscreen on an iframe container.
      setShowExpanded(true);
    }
  }

  if (!videoUrl && !youtubeId) return null;

  const youtubePlayer = (className: string) => (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
      title={`Vídeo da rota ${title}`}
      className={className}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );

  return (
    <div className="mb-6">
      <div className="mb-2 flex justify-end">
        <Button
          ref={expand}
          type="button"
          variant="outline"
          className="h-11 border-sky-600/40 text-sky-700 hover:bg-sky-600/10 hover:text-sky-700"
          onClick={openFullscreen}
        >
          <Maximize aria-hidden="true" /> Ver em tela cheia
        </Button>
      </div>
      <div
        ref={frame}
        className="overflow-hidden rounded-xl border border-border bg-black fullscreen:flex fullscreen:items-center fullscreen:rounded-none fullscreen:border-0"
      >
        {videoUrl ? (
          <video
            ref={video}
            src={videoUrl}
            controls
            playsInline
            preload="metadata"
            className="block aspect-video w-full object-contain"
          />
        ) : showExpanded ? (
          <div className="aspect-video" />
        ) : (
          youtubePlayer("block aspect-video max-h-full w-full")
        )}
      </div>
      {!videoUrl && (
        <Dialog open={showExpanded} onOpenChange={setShowExpanded}>
          <DialogContent
            aria-describedby={undefined}
            className="flex h-dvh w-screen max-w-none flex-col justify-center rounded-none border-0 bg-black p-0 sm:rounded-none [&>button:last-child]:hidden"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              expand.current?.focus();
            }}
          >
            <DialogTitle className="sr-only">Vídeo da rota {title}</DialogTitle>
            <Button
              type="button"
              variant="outline"
              className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-10 h-11"
              onClick={() => setShowExpanded(false)}
            >
              <X aria-hidden="true" /> Fechar vídeo
            </Button>
            {youtubePlayer("block aspect-video max-h-full w-full")}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
