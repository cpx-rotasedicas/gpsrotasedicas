import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(pct);
      setVisible(docHeight > 32);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Trilho fixo na lateral direita — mais grosso em mobile */}
      <div
        className="fixed right-0 top-0 z-[9999] h-full w-2 bg-muted/80 backdrop-blur-sm sm:w-3.5"
        aria-hidden="true"
      >
        {/* Barra de progresso com brilho e pulso */}
        <div
          className="w-full bg-gradient-to-b from-accent via-primary to-accent shadow-[0_0_14px_rgba(255,149,0,0.8)]"
          style={{ height: `${progress}%`, transition: "height 0.1s ease-out" }}
        />
      </div>

      {/* Indicador flutuante: seta + percentual */}
      <div
        className="fixed right-2 top-1/2 z-[9999] flex -translate-y-1/2 flex-col items-center gap-0.5 sm:right-3"
        aria-hidden="true"
      >
        <ChevronDown className="h-4 w-4 animate-bounce text-accent sm:h-5 sm:w-5" />
        <div className="rounded-full bg-primary px-2 py-1 text-[10px] font-bold text-primary-foreground shadow-lg ring-2 ring-accent/40 sm:text-xs">
          {Math.round(progress)}%
        </div>
      </div>
    </>
  );
}
