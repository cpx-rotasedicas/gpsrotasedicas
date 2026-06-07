import { ArrowLeft, ArrowUp, Layers, Volume2, Plus, Minus, Menu } from "lucide-react";

/**
 * Mock Garmin-style GPS device. Pure SVG/CSS animation showing the
 * motorcycle following a magenta route on a satellite-style map.
 */
export function GpsDeviceMock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative w-[280px] rounded-[22px] border border-black/40 bg-black p-2 shadow-2xl md:w-[340px] ${className}`}
      style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)" }}
    >
      {/* Garmin brand chip */}
      <div className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] font-bold tracking-[0.2em] text-white/70">
        GARMIN
      </div>

      {/* Screen */}
      <div className="ml-3 overflow-hidden rounded-[10px] bg-[#1a2535]">
        {/* Top bar */}
        <div className="flex items-center gap-2 bg-[#3a3f47] px-2 py-1.5">
          <div className="rounded bg-[#2a2f37] px-1.5 py-0.5 text-[10px] font-semibold text-white">
            15<span className="text-[7px]">mi</span>
          </div>
          <ArrowLeft className="h-3 w-3 text-white" />
          <div className="flex-1 truncate rounded bg-[#5a8f3a] px-1.5 py-0.5 text-[10px] font-semibold text-white">
            Estrada da Serra
          </div>
        </div>

        {/* Map area */}
        <div className="relative h-[130px] overflow-hidden md:h-[160px]">
          {/* Satellite-ish base */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 40%, #4a6b3e 0%, #3a5a32 30%, #2d4a28 60%, #1f3520 100%)",
            }}
          />
          {/* Coast / water hint */}
          <div
            className="absolute right-0 top-0 h-full w-1/3"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #1e3a5f 60%, #16304f 100%)",
            }}
          />
          {/* Terrain shading */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-overlay"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(0,0,0,0.3) 0 2px, transparent 2px 8px)",
            }}
          />

          {/* Route */}
          <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            {/* Route shadow */}
            <path
              d="M 100 155 C 100 140, 80 130, 90 115 S 115 95, 110 80 S 95 65, 105 50 S 130 35, 120 20"
              fill="none"
              stroke="rgba(0,0,0,0.5)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Route line */}
            <path
              d="M 100 155 C 100 140, 80 130, 90 115 S 115 95, 110 80 S 95 65, 105 50 S 130 35, 120 20"
              fill="none"
              stroke="#e040fb"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="320"
              strokeDashoffset="0"
              style={{ filter: "drop-shadow(0 0 3px rgba(224,64,251,0.8))" }}
            />
            {/* Moving pulse along route */}
            <circle r="3" fill="#fff" stroke="#e040fb" strokeWidth="1.5">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M 100 155 C 100 140, 80 130, 90 115 S 115 95, 110 80 S 95 65, 105 50 S 130 35, 120 20"
              />
            </circle>
          </svg>

          {/* Motorcycle position marker (current location) */}
          <div
            className="absolute left-1/2 bottom-2 -translate-x-1/2"
            aria-hidden
          >
            <div className="relative flex h-6 w-6 items-center justify-center">
              <div className="absolute inset-0 animate-ping rounded-full bg-white/40" />
              <div className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-red-600 shadow-md">
                <ArrowUp className="h-2.5 w-2.5 text-white" strokeWidth={3} />
              </div>
            </div>
          </div>

          {/* Left control: zoom + speed limit */}
          <div className="absolute left-1.5 top-1.5 flex flex-col gap-1">
            <button className="flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-black shadow">
              <Plus className="h-3 w-3" />
            </button>
            <button className="flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-black shadow">
              <Minus className="h-3 w-3" />
            </button>
          </div>
          <div className="absolute left-1.5 bottom-1.5 flex h-7 w-7 flex-col items-center justify-center rounded border border-black bg-white text-[7px] font-bold leading-tight text-black">
            <span className="text-[5px]">LIMIT</span>
            <span className="text-[10px]">80</span>
          </div>

          {/* Right control stack */}
          <div className="absolute right-1.5 top-1.5 flex flex-col gap-1">
            <button className="flex h-5 w-5 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
              <ArrowUp className="h-3 w-3" />
            </button>
            <button className="flex h-5 w-5 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
              <Layers className="h-3 w-3" />
            </button>
            <button className="flex h-5 w-5 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
              <Volume2 className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Bottom dashboard */}
        <div className="grid grid-cols-[1fr_1.2fr_1fr_auto] items-center gap-1 bg-[#1a1d24] px-1.5 py-1.5 text-white">
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold leading-none">
              78<span className="ml-0.5 align-top text-[6px]">km/h</span>
            </span>
            <span className="text-[6px] text-white/60">Velocidade</span>
          </div>
          <div className="rounded bg-[#2a2f37] px-1 py-0.5 text-center text-[9px] font-semibold">
            BR-116
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold leading-none">
              15:42
            </span>
            <span className="text-[6px] text-white/60">Chegada</span>
          </div>
          <Menu className="h-3 w-3 text-white/80" />
        </div>
      </div>
    </div>
  );
}
