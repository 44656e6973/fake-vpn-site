const WAVE_PATH =
  'M0 51 C22 51 22 50 38 50 S54 49 61 51 S72 63 82 51 S93 20 104 50 S118 77 129 51 S147 28 158 51 S173 62 185 51 S203 42 214 51 S230 73 241 51 S258 29 270 51 S287 61 300 51 S319 45 331 51 S348 68 360 51 S378 33 390 51 S411 58 425 51 S447 49 480 51'

export function AetherWaveVisual() {
  return (
    <>
      <span className="absolute top-[18px] right-[9%] font-mono text-[8px] tracking-[0.1em] text-[#87a7bd]">
        TRAFFIC TRACE / CONCEPT
      </span>
      <svg
        className="absolute top-[25px] right-[8%] left-[8%] h-[85px] w-[84%]"
        viewBox="0 0 480 100"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="wave-glow" x="-10%" y="-100%" width="120%" height="300%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <path
          d="M0 52H480"
          stroke="#6388a2"
          strokeOpacity=".24"
          strokeDasharray="3 6"
        />
        <path d={WAVE_PATH} stroke="#91b5ce" strokeWidth="2" strokeLinecap="round" />
        <path
          d={WAVE_PATH}
          stroke="#91b5ce"
          strokeOpacity=".22"
          strokeWidth="7"
          filter="url(#wave-glow)"
        />
      </svg>
    </>
  )
}
