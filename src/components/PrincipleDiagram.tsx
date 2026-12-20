export function PrincipleDiagram({
  type,
}: {
  type: 'problem' | 'assumptions' | 'purpose' | 'real-use';
}) {
  return (
    <svg
      viewBox="0 0 180 72"
      className="w-full max-w-[180px] h-auto"
      aria-hidden="true"
    >
      {type === 'problem' && (
        <g>
          <circle cx="38" cy="36" r="22" fill="none" stroke="#AEB6C2" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="38" cy="36" r="10" fill="none" stroke="#3156D8" strokeWidth="1.5" />
          <line x1="60" y1="36" x2="148" y2="36" stroke="#191E26" strokeWidth="1" />
          <rect x="116" y="24" width="44" height="24" fill="none" stroke="#191E26" strokeWidth="1" />
          <circle cx="38" cy="36" r="2.5" fill="#3156D8" />
        </g>
      )}
      {type === 'assumptions' && (
        <g>
          <rect x="18" y="18" width="42" height="36" fill="none" stroke="#AEB6C2" strokeDasharray="3 3" />
          <line x1="18" y1="54" x2="60" y2="18" stroke="#3156D8" strokeWidth="1.25" />
          <line x1="74" y1="36" x2="104" y2="36" stroke="#191E26" strokeWidth="1" />
          <rect x="114" y="22" width="46" height="28" fill="#191E26" />
          <rect x="122" y="34" width="22" height="3" fill="#C6F36B" />
        </g>
      )}
      {type === 'purpose' && (
        <g>
          <rect x="18" y="16" width="40" height="40" fill="none" stroke="#191E26" strokeWidth="1" />
          <rect x="68" y="16" width="40" height="18" fill="#3156D8" />
          <rect x="68" y="38" width="40" height="18" fill="none" stroke="#AEB6C2" strokeWidth="1" />
          <rect x="118" y="16" width="40" height="40" fill="none" stroke="#191E26" strokeWidth="1" />
          <line x1="58" y1="36" x2="68" y2="36" stroke="#191E26" strokeWidth="1" />
          <line x1="108" y1="36" x2="118" y2="36" stroke="#191E26" strokeWidth="1" />
        </g>
      )}
      {type === 'real-use' && (
        <g>
          <path d="M 18 52 L 56 44 L 94 34 L 132 28 L 164 18" fill="none" stroke="#3156D8" strokeWidth="1.75" />
          <line x1="18" y1="56" x2="164" y2="56" stroke="#DCE1E8" strokeWidth="1" />
          <circle cx="56" cy="44" r="3" fill="#191E26" />
          <circle cx="94" cy="34" r="3" fill="#191E26" />
          <circle cx="132" cy="28" r="3" fill="#191E26" />
          <circle cx="164" cy="18" r="3.5" fill="#C6F36B" stroke="#191E26" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}
