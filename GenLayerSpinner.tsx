// GenLayerSpinner.tsx

import type { CSSProperties } from "react";

export interface GenLayerSpinnerProps {
  size?: number | string;
  className?: string;
  label?: string;
  style?: CSSProperties;
}

export function GenLayerSpinner({
  size = 64,
  className = "",
  label = "Processing",
  style,
}: GenLayerSpinnerProps) {
  const cssVars = {
    "--genlayer-primary": "#7c5cff",
    "--genlayer-secondary": "#20d9ff",
    "--genlayer-glow": "rgba(32, 217, 255, 0.55)",
    "--genlayer-track": "rgba(124, 92, 255, 0.16)",
    ...style,
  } as CSSProperties;

  return (
    <svg
      className={`genlayer-spinner ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="status"
      aria-label={label}
      style={cssVars}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className="gl-track"
        cx="32"
        cy="32"
        r="23"
      />

      <circle
        className="gl-track"
        cx="32"
        cy="32"
        r="18"
      />

      <circle
        className="gl-node-ring"
        cx="32"
        cy="32"
        r="23"
      />

      <circle
        className="gl-node-ring secondary"
        cx="32"
        cy="32"
        r="18"
      />

      <g>
        <circle className="gl-node" cx="32" cy="9" r="1.6" />
        <circle className="gl-node" cx="55" cy="32" r="1.6" />
        <circle className="gl-node" cx="32" cy="55" r="1.6" />
        <circle className="gl-node" cx="9" cy="32" r="1.6" />
      </g>

      <circle
        className="gl-core-halo"
        cx="32"
        cy="32"
        r="11"
      />

      <circle
        className="gl-core"
        cx="32"
        cy="32"
        r="6"
      />

      <circle
        className="gl-core-inner"
        cx="32"
        cy="32"
        r="2.5"
      />
    </svg>
  );
}
