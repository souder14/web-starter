import { useId } from "react";

type DoodleProps = {
  kind?:
    | "star"
    | "arrow"
    | "crown"
    | "bolt"
    | "burst"
    | "scribble"
    | "markerStar"
    | "zigzag"
    | "loop"
    | "flower"
    | "cross"
    | "spiral"
    | "swipe"
    | "sprinkles";
  className?: string;
  color?: string;
  animated?: boolean;
};

export function Doodle({
  kind = "star",
  className = "",
  color = "currentColor",
  animated = true,
}: DoodleProps) {
  const filterId = `marker-${useId().replace(/:/g, "")}`;
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 5.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    filter: `url(#${filterId})`,
  };

  const markerFill = {
    fill: color,
    filter: `url(#${filterId})`,
  };

  return (
    <svg
      className={`doodle ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      data-doodle={animated ? true : undefined}
    >
      <defs>
        <filter id={filterId} x="-18%" y="-18%" width="136%" height="136%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.025 0.11"
            numOctaves="2"
            seed="7"
            result="markerNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="markerNoise"
            scale="1.8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      {kind === "star" && (
        <path {...common} d="m50 7 10 28 29 1-23 18 8 30-24-17-25 17 9-29L10 37l30-1Z" />
      )}
      {kind === "arrow" && (
        <>
          <path {...common} d="M10 74c24-3 43-12 60-33" />
          <path {...common} d="m54 39 22-7-3 23" />
          <path {...common} strokeWidth="2.5" d="M10 82c20 0 39-5 53-16" />
        </>
      )}
      {kind === "crown" && (
        <>
          <path {...common} d="m13 74 7-45 22 20 13-35 15 35 20-22-3 47Z" />
          <path {...common} d="M17 84h68" />
        </>
      )}
      {kind === "bolt" && (
        <path
          fill={color}
          stroke="#0a0a0a"
          strokeWidth="4"
          d="M53 4 17 57h26l-7 39 47-59H57Z"
        />
      )}
      {kind === "burst" && (
        <>
          <path {...common} d="M50 5v22M50 73v22M5 50h22M73 50h22" />
          <path {...common} d="m18 18 16 16m32 32 16 16m0-64L66 34M34 66 18 82" />
        </>
      )}
      {kind === "scribble" && (
        <>
          <path {...common} d="M7 72c11-18 22-32 35-42 8-6 5 21 16 13 7-5 13-19 21-15 9 5-1 23 14 18" />
          <path {...common} strokeWidth="2.5" d="M9 82c20-7 43-9 78-4" />
        </>
      )}
      {kind === "markerStar" && (
        <>
          <path
            {...markerFill}
            d="M49 4 59 34 84 13 67 40 98 42 69 53 91 77 62 65 57 98 46 67 19 91 34 61 3 68 31 48 7 29 38 37Z"
          />
          <path d="m17 24 16 11M76 76l9 8M9 55l12-2" stroke={color} strokeWidth="2.2" strokeLinecap="round" opacity=".72" />
        </>
      )}
      {kind === "zigzag" && (
        <>
          <path {...common} strokeWidth="10" d="M10 22 42 39 18 57 54 72 86 48" />
          <path {...common} strokeWidth="3" opacity=".34" d="M12 18 44 37 21 59 55 76 89 51" />
        </>
      )}
      {kind === "loop" && (
        <>
          <path {...common} strokeWidth="8" d="M12 61c5-32 32-45 52-30 19 15 3 42-19 40-20-2-21-26-5-37 18-12 39 4 48 26" />
          <path d="M16 65c22 10 50 12 73 2" stroke={color} strokeWidth="2.4" strokeLinecap="round" opacity=".48" />
        </>
      )}
      {kind === "flower" && (
        <>
          <path {...common} strokeWidth="7" d="M50 45c-24-8-25-31-9-33 13-2 13 16 11 29 7-25 28-31 35-17 7 15-12 24-31 24 25 1 34 20 23 31-12 11-26-7-30-25 2 25-18 38-31 26-13-13 5-29 26-31-24-1-36-19-25-31 12-12 28 5 31 27Z" />
          <circle {...markerFill} cx="51" cy="49" r="7" />
        </>
      )}
      {kind === "cross" && (
        <>
          <path {...common} strokeWidth="12" d="M22 19c17 19 37 39 59 63M81 17C62 37 43 59 20 83" />
          <path d="M25 15 84 79" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity=".38" />
        </>
      )}
      {kind === "spiral" && (
        <path {...common} strokeWidth="7" d="M85 56C79 84 35 91 16 65-2 39 27 11 57 18c30 8 34 43 12 56-20 13-46-1-44-21 1-18 24-29 38-18 12 10 5 29-8 31-12 1-20-12-13-20" />
      )}
      {kind === "swipe" && (
        <>
          <path {...common} strokeWidth="13" d="M8 66C28 54 51 45 90 32" />
          <path {...common} strokeWidth="7" d="M13 79C38 64 60 54 85 48" />
          <path d="M22 84 78 61" stroke={color} strokeWidth="2" strokeLinecap="round" opacity=".5" />
        </>
      )}
      {kind === "sprinkles" && (
        <g {...common} strokeWidth="7">
          <path d="m14 25 9 6M43 11l1 13M73 21l-7 11M84 49l12 1M69 74l8 11M39 78l-3 13M13 66l10-5" />
        </g>
      )}
    </svg>
  );
}
