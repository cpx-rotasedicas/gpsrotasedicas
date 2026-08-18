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
    <div
      className="fixed bottom-5 right-1.5 top-24 z-[9999] w-3.5 rounded-full border-2 border-accent bg-primary/25 shadow-[0_0_0_2px_var(--background),0_0_16px_var(--accent)] backdrop-blur-sm sm:right-2 sm:w-3"
      aria-hidden="true"
    >
      <div
        className="absolute inset-x-0 h-16 rounded-full border border-primary-foreground/70 bg-gradient-to-b from-accent via-primary to-accent shadow-lg transition-[top,transform] duration-100 ease-out motion-reduce:transition-none"
        style={{
          top: `${progress}%`,
          transform: `translateY(-${progress}%)`,
        }}
      >
        <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-primary px-2 py-1 text-[11px] font-bold text-primary-foreground shadow-lg ring-2 ring-accent sm:right-5 sm:text-xs">
          {progress < 99 ? (
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-accent motion-reduce:animate-none" />
          ) : null}
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
