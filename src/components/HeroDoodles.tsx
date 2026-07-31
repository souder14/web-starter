import type { CSSProperties } from "react";

type DoodleCrop = {
  id: string;
  viewBox: [x: number, y: number, width: number, height: number];
};

const SOURCE_WIDTH = 1200;
const SOURCE_HEIGHT = 896;
const CROP_BLEED = 18;

const sourceDoodleCrops: DoodleCrop[] = [
  { id: "bolt", viewBox: [185, 68, 145, 235] },
  { id: "crown", viewBox: [790, 78, 170, 165] },
  { id: "star-upper-right", viewBox: [928, 218, 135, 180] },
  { id: "spark-upper-right", viewBox: [1075, 272, 125, 145] },
  { id: "star-left", viewBox: [58, 418, 220, 200] },
  { id: "star-center", viewBox: [620, 480, 165, 160] },
  { id: "spark-right", viewBox: [1020, 392, 120, 130] },
  { id: "spark-center", viewBox: [495, 605, 110, 125] },
  { id: "star-lower-left", viewBox: [74, 688, 190, 165] },
  { id: "spark-lower", viewBox: [570, 680, 125, 135] },
];

function addCropBleed([x, y, width, height]: DoodleCrop["viewBox"]): DoodleCrop["viewBox"] {
  const left = Math.max(0, x - CROP_BLEED);
  const top = Math.max(0, y - CROP_BLEED);
  const right = Math.min(SOURCE_WIDTH, x + width + CROP_BLEED);
  const bottom = Math.min(SOURCE_HEIGHT, y + height + CROP_BLEED);

  return [left, top, right - left, bottom - top];
}

const doodleCrops = sourceDoodleCrops.map(({ id, viewBox }) => ({
  id,
  viewBox: addCropBleed(viewBox),
}));

function positionFromCrop([x, y, width, height]: DoodleCrop["viewBox"]): CSSProperties {
  return {
    left: `${(x / SOURCE_WIDTH) * 100}%`,
    top: `${(y / SOURCE_HEIGHT) * 100}%`,
    width: `${(width / SOURCE_WIDTH) * 100}%`,
    height: `${(height / SOURCE_HEIGHT) * 100}%`,
  };
}

export function HeroDoodles() {
  return (
    <div className="hero__doodle-layer" aria-hidden="true">
      {doodleCrops.map(({ id, viewBox }) => (
        <svg
          className={`hero__doodle hero__doodle--${id}`}
          key={id}
          viewBox={viewBox.join(" ")}
          style={positionFromCrop(viewBox)}
          focusable="false"
          data-hero-doodle
        >
          <image
            href="/images/hero/doodles.svg"
            width={SOURCE_WIDTH}
            height={SOURCE_HEIGHT}
          />
        </svg>
      ))}
    </div>
  );
}
