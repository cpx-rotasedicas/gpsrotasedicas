import { ArrowLeft, ArrowUp, Layers, Volume2, Plus, Minus, Menu } from "lucide-react";

/**
 * Mock Garmin-style GPS device. Pure SVG/CSS animation showing the
 * motorcycle following a magenta route on a satellite-style map.
 */
export function GpsDeviceMock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative w-[200px] rounded-[16px] border border-black/40 bg-black p-1.5 shadow-2xl md:w-[240px] ${className}`}
      style={{ boxShadow: "0 20px 40px -15px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)" }}
    >
      {/* Garmin brand chip */}
      <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[6px] font-bold tracking-[0.2em] text-white/70">
        GARMIN
      </div>

      {/* Screen */}
      <div className="ml-2 overflow-hidden rounded-[8px] bg-[#1a2535]">
        {/* Top bar */}
        <div className="flex items-center gap-1.5 bg-[#3a3f47] px-1.5 py-1">
          <div className="rounded bg-[#2a2f37] px-1 py-0.5 text-[8px] font-semibold text-white">
            15<span className="text-[5px]">mi</span>
          </div>
          <ArrowLeft className="h-2.5 w-2.5 text-white" />
          <div className="flex-1 truncate rounded bg-[#5a8f3a] px-1 py-0.5 text-[8px] font-semibold text-white">
            Estrada da Serra
          </div>
        </div>

        {/* Map area */}
        <div className="relative h-[95px] overflow-hidden md:h-[115px]">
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
            className="absolute left-1/2 bottom-1 -translate-x-1/2"
            aria-hidden
          >
            <div className="relative flex h-5 w-5 items-center justify-center">
              <div className="absolute inset-0 animate-ping rounded-full bg-white/40" />
              <div className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-red-600 shadow-md">
                <ArrowUp className="h-2 w-2 text-white" strokeWidth={3} />
              </div>
            </div>
          </div>

          {/* Left control: zoom + speed limit */}
          <div className="absolute left-1 top-1 flex flex-col gap-0.5">
            <button className="flex h-4 w-4 items-center justify-center rounded-full bg-white/90 text-black shadow">
              <Plus className="h-2.5 w-2.5" />
            </button>
            <button className="flex h-4 w-4 items-center justify-center rounded-full bg-white/90 text-black shadow">
              <Minus className="h-2.5 w-2.5" />
            </button>
          </div>
          <div className="absolute left-1 bottom-1 flex h-5 w-5 flex-col items-center justify-center rounded border border-black bg-white text-[5px] font-bold leading-tight text-black">
            <span className="text-[4px]">LIMIT</span>
            <span className="text-[8px]">80</span>
          </div>

          {/* Right control stack */}
          <div className="absolute right-1 top-1 flex flex-col gap-0.5">
            <button className="flex h-4 w-4 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
              <ArrowUp className="h-2.5 w-2.5" />
            </button>
            <button className="flex h-4 w-4 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
              <Layers className="h-2.5 w-2.5" />
            </button>
            <button className="flex h-4 w-4 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
              <Volume2 className="h-2.5 w-2.5" />
            </button>
          </div>
        </div>

        {/* Bottom dashboard */}
        <div className="grid grid-cols-[1fr_1.2fr_1fr_auto] items-center gap-0.5 bg-[#1a1d24] px-1 py-1 text-white">
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-bold leading-none">
              78<span className="ml-0.5 align-top text-[5px]">km/h</span>
            </span>
            <span className="text-[5px] text-white/60">Velocidade</span>
          </div>
          <div className="rounded bg-[#2a2f37] px-1 py-0.5 text-center text-[7px] font-semibold">
            BR-116
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-bold leading-none">
              15:42
            </span>
            <span className="text-[5px] text-white/60">Chegada</span>
          </div>
          <Menu className="h-2.5 w-2.5 text-white/80" />
        </div>
      </div>
    </div>
  );
}
