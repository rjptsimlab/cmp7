export function PuneContours({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 320"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M -20 260 C 120 220, 210 150, 340 165 C 470 180, 560 95, 820 110"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M -20 290 C 140 248, 225 182, 355 196 C 485 210, 585 130, 820 142"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M -20 228 C 110 188, 200 120, 332 134 C 460 148, 540 62, 820 76"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M 40 330 C 190 278, 270 218, 392 228 C 510 238, 620 168, 820 180"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M 100 198 C 200 105, 290 88, 410 104 C 520 118, 610 34, 790 42"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
    </svg>
  );
}
