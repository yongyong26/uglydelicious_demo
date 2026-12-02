import React from 'react';

interface VeggieVisualProps {
  emoji: string;
  type?: string;
  name?: string;
  className?: string;
}

export const PaprikaTrioSvg: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16'
}) => (
  <svg
    viewBox="0 0 120 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block shrink-0 ${className}`}
    role="img"
    aria-label="색동 꼬마 파프리카 삼형제"
  >
    {/* Left: Orange Mini Paprika */}
    <g transform="translate(8, 22) rotate(-10 20 35)">
      <path
        d="M19 8 C19 3, 24 2, 25 6 L24 14"
        stroke="#2E7D32"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="14" rx="8" ry="3.5" fill="#43A047" />
      <rect x="6" y="14" width="16" height="44" rx="8" fill="#FB8C00" />
      <rect x="22" y="14" width="16" height="44" rx="8" fill="#F57C00" />
      <rect x="13" y="15" width="18" height="46" rx="9" fill="#FF9800" />
      <path
        d="M14 23 C12 29, 12 37, 14 43"
        stroke="#FFE0B2"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>

    {/* Right: Yellow Mini Paprika */}
    <g transform="translate(68, 22) rotate(10 22 35)">
      <path
        d="M23 8 C23 3, 18 2, 17 6 L19 14"
        stroke="#2E7D32"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="14" rx="8" ry="3.5" fill="#43A047" />
      <rect x="6" y="14" width="16" height="44" rx="8" fill="#FBC02D" />
      <rect x="22" y="14" width="16" height="44" rx="8" fill="#F9A825" />
      <rect x="13" y="15" width="18" height="46" rx="9" fill="#FDD835" />
      <path
        d="M15 23 C13 29, 13 37, 15 43"
        stroke="#FFFDE7"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.9"
      />
    </g>

    {/* Center Front: Red Mini Paprika */}
    <g transform="translate(34, 16)">
      <path
        d="M26 7 C26 1, 32 0, 34 5 L29 14"
        stroke="#2E7D32"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <ellipse cx="26" cy="15" rx="10" ry="4" fill="#43A047" />
      <rect x="7" y="15" width="19" height="52" rx="9.5" fill="#D32F2F" />
      <rect x="26" y="15" width="19" height="52" rx="9.5" fill="#C62828" />
      <rect x="15" y="16" width="22" height="55" rx="11" fill="#E53935" />
      <path
        d="M16 25 C14 33, 14 43, 16 50"
        stroke="#FFCDD2"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  </svg>
);

export const VeggieVisual: React.FC<VeggieVisualProps> = ({
  emoji,
  type,
  name,
  className = 'w-5 h-5'
}) => {
  const isPaprika =
    type === 'paprika' ||
    emoji === '🫑' ||
    (name ? name.includes('파프리카') : false);

  if (isPaprika) {
    return <PaprikaTrioSvg className={className} />;
  }

  return <span className="inline-flex items-center justify-center leading-none">{emoji}</span>;
};
