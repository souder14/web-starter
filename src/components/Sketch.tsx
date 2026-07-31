type SketchProps = {
  className?: string;
  color?: string;
  strokeWidth?: number;
};

/**
 * Shared marker-wobble filters. Geometry passed through these must have a
 * non-zero bounding box on both axes — a perfectly straight horizontal or
 * vertical path collapses the percentage-based filter region and renders
 * nothing, so strokes below are always drawn slightly off-level.
 */
export function SketchFilters() {
  return (
    <svg className="sketch-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id="sketch-frame" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="sketch-stroke" x="-20%" y="-40%" width="140%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="sketch-edge" x="-2%" y="-60%" width="104%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.13" numOctaves="3" seed="21" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

const EDGE_PATH =
  "M0 0 H1200 V10.4 C1198.1 10.4 1198.1 11.0 1196.1 11.0 C1176.5 11.0 1176.5 13.2 1156.9 13.2 C1129.2 13.2 1129.2 13.5 1101.4 13.5 C1083.4 13.5 1083.4 16.1 1065.5 16.1 C1040.2 16.1 1040.2 11.9 1014.9 11.9 C987.1 11.9 987.1 11.8 959.3 11.8 C934.4 11.8 934.4 9.2 909.4 9.2 C889.6 9.2 889.6 8.9 869.8 8.9 C842.6 8.9 842.6 15.6 815.3 15.6 C789.5 15.6 789.5 10.0 763.8 10.0 C735.5 10.0 735.5 12.8 707.2 12.8 C679.6 12.8 679.6 9.5 652.1 9.5 C633.2 9.5 633.2 14.2 614.3 14.2 C587.5 14.2 587.5 13.3 560.8 13.3 C543.2 13.3 543.2 16.8 525.6 16.8 C503.3 16.8 503.3 14.7 481.0 14.7 C464.2 14.7 464.2 16.2 447.5 16.2 C421.7 16.2 421.7 9.3 395.9 9.3 C367.5 9.3 367.5 12.2 339.2 12.2 C311.6 12.2 311.6 15.9 284.0 15.9 C265.0 15.9 265.0 13.0 245.9 13.0 C227.8 13.0 227.8 15.1 209.6 15.1 C189.7 15.1 189.7 9.0 169.8 9.0 C153.6 9.0 153.6 14.4 137.4 14.4 C113.0 14.4 113.0 15.2 88.7 15.2 C70.1 15.2 70.1 16.9 51.4 16.9 C25.7 16.9 25.7 13.2 0.0 13.2 Z";

/** Closes off the bottom of a dark bar with an uneven, marker-drawn edge. */
export function SketchEdge({ className = "", color = "currentColor" }: SketchProps) {
  return (
    <svg
      className={`sketch sketch-edge ${className}`}
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={EDGE_PATH} fill={color} filter="url(#sketch-edge)" />
    </svg>
  );
}

export function SketchPill({ className = "", color = "currentColor", strokeWidth = 4 }: SketchProps) {
  return (
    <svg
      className={`sketch sketch-pill ${className}`}
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="3" y="3" width="194" height="54" rx="27"
        fill="none" stroke={color} strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke" filter="url(#sketch-frame)"
      />
    </svg>
  );
}

/** Rectangular marker-style frame (sharpie border) for buttons and cards. */
export function SketchRect({ className = "", color = "currentColor", strokeWidth = 4 }: SketchProps) {
  return (
    <svg
      className={`sketch sketch-rect ${className}`}
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Slightly imperfect path so the displacement filter has character on all sides */}
      <path
        d="M5.2 6.1
           C 28 4.6, 72 5.4, 118 4.8
           S 176 5.9, 194.4 5.2
           L 195.1 7.4
           C 196.4 18, 195.6 30, 196.2 42
           S 195.8 52, 194.6 54.8
           L 192.1 55.4
           C 168 56.8, 124 55.6, 78 56.2
           S 24 55.1, 5.6 55.6
           L 4.4 53.2
           C 3.1 42, 4.2 28, 3.6 17
           S 4.0 8.2, 5.2 6.1 Z"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        filter="url(#sketch-frame)"
      />
    </svg>
  );
}

export function SketchBubble({
  className = "",
  color = "#090909",
  fill = "#fffaf0",
  strokeWidth = 4,
}: SketchProps & { fill?: string }) {
  return (
    <svg
      className={`sketch sketch-bubble ${className}`}
      viewBox="0 0 262 200"
      aria-hidden="true"
      focusable="false"
    >
      <g filter="url(#sketch-frame)">
        <path
          d="M120 12 C182 12, 226 44, 226 90 C226 132, 186 164, 128 166 L58 192 L72 160 C36 148, 14 122, 14 90 C14 44, 58 12, 120 12 Z"
          fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round"
        />
      </g>
      <g fill="none" stroke={color} strokeWidth={strokeWidth * 0.8} strokeLinecap="round" filter="url(#sketch-stroke)">
        <path d="M232 44 L246 30" />
        <path d="M236 77 L253 73" />
        <path d="M232 108 L247 118" />
      </g>
    </svg>
  );
}

export function MarkerUnderline({ className = "", color = "currentColor", strokeWidth = 7 }: SketchProps) {
  return (
    <svg
      className={`sketch marker-underline ${className}`}
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 13 C 62 7, 118 17, 172 11 S 272 12, 295 9"
        fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
        vectorEffect="non-scaling-stroke" filter="url(#sketch-stroke)"
      />
    </svg>
  );
}

export function SketchCross({ className = "", color = "currentColor", strokeWidth = 5 }: SketchProps) {
  return (
    <svg
      className={`sketch sketch-cross ${className}`}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M9 9 L31 31 M31 9 L9 31"
        fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
        filter="url(#sketch-stroke)"
      />
    </svg>
  );
}
