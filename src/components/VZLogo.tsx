"use client";

import { useId, type CSSProperties } from "react";

/**
 * Logo VZ redibujado en SVG puro (vectorial, nítido a cualquier tamaño).
 *
 * <VZEmblem />  → solo el globo con las letras VZ (es lo que gira en el hero)
 * <VZLogo />    → logo completo con las 4 líneas laterales (para navbar, footer, etc.)
 *
 * fill="metal" usa el degradado plateado; cualquier otro color pinta el logo plano
 * (útil para las capas del canto 3D o para versiones monocromáticas).
 */

const VIEWBOX = "0 0 1010 1005";

function useSafeId() {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

function MetalGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".22" stopColor="#a8adb5" />
      <stop offset=".42" stopColor="#f4f5f7" />
      <stop offset=".6" stopColor="#8b9099" />
      <stop offset=".8" stopColor="#e8eaed" />
      <stop offset="1" stopColor="#9aa0a8" />
    </linearGradient>
  );
}

/** Globo segmentado + letras VZ */
function EmblemShapes({ uid, fill }: { uid: string; fill: string }) {
  return (
    <>
      <defs>
        {/* Cortes del globo: paralelos y meridianos */}
        <mask
          id={`${uid}-g`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1010"
          height="1005"
        >
          <ellipse cx="520" cy="480" rx="430" ry="372" fill="#fff" />
          <g stroke="#000" strokeWidth="18" fill="none">
            <path d="M60 262 Q520 130 980 262" />
            <path d="M60 340 Q520 240 980 340" />
            <path d="M60 610 Q520 700 980 610" />
            <path d="M60 700 Q520 820 980 700" />
            <path d="M398 90 Q300 480 398 870" />
            <path d="M650 90 Q748 480 650 870" />
          </g>
          <path
            d="M60 340 Q520 240 980 340 L980 610 Q520 700 60 610 Z"
            fill="#000"
          />
        </mask>
        {/* Franja central: deja solo las medias lunas laterales */}
        <mask
          id={`${uid}-mid`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1010"
          height="1005"
        >
          <rect width="1010" height="1005" fill="#fff" />
          <ellipse cx="520" cy="480" rx="338" ry="330" fill="#000" />
        </mask>
        <clipPath id={`${uid}-band`}>
          <path d="M60 349 Q520 249 980 349 L980 601 Q520 691 60 601 Z" />
        </clipPath>
      </defs>

      <g fill={fill}>
        <ellipse cx="520" cy="480" rx="430" ry="372" mask={`url(#${uid}-g)`} />
        <g clipPath={`url(#${uid}-band)`}>
          <ellipse
            cx="520"
            cy="480"
            rx="430"
            ry="372"
            mask={`url(#${uid}-mid)`}
          />
        </g>
        {/* V */}
        <path d="M160 326 L382 322 L366 336 L326 338 L425 578 L490 378 L512 378 L426 642 L404 642 L242 340 L198 338 Z" />
        {/* Z */}
        <path d="M468 354 L834 344 L832 372 L578 606 L872 600 L896 613 L872 626 L476 630 L476 612 L728 382 L516 384 L492 394 Z" />
      </g>
    </>
  );
}

/** Las 4 líneas horizontales del logo */
export function VZLines({
  fill = "metal",
  className,
}: {
  fill?: string;
  className?: string;
}) {
  const uid = useSafeId();
  const paint = fill === "metal" ? `url(#${uid}-m)` : fill;
  return (
    <svg viewBox={VIEWBOX} className={className} aria-hidden="true">
      <defs>
        <MetalGradient id={`${uid}-m`} />
      </defs>
      <g fill={paint}>
        <path d="M22 92 H368 L352 102 H22 Z" />
        <path d="M684 96 H1010 V106 H700 Z" />
        <path d="M20 834 H350 L364 846 H20 Z" />
        <path d="M688 840 H1010 V852 H672 Z" />
      </g>
    </svg>
  );
}

export function VZEmblem({
  fill = "metal",
  className,
  style,
}: {
  fill?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const uid = useSafeId();
  const paint = fill === "metal" ? `url(#${uid}-m)` : fill;
  return (
    <svg
      viewBox={VIEWBOX}
      className={className}
      style={style}
      role="img"
      aria-label="VZ"
    >
      <defs>
        <MetalGradient id={`${uid}-m`} />
      </defs>
      <EmblemShapes uid={uid} fill={paint} />
    </svg>
  );
}

/** Logo completo (globo + VZ + líneas). Ideal para el navbar. */
export function VZLogo({
  fill = "metal",
  className,
}: {
  fill?: string;
  className?: string;
}) {
  const uid = useSafeId();
  const paint = fill === "metal" ? `url(#${uid}-m)` : fill;
  return (
    <svg
      viewBox={VIEWBOX}
      className={className}
      role="img"
      aria-label="Consultora VZ"
    >
      <defs>
        <MetalGradient id={`${uid}-m`} />
      </defs>
      <EmblemShapes uid={uid} fill={paint} />
      <g fill={paint}>
        <path d="M22 92 H368 L352 102 H22 Z" />
        <path d="M684 96 H1010 V106 H700 Z" />
        <path d="M20 834 H350 L364 846 H20 Z" />
        <path d="M688 840 H1010 V852 H672 Z" />
      </g>
    </svg>
  );
}

export default VZLogo;
