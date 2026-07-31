/**
 * Optional scroll-frame sequence kit.
 *
 * 1. Export a WebP frame sequence into assets/hero-frames/ (frame_00001.webp …)
 * 2. Set FRAME_SEQUENCE_ENABLED = true
 * 3. Set DESKTOP_FRAME_COUNT to the number of source files on disk
 * 4. Wire HeroMedia into Hero (see prompts/animation/frame-sequence-hero.md)
 */

/** Flip to true only after frames exist under FRAME_DIRECTORY. */
export const FRAME_SEQUENCE_ENABLED = false;

/** Desktop sequence length (source frame files on disk). */
export const DESKTOP_FRAME_COUNT = 120;

/** Mobile sequence samples fewer frames for bandwidth. */
export const MOBILE_FRAME_COUNT = 48;

/** Public path to the frame folder (served from assets/). */
export const FRAME_DIRECTORY = "/hero-frames";

/**
 * Map a logical sequence index (0..frameCount-1) to a source webp URL.
 * Mobile uses fewer logical frames but samples the full desktop sequence.
 */
export function getFrameSource(
  index: number,
  frameCount: number = DESKTOP_FRAME_COUNT,
): string {
  const sourceIndex = Math.round(
    (index / Math.max(1, frameCount - 1)) * (DESKTOP_FRAME_COUNT - 1),
  );
  return `${FRAME_DIRECTORY}/frame_${String(sourceIndex + 1).padStart(5, "0")}.webp`;
}

export function getSequenceFrame(progress: number, frameCount: number): number {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  return Math.round(clampedProgress * (frameCount - 1));
}

export type FrameLoadPlan = {
  critical: number[];
  deferred: number[];
  skipSequence: boolean;
};

export function planFrameLoads(options: {
  reducedMotion: boolean;
  frameCount: number;
}): FrameLoadPlan {
  if (options.reducedMotion || options.frameCount <= 0) {
    return { critical: [], deferred: [], skipSequence: true };
  }

  const critical = [0];
  const deferred: number[] = [];
  for (let i = 1; i < options.frameCount; i += 1) {
    deferred.push(i);
  }
  return { critical, deferred, skipSequence: false };
}

export function canStartDeferredLoads(options: {
  reducedMotion: boolean;
  firstFrameReady: boolean;
  firstPaintDone: boolean;
}): boolean {
  if (options.reducedMotion) return false;
  return options.firstFrameReady && options.firstPaintDone;
}

export function getSparsePriorityIndices(frameCount: number): number[] {
  if (frameCount <= 1) return frameCount === 1 ? [0] : [];
  const indices = Array.from({ length: 9 }, (_, index) =>
    Math.round((index / 8) * (frameCount - 1)),
  );
  return [...new Set(indices)];
}

export function orderDeferredLoads(
  deferred: number[],
  frameCount: number,
): number[] {
  const priority = new Set(
    getSparsePriorityIndices(frameCount).filter((i) => i > 0),
  );
  const head = deferred.filter((i) => priority.has(i));
  const tail = deferred.filter((i) => !priority.has(i));
  return [...head, ...tail];
}
