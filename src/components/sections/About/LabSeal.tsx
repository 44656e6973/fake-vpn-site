import { useReveal } from '../../../hooks/useReveal'
import { cn } from '../../../lib/cn'
import { revealClasses } from '../../../lib/motion'

export function LabSeal() {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cn(
        revealClasses(isVisible),
        'relative grid min-h-[310px] place-items-center overflow-hidden rounded-[13px] border border-line-strong bg-[radial-gradient(circle_at_50%_48%,rgba(91,132,160,0.18),transparent_48%),linear-gradient(145deg,rgba(27,48,65,0.78),rgba(14,28,39,0.9))] before:absolute before:size-[265px] before:rounded-full before:border before:border-[rgba(127,162,187,0.1)] before:content-[""] after:absolute after:size-[215px] after:rounded-full after:border after:border-dashed after:border-[rgba(127,162,187,0.1)] after:content-[""] max-md:min-h-[270px] max-sm:min-h-[260px] max-sm:max-w-full',
      )}
      aria-label="Эмблема лаборатории"
    >
      <svg
        className="relative z-[1] size-[190px] drop-shadow-[0_0_24px_rgba(100,137,163,0.18)] max-md:size-[160px]"
        viewBox="0 0 220 220"
        role="img"
        aria-label="Эмблема SHITDEALER LAB: единый маршрут, разделяющийся на два системных пути"
      >
        <defs>
          <linearGradient id="seal-route" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d0e0e9" />
            <stop offset="1" stopColor="#7398b3" />
          </linearGradient>
        </defs>
        <path
          d="M52 80V52h28M140 52h28v28M52 140v28h28M140 168h28v-28"
          fill="none"
          stroke="#7196b0"
          strokeWidth="2"
          strokeLinecap="square"
          opacity=".65"
        />
        <path
          d="M35 110h42c26 0 26-40 58-40h50M77 110c26 0 26 40 58 40h50"
          fill="none"
          stroke="url(#seal-route)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m77 90 20 20-20 20-20-20z"
          fill="#dce8ef"
          stroke="#1b3447"
          strokeWidth="3"
        />
        <rect x="177" y="63" width="13" height="13" rx="2" fill="#91b2c8" />
        <rect x="177" y="144" width="13" height="13" rx="2" fill="#91b2c8" />
        <path
          d="M35 98v24M198 58v13M198 149v13"
          stroke="#91b2c8"
          strokeWidth="1.5"
          opacity=".65"
        />
        <g
          fill="#8da9bc"
          fontFamily="ui-monospace,monospace"
          fontSize="8"
          letterSpacing="1.5"
        >
          <text x="92" y="34">ROUTE / A</text>
          <text x="92" y="194">ROUTE / B</text>
        </g>
      </svg>

      <div className="absolute inset-x-5 bottom-[19px] flex justify-between gap-[10px] font-mono text-[8px] uppercase tracking-[0.13em] text-[#7691a4]">
        <span>SD-LAB / 001</span>
        <span>Independent systems</span>
      </div>
    </div>
  )
}
