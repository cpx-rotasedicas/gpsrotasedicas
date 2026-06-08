import { ArrowLeft, ArrowUp, Layers, Volume2, Plus, Minus, Menu } from "lucide-react";

/**
 * Mock Garmin-style GPS device. The magenta route mirrors the road the
 * motorcycle is travelling on in the hero video (straight-ahead asphalt
 * with a slight perspective curve), and the blue arrow marker advances
 * along that exact path. Speed is synced to the on-road feel (~70km/h).
 */
export function GpsDeviceMock({ className = "" }: { className?: string }) {
  // Single shared path used by the route line, its shadow, and the moving
  // arrow — guarantees the marker follows the magenta route exactly.
  // Coordinates are in the SVG viewBox (200x160) and trace a road
  // running from the bottom-center toward a vanishing point near the top.
  const ROUTE_D =
    "M 100 158 C 100 130, 99 110, 101 90 S 104 60, 100 35 S 96 18, 100 4";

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
          {/* Asphalt / road base — matches the hero video */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #1f2933 0%, #2b3540 40%, #3a4654 100%)",
            }}
          />
          {/* Roadside terrain (left + right shoulders) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #2d4628 0%, transparent 22%, transparent 78%, #2d4628 100%)",
            }}
          />

          {/* Route + moving arrow share the same path */}
          <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <defs>
              <marker
                id="arrowhead-tip"
                viewBox="0 0 10 10"
                refX="5"
                refY="5"
                markerWidth="4"
                markerUnits="strokeWidth"
                orient="auto"
              />
            </defs>

            {/* Route shadow */}
            <path
              d={ROUTE_D}
              fill="none"
              stroke="rgba(0,0,0,0.55)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Magenta route line — sits on top of the asphalt */}
            <path
              d={ROUTE_D}
              fill="none"
              stroke="#e040fb"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 3px rgba(224,64,251,0.85))" }}
            />
            {/* Dashed center hint to read as a routed road */}
            <path
              d={ROUTE_D}
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="0.8"
              strokeDasharray="3 4"
            />

            {/* Blue arrow marker — its white tip is the leading point.
                The whole group rides along ROUTE_D and rotates to match
                the road's direction, so the tip is always on the route. */}
            <g>
              {/* Triangle pointing "up" (toward -Y). The tip sits at (0,0)
                  so animateMotion places the tip exactly on the path. */}
              <polygon
                points="0,0 -4.5,9 4.5,9"
                fill="#2196f3"
                stroke="#0b3d75"
                strokeWidth="0.8"
                style={{ filter: "drop-shadow(0 0 2px rgba(33,150,243,0.9))" }}
              />
              {/* White tip dot at the very point of the arrow */}
              <circle r="1.4" cx="0" cy="0" fill="#ffffff" />
              <animateMotion
                dur="7s"
                repeatCount="indefinite"
                rotate="auto"
                keyPoints="1;0"
                keyTimes="0;1"
                path={ROUTE_D}
              />
            </g>
          </svg>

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

        {/* Bottom dashboard — speed matches the road feel of the video */}
        <div className="grid grid-cols-[1fr_1.2fr_1fr_auto] items-center gap-0.5 bg-[#1a1d24] px-1 py-1 text-white">
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-bold leading-none">
              70<span className="ml-0.5 align-top text-[5px]">km/h</span>
            </span>
            <span className="text-[5px] text-white/60">Velocidade</span>
          </div>
          <div className="rounded bg-[#2a2f37] px-1 py-0.5 text-center text-[7px] font-semibold">
            BR-116
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-bold leading-none">15:42</span>
            <span className="text-[5px] text-white/60">Chegada</span>
          </div>
          <Menu className="h-2.5 w-2.5 text-white/80" />
        </div>
      </div>
    </div>
  );
}
