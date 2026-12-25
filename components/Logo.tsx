export function Logo({ className, accent = false }: { className?: string; accent?: boolean }) {
  return (
    <svg viewBox="90 95 510 535" className={className} fill="currentColor" aria-hidden="true">
      <path d="M203 122v328a41 41 0 0 0 41 41h128" fill="none" stroke="currentColor" strokeWidth="35" strokeLinecap="round" />
      <path d="M288.5 121.5H429a142 142 0 0 1 0 284.5H288.5Z" fill="none" stroke="currentColor" strokeWidth="35" strokeLinejoin="round" />
      <path d="M425 508.5a17.5 17.5 0 0 1 0-35c55 0 103-32 117-80 21-16 37-38 45-66.5 5 100-68 181.5-162 181.5Z" />
      <g className={accent ? "text-saffron" : undefined} fill="currentColor">
        <rect x="101" y="405" width="66" height="66" rx="18" />
        <rect x="110" y="498" width="62" height="62" rx="17" transform="rotate(45 141 529)" />
        <rect x="183" y="546" width="64" height="64" rx="17" transform="rotate(22 215 578)" />
        <rect x="272" y="527" width="66" height="66" rx="18" />
      </g>
    </svg>
  );
}
