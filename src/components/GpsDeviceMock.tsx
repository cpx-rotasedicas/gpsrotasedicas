import { ArrowLeft, ArrowUp, Layers, Volume2, Plus, Minus, Menu, Signal, BatteryFull } from "lucide-react";

/**
 * Mock Garmin zūmo XT2-style motorcycle GPS device.
 * Rugged dark bezel with orange accents (signature XT2 power button),
 * corner screws, and a bright 6" landscape map screen. The magenta
 * route mirrors the hero video road and the blue arrow follows it.
 */
export function GpsDeviceMock({ className = "" }: { className?: string }) {
  // Shared path used by route line, shadow and the moving arrow.
  const ROUTE_D =
    "M 100 158 C 100 130, 99 110, 101 90 S 104 60, 100 35 S 96 18, 100 4";

  return (
    <div
      className={`relative w-[220px] rounded-[18px] p-1.5 md:w-[260px] ${className}`}
      style={{
        background:
          "linear-gradient(160deg, #2a2d33 0%, #15171b 55%, #0c0d10 100%)",
        boxShadow:
          "0 20px 40px -15px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {/* Corner screws — rugged XT2 look */}
      {[
        "left-1 top-1",
        "right-1 top-1",
        "left-1 bottom-1",
        "right-1 bottom-1",
      ].map((pos) => (
        <span
          key={pos}
          className={`absolute ${pos} h-1.5 w-1.5 rounded-full`}
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #6a6e76, #2a2c31 70%)",
            boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.6)",
          }}
        />
      ))}

      {/* Orange power button on top edge */}
      <span
        className="absolute -top-0.5 right-6 h-1 w-5 rounded-b-sm"
        style={{
          background: "linear-gradient(180deg, #ff8a1f, #d35a00)",
          boxShadow: "0 0 4px rgba(255,138,31,0.7)",
        }}
      />

      {/* Inner bezel + screen */}
      <div
        className="relative overflow-hidden rounded-[10px] p-[3px]"
        style={{
          background: "linear-gradient(180deg, #050608 0%, #1a1c20 100%)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        {/* Orange brand strip */}
        <div className="mb-[3px] flex items-center justify-between rounded-t-sm px-1 py-[1px]">
          <span className="text-[5px] font-black tracking-[0.25em] text-white/80">
            GARMIN
          </span>
          <span
            className="text-[5px] font-bold tracking-[0.18em]"
            style={{ color: "#ff8a1f" }}
          >
            zūmo XT2
          </span>
        </div>

        {/* Screen */}
        <div className="overflow-hidden rounded-[6px] bg-[#0f1622]">
          {/* Status bar */}
          <div className="flex items-center justify-between bg-black/70 px-1.5 py-[2px] text-[6px] text-white/85">
            <span className="font-semibold">15:42</span>
            <div className="flex items-center gap-1">
              <Signal className="h-2 w-2" />
              <BatteryFull className="h-2 w-2" style={{ color: "#7ed957" }} />
            </div>
          </div>

          {/* Turn banner */}
          <div className="flex items-center gap-1.5 bg-[#1f2a3a] px-1.5 py-1">
            <div
              className="flex h-5 w-5 items-center justify-center rounded"
              style={{ background: "#2196f3" }}
            >
              <ArrowUp className="h-3 w-3 -rotate-45 text-white" />
            </div>
            <div className="flex-1 leading-tight">
              <div className="text-[8px] font-bold text-white">
                15 <span className="text-[5px] font-medium">mi</span>
              </div>
              <div className="truncate text-[6px] text-white/70">
                Estrada da Serra
              </div>
            </div>
          </div>

          {/* Map area */}
          <div className="relative h-[100px] overflow-hidden md:h-[120px]">
            {/* Asphalt / road base */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #1f2933 0%, #2b3540 40%, #3a4654 100%)",
              }}
            />
            {/* Roadside terrain */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #2d4628 0%, transparent 22%, transparent 78%, #2d4628 100%)",
              }}
            />

            {/* Route + moving arrow */}
            <svg
              viewBox="0 0 200 160"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              {/* Route shadow */}
              <path
                d={ROUTE_D}
                fill="none"
                stroke="rgba(0,0,0,0.55)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Magenta route line */}
              <path
                d={ROUTE_D}
                fill="none"
                stroke="#e040fb"
                strokeWidth="4"
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 3px rgba(224,64,251,0.85))" }}
              />
              <path
                d={ROUTE_D}
                fill="none"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />

              {/* Blue arrow marker — tip follows route */}
              <g>
                <polygon
                  points="0,0 -4.5,9 4.5,9"
                  fill="#2196f3"
                  stroke="#0b3d75"
                  strokeWidth="0.8"
                  style={{ filter: "drop-shadow(0 0 2px rgba(33,150,243,0.9))" }}
                />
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

            {/* Left zoom controls */}
            <div className="absolute left-1 top-1 flex flex-col gap-0.5">
              <button className="flex h-4 w-4 items-center justify-center rounded-full bg-white/90 text-black shadow">
                <Plus className="h-2.5 w-2.5" />
              </button>
              <button className="flex h-4 w-4 items-center justify-center rounded-full bg-white/90 text-black shadow">
                <Minus className="h-2.5 w-2.5" />
              </button>
            </div>
            {/* Speed limit */}
            <div className="absolute left-1 bottom-1 flex h-5 w-5 flex-col items-center justify-center rounded-full border-2 border-[#d12d2d] bg-white text-[5px] font-bold leading-tight text-black">
              <span className="text-[8px]">80</span>
            </div>

            {/* Right control stack */}
            <div className="absolute right-1 top-1 flex flex-col gap-0.5">
              <button className="flex h-4 w-4 items-center justify-center rounded bg-[#2a2f37]/90 text-white shadow">
                <ArrowLeft className="h-2.5 w-2.5" />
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
          <div
            className="grid grid-cols-[1fr_1.2fr_1fr_auto] items-center gap-0.5 px-1 py-1 text-white"
            style={{
              background:
                "linear-gradient(180deg, #14171d 0%, #0a0c10 100%)",
              borderTop: "1px solid rgba(255,138,31,0.35)",
            }}
          >
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black leading-none" style={{ color: "#ff8a1f" }}>
                70<span className="ml-0.5 align-top text-[5px] text-white/70">km/h</span>
              </span>
              <span className="text-[5px] text-white/60">Velocidade</span>
            </div>
            <div className="rounded bg-[#2a2f37] px-1 py-0.5 text-center text-[7px] font-semibold">
              BR-116
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black leading-none">15:42</span>
              <span className="text-[5px] text-white/60">Chegada</span>
            </div>
            <Menu className="h-2.5 w-2.5 text-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
