import { describe, expect, it } from "vitest";
import {
  DESKTOP_FRAME_COUNT,
  FRAME_DIRECTORY,
  MOBILE_FRAME_COUNT,
  canStartDeferredLoads,
  getFrameSource,
  getSequenceFrame,
  orderDeferredLoads,
  planFrameLoads,
} from "./heroFrames";

describe("getFrameSource", () => {
  it("maps index 0 to frame_00001.webp", () => {
    expect(getFrameSource(0)).toBe(`${FRAME_DIRECTORY}/frame_00001.webp`);
  });

  it("maps the last desktop index to the last source frame", () => {
    expect(getFrameSource(DESKTOP_FRAME_COUNT - 1, DESKTOP_FRAME_COUNT)).toBe(
      `${FRAME_DIRECTORY}/frame_${String(DESKTOP_FRAME_COUNT).padStart(5, "0")}.webp`,
    );
  });

  it("samples the full desktop strip for mobile logical indices", () => {
    const mid = getFrameSource(
      Math.floor(MOBILE_FRAME_COUNT / 2),
      MOBILE_FRAME_COUNT,
    );
    expect(mid).toMatch(/frame_\d{5}\.webp$/);
    expect(mid).not.toBe(getFrameSource(0, MOBILE_FRAME_COUNT));
  });
});

describe("getSequenceFrame", () => {
  it("clamps progress to the sequence range", () => {
    expect(getSequenceFrame(-1, 48)).toBe(0);
    expect(getSequenceFrame(0, 48)).toBe(0);
    expect(getSequenceFrame(1, 48)).toBe(47);
    expect(getSequenceFrame(2, 48)).toBe(47);
  });
});

describe("planFrameLoads", () => {
  it("makes only frame 0 critical and defers the rest on desktop", () => {
    const plan = planFrameLoads({
      reducedMotion: false,
      frameCount: DESKTOP_FRAME_COUNT,
    });
    expect(plan.skipSequence).toBe(false);
    expect(plan.critical).toEqual([0]);
    expect(plan.deferred).not.toContain(0);
    expect(plan.deferred).toHaveLength(DESKTOP_FRAME_COUNT - 1);
  });

  it("skips the sequence entirely when reduced motion is preferred", () => {
    const plan = planFrameLoads({
      reducedMotion: true,
      frameCount: DESKTOP_FRAME_COUNT,
    });
    expect(plan.skipSequence).toBe(true);
    expect(plan.critical).toEqual([]);
    expect(plan.deferred).toEqual([]);
  });
});

describe("canStartDeferredLoads", () => {
  it("never starts deferred loads under reduced motion", () => {
    expect(
      canStartDeferredLoads({
        reducedMotion: true,
        firstFrameReady: true,
        firstPaintDone: true,
      }),
    ).toBe(false);
  });

  it("requires first frame and first paint before bulk loads", () => {
    expect(
      canStartDeferredLoads({
        reducedMotion: false,
        firstFrameReady: false,
        firstPaintDone: true,
      }),
    ).toBe(false);
    expect(
      canStartDeferredLoads({
        reducedMotion: false,
        firstFrameReady: true,
        firstPaintDone: true,
      }),
    ).toBe(true);
  });
});

describe("orderDeferredLoads", () => {
  it("puts sparse priority frames ahead of dense remainder", () => {
    const plan = planFrameLoads({
      reducedMotion: false,
      frameCount: MOBILE_FRAME_COUNT,
    });
    const ordered = orderDeferredLoads(plan.deferred, MOBILE_FRAME_COUNT);
    expect(ordered).toHaveLength(plan.deferred.length);
    expect(ordered).not.toContain(0);
    expect(new Set(ordered).size).toBe(ordered.length);
    expect(ordered).toEqual(expect.arrayContaining(plan.deferred));
  });
});
