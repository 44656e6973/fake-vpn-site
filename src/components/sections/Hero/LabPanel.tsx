import { LAB_METRICS, LAB_PANEL } from '../../../content/hero'
import { TopologyDiagram } from './TopologyDiagram'

export function LabPanel() {
  return (
    <aside
      className="relative min-h-[435px] overflow-hidden rounded-[17px] border border-[rgba(127,162,187,0.28)] bg-[linear-gradient(145deg,rgba(27,48,65,0.95),rgba(16,31,43,0.98)_62%,rgba(17,29,40,0.98))] p-[21px] shadow-[0_28px_80px_rgba(0,0,0,0.28),inset_0_1px_rgba(222,238,247,0.055)] before:pointer-events-none before:absolute before:inset-0 before:opacity-[0.45] before:[background-image:linear-gradient(rgba(146,181,204,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(146,181,204,0.08)_1px,transparent_1px)] before:[background-size:30px_30px] before:[mask-image:linear-gradient(to_bottom,black,transparent_83%)] before:content-[''] max-md:min-h-[400px] max-sm:min-h-[360px] max-sm:p-4"
      aria-label="Иллюстративная схема архитектуры программной системы"
    >
      <div className="relative z-[1] flex items-center justify-between gap-[14px]">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#a9c0d0]">
          {LAB_PANEL.code}
        </span>
        <span className="font-mono text-[9px] tracking-[0.08em] text-[#7896aa]">
          {LAB_PANEL.index}
        </span>
      </div>

      <div className="relative z-[1] mt-4 mb-[10px] h-px bg-[linear-gradient(90deg,rgba(137,175,200,0.34),transparent)]" />

      <TopologyDiagram />

      <div className="relative z-[1] mt-0.5 grid grid-cols-3 gap-2">
        {LAB_METRICS.map((metric) => (
          <div
            className="rounded-[7px] border border-[rgba(139,173,195,0.14)] bg-[rgba(7,17,25,0.19)] px-[11px] py-[10px] max-sm:p-2"
            key={metric.value}
          >
            <strong className="block font-mono text-[11px] tracking-[0.03em] text-[#d1e0e9] max-sm:text-[9px]">
              {metric.value}
            </strong>
            <span className="mt-[3px] block font-mono text-[8px] uppercase tracking-[0.1em] text-[#7791a3] max-sm:text-[7px]">
              {metric.label}
            </span>
          </div>
        ))}
      </div>

      <div className="relative z-[1] mt-4 flex items-center justify-between gap-[14px] font-mono text-[8px] uppercase tracking-[0.1em] text-[#748d9e]">
        <span>{LAB_PANEL.foot}</span>
        <span className="inline-flex items-center gap-[7px] text-[#9db7c8] before:size-[5px] before:rounded-full before:bg-steel-2 before:shadow-[0_0_10px_rgba(127,162,187,0.5)] before:content-['']">
          {LAB_PANEL.revision}
        </span>
      </div>
    </aside>
  )
}
