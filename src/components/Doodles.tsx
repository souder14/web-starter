type DoodleProps = {
  kind?: "star" | "arrow" | "crown" | "bolt" | "burst" | "scribble";
  className?: string;
  color?: string;
};

export function Doodle({
  kind = "star",
  className = "",
  color = "currentColor",
}: DoodleProps) {
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      className={`doodle ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      data-doodle
    >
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
    </svg>
  );
}
