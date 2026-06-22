import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  value: number; // 0-5 (can be fractional for display)
  onChange?: (v: number) => void;
  size?: "sm" | "md" | "lg";
  readOnly?: boolean;
  showValue?: boolean;
  className?: string;
};

const SIZE_CLASS = {
  sm: "h-3.5 w-3.5",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function StarRating({
  value,
  onChange,
  size = "md",
  readOnly = false,
  showValue = false,
  className,
}: StarRatingProps) {
  const interactive = !readOnly && !!onChange;
  const sizeCls = SIZE_CLASS[size];

  return (
    <div className={cn("inline-flex items-center gap-0.5", className)}>
      {[1, 2, 3, 4, 5].map((n) => {
        // Fractional fill for display
        const fill = Math.max(0, Math.min(1, value - (n - 1)));
        const isFull = fill >= 0.999;
        const isPartial = fill > 0 && fill < 0.999;
        const StarEl = (
          <span className="relative inline-block leading-none">
            <Star className={cn(sizeCls, "text-muted-foreground/40")} />
            {(isFull || isPartial) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star className={cn(sizeCls, "fill-yellow-400 text-yellow-400")} />
              </span>
            )}
          </span>
        );
        return interactive ? (
          <button
            key={n}
            type="button"
            onClick={() => onChange?.(n === value ? 0 : n)}
            className="cursor-pointer rounded p-0.5 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`${n} estrela${n > 1 ? "s" : ""}`}
          >
            {StarEl}
          </button>
        ) : (
          <span key={n}>{StarEl}</span>
        );
      })}
      {showValue && value > 0 && (
        <span className="ml-1 text-xs font-semibold text-muted-foreground">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
}
