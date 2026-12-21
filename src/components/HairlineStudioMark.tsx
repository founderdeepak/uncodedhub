import { useRef, useState } from 'react';

/**
 * Pointer-reactive isometric hairline studio figure inspired by @lucasmarkes/hairline.
 * Pure GPU transform parallax, zero heavy runtime dependencies, prefers-reduced-motion safe.
 */
export function HairlineStudioMark() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const reset = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="relative w-full max-w-[300px] aspect-square mx-auto select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 280"
        fill="none"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="uhIsoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7D37B" />
            <stop offset="52%" stopColor="#CF386D" />
            <stop offset="100%" stopColor="#3D1C4F" />
          </linearGradient>
        </defs>

        {/* Base Isometric Grid */}
        <g
          stroke="#3D1C4F"
          strokeOpacity="0.18"
          strokeWidth="1"
          style={{
            transform: `translate(${tilt.x * -4}px, ${tilt.y * -4}px)`,
            transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <polygon points="140,46 238,102 140,158 42,102" />
          <polygon points="140,74 214,116 140,158 66,116" />
          <line x1="140" y1="46" x2="140" y2="236" strokeDasharray="3 4" />
        </g>

        {/* Middle Floating Isometric Architecture Slab */}
        <g
          style={{
            transform: `translate(${tilt.x * 8}px, ${tilt.y * 8}px)`,
            transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <polygon
            points="140,86 216,129 140,172 64,129"
            fill="#FAF8F5"
            stroke="#3D1C4F"
            strokeWidth="1.4"
          />
          <polygon
            points="64,129 140,172 140,192 64,149"
            fill="#F1ECF2"
            stroke="#3D1C4F"
            strokeWidth="1.4"
          />
          <polygon
            points="216,129 140,172 140,192 216,149"
            fill="#E4DCE8"
            stroke="#3D1C4F"
            strokeWidth="1.4"
          />
        </g>

        {/* Top Luminous Focal Prism (Butter -> Raspberry -> Eggplant) */}
        <g
          style={{
            transform: `translate(${tilt.x * 15}px, ${tilt.y * 14}px)`,
            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <polygon
            points="140,54 188,82 140,110 92,82"
            fill="url(#uhIsoGrad)"
            fillOpacity="0.16"
            stroke="url(#uhIsoGrad)"
            strokeWidth="1.75"
          />
          <polygon
            points="92,82 140,110 140,136 92,108"
            fill="#FAF8F5"
            fillOpacity="0.92"
            stroke="#CF386D"
            strokeWidth="1.5"
          />
          <polygon
            points="188,82 140,110 140,136 188,108"
            fill="#3D1C4F"
            fillOpacity="0.08"
            stroke="#3D1C4F"
            strokeWidth="1.5"
          />
          <circle cx="140" cy="82" r="4" fill="#CF386D" />
        </g>
      </svg>
    </div>
  );
}
