import type { RefObject } from "react";

interface IconProps {
  size?: number;
  className?: string;
}

export function HomeArcadeIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="12" height="14" fill="#152432" stroke="#26d98c" strokeWidth="1.5" />
      <rect x="4" y="3" width="8" height="5" fill="#07120e" />
      <rect x="5" y="5" width="2" height="2" fill="#ffb000" />
      <rect x="9" y="5" width="2" height="2" fill="#26d98c" />
      <rect x="4" y="10" width="2" height="3" fill="#ff4d5a" />
      <rect x="9" y="10" width="3" height="2" fill="#38bdf8" />
    </svg>
  );
}

export function ProjectsCartridgeIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="12" height="12" fill="#1e2d3d" stroke="#ffb000" strokeWidth="1.5" />
      <rect x="4" y="4" width="8" height="5" fill="#ffb000" />
      <rect x="5" y="11" width="6" height="2" fill="#26d98c" />
    </svg>
  );
}

export function JourneyTrophyIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="2" width="8" height="6" fill="#ffb000" />
      <rect x="2" y="3" width="2" height="3" fill="#ffb000" />
      <rect x="12" y="3" width="2" height="3" fill="#ffb000" />
      <rect x="7" y="8" width="2" height="3" fill="#ffb000" />
      <rect x="4" y="11" width="8" height="2" fill="#26d98c" />
    </svg>
  );
}

export function MailTerminalIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="3" width="14" height="10" fill="#07120e" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M3 5l5 4 5-4" fill="none" stroke="#26d98c" strokeWidth="1.8" />
    </svg>
  );
}

export function ResumeDocIcon({ size = 13, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="8" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="4" y="4" width="4" height="1" fill="currentColor" />
      <rect x="4" y="6" width="4" height="1" fill="currentColor" />
      <rect x="4" y="8" width="3" height="1" fill="currentColor" />
    </svg>
  );
}

interface PetByteIconProps extends IconProps {
  eyesRef?: RefObject<SVGGElement | null>;
  darkMode?: boolean;
}

export function PetByteIcon({
  size = 26,
  className,
  eyesRef,
  darkMode = true,
}: PetByteIconProps) {
  const bodyColor = darkMode ? "#26d98c" : "#07120e";
  const faceColor = darkMode ? "#0a0f14" : "#26d98c";
  const eyeColor = darkMode ? "#ffb000" : "#07120e";

  return (
    <svg
      width={size}
      height={Math.round((size * 10) / 11)}
      viewBox="0 0 11 10"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="0" width="2" height="2" fill={bodyColor} />
      <rect x="8" y="0" width="2" height="2" fill={bodyColor} />
      <rect x="1" y="2" width="9" height="6" fill={bodyColor} />
      <rect x="2" y="3" width="7" height="4" fill={faceColor} />
      <g ref={eyesRef}>
        <rect x="3" y="4" width="2" height="2" fill={eyeColor} />
        <rect x="6" y="4" width="2" height="2" fill={eyeColor} />
      </g>
      <rect x="2" y="8" width="2" height="2" fill={bodyColor} />
      <rect x="7" y="8" width="2" height="2" fill={bodyColor} />
    </svg>
  );
}
