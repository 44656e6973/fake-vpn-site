export function IdeaBoardVisual() {
  return (
    <>
      <div className="absolute top-[22px] left-[11%] h-[92px] w-[53%] rounded-md border border-[rgba(149,184,207,0.33)] bg-[rgba(10,24,35,0.72)] shadow-[15px_12px_0_-7px_rgba(89,128,155,0.13)]">
        <div className="flex h-[17px] items-center gap-1 border-b border-[rgba(149,184,207,0.19)] px-[7px]">
          <i className="size-[3px] rounded-full bg-[#82a5bd]" />
          <i className="size-[3px] rounded-full bg-[#82a5bd]" />
          <i className="size-[3px] rounded-full bg-[#82a5bd]" />
        </div>
        <div className="grid gap-1.5 px-[9px] py-[11px]">
          <span className="h-[3px] w-3/4 rounded-[3px] bg-[rgba(146,177,197,0.32)]" />
          <span className="h-[3px] w-[91%] rounded-[3px] bg-[rgba(146,177,197,0.32)] opacity-65" />
          <span className="h-[3px] w-[58%] rounded-[3px] bg-[rgba(146,177,197,0.32)] opacity-[0.48]" />
        </div>
      </div>
      <div className="absolute top-[39px] right-[13%] size-[60px] rounded-full border border-[rgba(138,178,205,0.5)] shadow-[0_0_0_9px_rgba(115,157,185,0.055),0_0_25px_rgba(100,137,163,0.12)] before:absolute before:top-[-13px] before:left-[29px] before:h-[84px] before:w-px before:rotate-[44deg] before:bg-[rgba(151,187,209,0.5)] before:content-[''] after:absolute after:top-[29px] after:left-[-13px] after:h-px after:w-[84px] after:-rotate-[35deg] after:bg-[rgba(151,187,209,0.5)] after:content-['']" />
      <span className="absolute top-[18px] right-[9%] font-mono text-[8px] tracking-[0.1em] text-[#87a7bd]">
        IDEA GRAPH / PREVIEW
      </span>
    </>
  )
}
