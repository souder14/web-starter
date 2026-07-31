import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  DESKTOP_FRAME_COUNT,
  FRAME_SEQUENCE_ENABLED,
  MOBILE_FRAME_COUNT,
  canStartDeferredLoads,
  getFrameSource,
  getSequenceFrame,
  orderDeferredLoads,
  planFrameLoads,
} from "../lib/heroFrames";

gsap.registerPlugin(ScrollTrigger);

function drawCover(
  context: CanvasRenderingContext2D,
  image: CanvasImageSource & {
    naturalWidth?: number;
    naturalHeight?: number;
    width?: number;
    height?: number;
  },
  canvas: HTMLCanvasElement,
  focusX = 0.5,
  focusY = 0.5,
) {
  const sourceWidth =
    "naturalWidth" in image && image.naturalWidth
      ? image.naturalWidth
      : (image as HTMLImageElement).width;
  const sourceHeight =
    "naturalHeight" in image && image.naturalHeight
      ? image.naturalHeight
      : (image as HTMLImageElement).height;
  if (!sourceWidth || !sourceHeight) return;

  const scale = Math.max(
    canvas.width / sourceWidth,
    canvas.height / sourceHeight,
  );
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  const overflowX = Math.max(0, width - canvas.width);
  const overflowY = Math.max(0, height - canvas.height);
  const x = -overflowX * Math.max(0, Math.min(1, focusX));
  const y = -overflowY * Math.max(0, Math.min(1, focusY));

  context.fillStyle = "#0a0a0b";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image as CanvasImageSource, x, y, width, height);
}

