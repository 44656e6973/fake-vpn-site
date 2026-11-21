import { cn } from '../../lib/cn'

type BrandMarkProps = {
  className?: string
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="11"
        fill="#182a38"
        stroke="rgba(139,173,195,.38)"
      />
      <path
        d="M9 17V9h8M31 9h8v8M9 31v8h8M31 39h8v-8"
        fill="none"
        stroke="#6f91a8"
        strokeWidth="1.15"
        strokeLinecap="square"
        opacity=".82"
      />
      <path
        d="M8 24h8.5c5.2 0 5.2-8 11.2-8H39M16.5 24c5.2 0 5.2 8 11.2 8H39"
        fill="none"
        stroke="#b8d0df"
        strokeWidth="2.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 19.8 20.7 24l-4.2 4.2-4.2-4.2z"
        fill="#dce8ef"
        stroke="#182a38"
        strokeWidth="1"
      />
      <rect x="36.1" y="13.1" width="4.5" height="4.5" rx=".7" fill="#8eafc4" />
      <rect x="36.1" y="30.4" width="4.5" height="4.5" rx=".7" fill="#8eafc4" />
    </svg>
  )
}
