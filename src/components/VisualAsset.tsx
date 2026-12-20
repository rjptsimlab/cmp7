import { useState } from 'react';

interface VisualAssetProps {
  src?: string;
  alt: string;
  className?: string;
  accent?: 'cobalt' | 'lime' | 'graphite';
  captionCode?: string;
}

export function VisualAsset({
  src,
  alt,
  className = '',
  accent = 'cobalt',
  captionCode,
}: VisualAssetProps) {
  const [failed, setFailed] = useState(false);

  const strokeColor =
    accent === 'lime' ? '#C6F36B' : accent === 'cobalt' ? '#3156D8' : '#AEB6C2';
  const bgClass =
    accent === 'graphite' ? 'bg-[#191E26]' : accent === 'lime' ? 'bg-[#191E26]' : 'bg-[#EAEFF5]';
  const gridStroke = accent === 'cobalt' ? 'rgba(25,30,38,0.08)' : 'rgba(255,255,255,0.08)';
  const labelColor = accent === 'cobalt' ? 'text-[#525D6D]' : 'text-[#AEB6C2]';

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full overflow-hidden flex items-center justify-center ${bgClass} ${className}`}
      >
        <svg
          viewBox="0 0 400 280"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id={`g-${accent}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke={gridStroke} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="280" fill={`url(#g-${accent})`} />
          <rect
            x="64"
            y="52"
            width="136"
            height="92"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <rect
            x="148"
            y="96"
            width="188"
            height="128"
            fill="none"
            stroke={accent === 'cobalt' ? '#191E26' : '#FFFFFF'}
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <line
            x1="64"
            y1="98"
            x2="336"
            y2="98"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="148" cy="96" r="3.5" fill={strokeColor} />
          <circle cx="200" cy="144" r="3.5" fill={strokeColor} />
          <rect x="172" y="122" width="60" height="8" fill={strokeColor} fillOpacity="0.85" />
          <rect x="172" y="140" width="128" height="4" fill={accent === 'cobalt' ? '#191E26' : '#FFFFFF'} fillOpacity="0.2" />
          <rect x="172" y="152" width="96" height="4" fill={accent === 'cobalt' ? '#191E26' : '#FFFFFF'} fillOpacity="0.2" />
          <rect x="172" y="176" width="52" height="24" fill="none" stroke={accent === 'cobalt' ? '#191E26' : '#FFFFFF'} strokeOpacity="0.3" />
          <rect x="234" y="176" width="76" height="24" fill="none" stroke={strokeColor} strokeOpacity="0.65" />
        </svg>
        {captionCode && (
          <span className={`absolute bottom-3 left-4 font-mono text-[11px] tabular-nums ${labelColor}`}>
            {captionCode}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