function waitForFirstPaint(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

type HeroMediaProps = {
  triggerRef: RefObject<HTMLElement | null>;
};

/**
 * Optional canvas frame-scrub hero. Requires FRAME_SEQUENCE_ENABLED and
 * WebP frames under assets matching FRAME_DIRECTORY / DESKTOP_FRAME_COUNT.
 */
export function HeroMedia({ triggerRef }: HeroMediaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const imagesRef = useRef<Array<HTMLImageElement | undefined>>([]);
  const activeFrameRef = useRef(0);
  const renderedFrameRef = useRef(-1);
  const canvasReadyRef = useRef(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const desktopSequence = useMediaQuery("(min-width: 768px)");
  const sequenceFrameCount = desktopSequence
    ? DESKTOP_FRAME_COUNT
    : MOBILE_FRAME_COUNT;
  const sequenceEnabled =
    FRAME_SEQUENCE_ENABLED && !reducedMotion && sequenceFrameCount > 0;

  useEffect(() => {
    const loadPlan = planFrameLoads({
      reducedMotion: !sequenceEnabled,
      frameCount: sequenceFrameCount,
    });

    if (loadPlan.skipSequence || !sequenceEnabled) {
      imagesRef.current = [];
      activeFrameRef.current = 0;
      renderedFrameRef.current = -1;
      canvasReadyRef.current = false;
      return;
    }

    let cancelled = false;
    let completed = 0;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });
    if (!canvas || !context) return;

    imagesRef.current = [];
    activeFrameRef.current = 0;
    renderedFrameRef.current = -1;
    canvasReadyRef.current = false;

    // Defer React state resets to avoid synchronous setState-in-effect lint/cascades.
    const resetTask = window.setTimeout(() => {
      if (cancelled) return;
      setLoadedCount(0);
      setFirstFrameReady(false);
    }, 0);

    const markCanvasReady = () => {
      if (cancelled || canvasReadyRef.current) return;
      canvasReadyRef.current = true;
      setFirstFrameReady(true);
    };

    const renderFrame = (requestedIndex: number) => {
      const index = Math.max(0, Math.min(sequenceFrameCount - 1, requestedIndex));
      activeFrameRef.current = index;
      if (imagesRef.current[index] && renderedFrameRef.current === index) return;

      let nearest: HTMLImageElement | undefined = imagesRef.current[index];
      let nearestIndex = nearest ? index : -1;
      let nearestDistance = nearest ? 0 : Number.POSITIVE_INFINITY;
      for (let i = 0; i < imagesRef.current.length; i += 1) {
        const image = imagesRef.current[i];
        if (!image) continue;
        const distance = Math.abs(i - index);
        if (distance < nearestDistance) {
          nearest = image;
          nearestIndex = i;
          nearestDistance = distance;
          if (distance === 0) break;
        }
      }

      const maximumFallbackDistance = Math.ceil((sequenceFrameCount - 1) / 8);
      if (
        nearestDistance > maximumFallbackDistance ||
        (renderedFrameRef.current >= 0 &&
          Math.abs(renderedFrameRef.current - index) < nearestDistance)
      ) {
        return;
      }

      if (nearest?.complete && nearest.naturalWidth > 0) {
        drawCover(context, nearest, canvas, 0.5, 0.5);
        renderedFrameRef.current = nearestIndex;
        if (nearestIndex === 0 || canvasReadyRef.current) markCanvasReady();
      }
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(bounds.width * pixelRatio));
      canvas.height = Math.max(1, Math.round(bounds.height * pixelRatio));
      renderedFrameRef.current = -1;
      renderFrame(activeFrameRef.current);
    };

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);
    resizeCanvas();

    const loadFrame = (index: number, options?: { highPriority?: boolean }) =>
      new Promise<void>((resolve) => {
        if (imagesRef.current[index]) {
          resolve();
          return;
        }
        const image = new Image();
        image.decoding = options?.highPriority ? "sync" : "async";
        if (options?.highPriority) {
          try {
            image.fetchPriority = "high";
          } catch {
            /* older browsers */
          }
        }
        image.src = getFrameSource(index, sequenceFrameCount);

        const markComplete = () => {
          if (!cancelled) {
            completed += 1;
            setLoadedCount(completed);
          }
          resolve();
        };

        const commit = async () => {
          if (cancelled) {
            resolve();
            return;
          }
          try {
            if (typeof image.decode === "function") await image.decode();
          } catch {
            /* still try to draw if pixels exist */
          }
          if (cancelled) {
            resolve();
            return;
          }
          if (image.naturalWidth > 0) {
            imagesRef.current[index] = image;
            if (index === 0) {
              renderFrame(activeFrameRef.current);
              markCanvasReady();
            } else if (index === activeFrameRef.current) {
              renderFrame(index);
            }
          }
          markComplete();
        };

        if (image.complete && image.naturalWidth > 0) {
          void commit();
          return;
        }
        image.onload = () => {
          void commit();
        };
        image.onerror = markComplete;
      });

    const preloadFrames = async () => {
      const poster = posterRef.current;
      if (
        poster &&
        poster.complete &&
        poster.naturalWidth > 0 &&
        !imagesRef.current[0]
      ) {
        imagesRef.current[0] = poster;
        completed += 1;
        setLoadedCount(completed);
        renderFrame(0);
        markCanvasReady();
      } else {
        for (const index of loadPlan.critical) {
          if (cancelled) return;
          await loadFrame(index, { highPriority: true });
        }
      }

      await waitForFirstPaint();
      if (cancelled) return;
      if (
        !canStartDeferredLoads({
          reducedMotion: false,
          firstFrameReady: true,
          firstPaintDone: true,
        })
      ) {
        return;
      }

      const ordered = orderDeferredLoads(loadPlan.deferred, sequenceFrameCount);
      const priorityBatch = ordered.slice(0, Math.min(16, ordered.length));
      const remainder = ordered.slice(priorityBatch.length);
      await Promise.all(priorityBatch.map((index) => loadFrame(index)));
      if (cancelled) return;
      for (let start = 0; start < remainder.length && !cancelled; start += 20) {
        const batch = remainder.slice(start, start + 20);
        await Promise.all(batch.map((index) => loadFrame(index)));
        await new Promise((resolve) => window.setTimeout(resolve, 8));
      }
    };

    void preloadFrames();

    const renderProgress = (progress: number) => {
      const normalizedProgress = window.scrollY <= 0 ? 0 : progress;
      renderFrame(getSequenceFrame(normalizedProgress, sequenceFrameCount));
    };

    const sequenceTrigger = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      onUpdate: (self) => renderProgress(self.progress),
      onRefresh: (self) => renderProgress(self.progress),
    });
    renderProgress(sequenceTrigger.progress);

    const handleVisibility = () => {
      if (document.hidden) return;
      ScrollTrigger.update();
      renderProgress(sequenceTrigger.progress);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      window.clearTimeout(resetTask);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      sequenceTrigger.kill();
      imagesRef.current = [];
      renderedFrameRef.current = -1;
      canvasReadyRef.current = false;
    };
  }, [sequenceEnabled, sequenceFrameCount, triggerRef]);

  if (!FRAME_SEQUENCE_ENABLED) {
    return <div className="hero-media hero-media--placeholder" aria-hidden="true" />;
  }

  return (
    <div className="hero-media" aria-hidden="true">
      <img
        ref={posterRef}
        className={`hero-poster ${sequenceEnabled && firstFrameReady ? "hero-poster--hidden" : ""}`}
        src={getFrameSource(0)}
        alt=""
        width="1280"
        height="720"
        fetchPriority="high"
        decoding="async"
      />
      {sequenceEnabled ? (
        <canvas
          ref={canvasRef}
          className={`hero-canvas ${firstFrameReady ? "hero-canvas--ready" : ""}`}
        />
      ) : null}
      <div className="hero-media__scrim" />
      {sequenceEnabled && loadedCount < sequenceFrameCount ? (
        <div className="sequence-loader" aria-hidden="true">
          <span
            style={{
              transform: `scaleX(${Math.max(0.04, loadedCount / sequenceFrameCount)})`,
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
