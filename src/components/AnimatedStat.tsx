import { useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ParsedStatValue = {
  decimals: number;
  prefix: string;
  suffix: string;
  target: number;
};

function parseStatValue(value: string): ParsedStatValue | null {
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const numericPart = match[2];

  return {
    decimals: numericPart.includes(".") ? numericPart.split(".")[1].length : 0,
    prefix: match[1],
    suffix: match[3],
    target: Number(numericPart),
  };
}

function formatStatValue(parsedValue: ParsedStatValue, value: number) {
  return `${parsedValue.prefix}${value.toFixed(parsedValue.decimals)}${parsedValue.suffix}`;
}

type AnimatedStatProps = {
  index: number;
  label: string;
  reducedMotion: boolean;
  value: string;
};

export function AnimatedStat({ index, label, reducedMotion, value }: AnimatedStatProps) {
  const statRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLElement>(null);
  const parsedValue = useMemo(() => parseStatValue(value), [value]);

  useGSAP(
    () => {
      const valueElement = valueRef.current;
      if (!valueElement || !parsedValue) return;

      if (reducedMotion) {
        valueElement.textContent = value;
        return;
      }

      const counter = { value: 0 };
      valueElement.textContent = formatStatValue(parsedValue, counter.value);

      gsap.to(counter, {
        value: parsedValue.target,
        duration: 1.35,
        delay: index * 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statRef.current,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          valueElement.textContent = formatStatValue(parsedValue, counter.value);
        },
        onComplete: () => {
          valueElement.textContent = value;
        },
      });
    },
    { scope: statRef, dependencies: [index, parsedValue, reducedMotion, value] },
  );

  return (
    <div className="stat" ref={statRef} data-reveal>
      <strong ref={valueRef} aria-label={value}>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
