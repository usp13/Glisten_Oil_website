"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, CheckCircle2, FileDown } from "lucide-react";

export const TOTAL_FRAMES = 300;
export const FRAME_PATH = (index: number) =>
  `/frames/frame_${String(index).padStart(4, "0")}.webp`;

export interface StoryBeat {
  id: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  badgeLabel: string;
  badgeSublabel: string;
  range: [number, number]; // Normalized scroll progress [start, end] in 0..1
  align?: "left" | "center" | "right";
  verticalAlign?: "center" | "bottom";
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string; icon?: "download" | "none" };
  badges?: string[];
}

const DEFAULT_BEATS: StoryBeat[] = [
  {
    id: "beat-hero",
    eyebrow: "Glisten International • Gujarat, India",
    title: "Pure Golden Oil.",
    highlight: "Global Standard.",
    description:
      "Refining and exporting FSG, Pale Pressed, Cold Pressed Virgin, and BP/USP/EP Castor Oils to 35+ countries.",
    badgeLabel: "Pure Origin",
    badgeSublabel: "Gujarat, India • Export Grade",
    range: [0, 0.18],
    align: "left",
    verticalAlign: "center",
    primaryCta: { label: "Request Bulk Quote", href: "/quote" },
    secondaryCta: { label: "Explore Grades", href: "/products" },
    badges: ["ISO 9001 & GMP", "REACH Registered"],
  },
  {
    id: "beat-origin",
    eyebrow: "01 • Farm-to-Port Heritage",
    title: "Single-Origin Seeds.",
    highlight: "Zero-Waste Pressing.",
    description:
      "Harvested across Gujarat with direct smallholder partnerships—preserving full ricinoleic purity from intake to refining.",
    badgeLabel: "Cold Pressed",
    badgeSublabel: "Zero-Waste Botanical Craft",
    range: [0.24, 0.46],
    align: "left",
    verticalAlign: "center",
  },
  {
    id: "beat-quality",
    eyebrow: "02 • Analytical Precision",
    title: "88%+ Ricinoleic Acid.",
    highlight: "Lab-Verified Every Lot.",
    description:
      "In-house GC-FID fatty-acid profiling, Lovibond color checks, and low-moisture controls deliver seamless customs clearance worldwide.",
    badgeLabel: "Lab Verified",
    badgeSublabel: "88%+ Ricinoleic Acid Purity",
    range: [0.54, 0.76],
    align: "right",
    verticalAlign: "center",
  },
  {
    id: "beat-cta",
    eyebrow: "03 • Global Export Desk",
    title: "Shipped to 35+ Countries.",
    highlight: "Ready for Bulk Export.",
    description:
      "Drums, IBC totes, 22 MT flexitanks, and heated ISO tanks dispatched weekly from Mundra & Kandla ports.",
    badgeLabel: "Global Export",
    badgeSublabel: "35+ Countries • Mundra Port",
    range: [0.84, 1.0],
    align: "center",
    verticalAlign: "bottom",
    primaryCta: { label: "Build an RFQ Quote", href: "/quote" },
    secondaryCta: { label: "Download TDS / MSDS", href: "/resources", icon: "download" },
  },
];

// Normalized watermark center & size in the 1920x1080 source frames
// Measured: x=1705..1775, y=865..934 (center x=1740, y=900)
const WATERMARK_NORM = {
  cx: 1740 / 1920,
  cy: 900 / 1080,
  w: 112 / 1920,
  h: 112 / 1080,
};

export interface ScrollVideoHeroProps {
  totalFrames?: number;
  framePath?: (index: number) => string;
  mobileFramePath?: (index: number) => string;
  /** Serializable folder path for Server Components (e.g. "/frames-mobile"). */
  mobileFramesDir?: string;
  /** Percentage (0–100) of frames required before dismissing the loader overlay. */
  minReadyPercent?: number;
  /** Scroll distance (in px) the pinned sequence scrubs across. */
  scrollDistance?: number;
  /** Scrub inertia passed to GSAP ScrollTrigger. */
  scrub?: number;
  /** Batch concurrency when preloading frames. */
  concurrency?: number;
  /** Frame index (1-based) shown statically under prefers-reduced-motion. */
  reducedMotionFrame?: number;
  beats?: StoryBeat[];
}

export function ScrollVideoHero({
  totalFrames = TOTAL_FRAMES,
  framePath = FRAME_PATH,
  mobileFramePath,
  mobileFramesDir,
  minReadyPercent = 20,
  scrollDistance = 4200,
  scrub = 0.6,
  concurrency = 16,
  reducedMotionFrame = 1,
  beats = DEFAULT_BEATS,
}: ScrollVideoHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const badgeBoxRef = useRef<HTMLDivElement>(null);
  const badgeTitleRef = useRef<HTMLSpanElement>(null);
  const badgeSubtitleRef = useRef<HTMLSpanElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastBadgeBeatRef = useRef<number>(-1);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(totalFrames).fill(null));
  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const activeBeatIndexRef = useRef<number>(0);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Helper: draw image with center-crop "object-fit: cover" math
  const drawImageCover = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth === 0 || cssHeight === 0) return;

    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) return;

    const srcRatio = srcW / srcH;
    const dstRatio = targetW / targetH;

    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (dstRatio > srcRatio) {
      drawW = targetW;
      drawH = targetW / srcRatio;
      offsetY = (targetH - drawH) / 2;
    } else {
      drawH = targetH;
      drawW = targetH * srcRatio;
      offsetX = (targetW - drawW) / 2;
    }

    ctx.fillStyle = "#1F1A15";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

    // Keep the contextual golden-brown badge pixel-locked over the bottom-right video corner
    const badgeEl = badgeBoxRef.current;
    if (badgeEl) {
      const cssDrawW = drawW / dpr;
      const cssDrawH = drawH / dpr;
      const cssOffsetX = offsetX / dpr;
      const cssOffsetY = offsetY / dpr;

      const wmCenterX = cssOffsetX + cssDrawW * WATERMARK_NORM.cx;
      const wmCenterY = cssOffsetY + cssDrawH * WATERMARK_NORM.cy;
      const wmMinW = Math.max(196, cssDrawW * WATERMARK_NORM.w * 1.9);
      const wmMinH = Math.max(76, cssDrawH * WATERMARK_NORM.h * 0.92);

      // Hide gracefully if cover crop pushes the watermark completely outside viewport on narrow phones
      const visible =
        wmCenterX < cssWidth + 24 &&
        wmCenterX > -24 &&
        wmCenterY < cssHeight + 24 &&
        wmCenterY > -24;

      if (!visible) {
        badgeEl.style.display = "none";
      } else {
        badgeEl.style.display = "flex";
        const left = Math.max(12, Math.min(cssWidth - wmMinW - 14, wmCenterX - wmMinW / 2));
        const top = Math.max(12, Math.min(cssHeight - wmMinH - 14, wmCenterY - wmMinH / 2));
        badgeEl.style.left = `${Math.round(left)}px`;
        badgeEl.style.top = `${Math.round(top)}px`;
        badgeEl.style.minWidth = `${Math.round(wmMinW)}px`;
        badgeEl.style.minHeight = `${Math.round(wmMinH)}px`;
      }
    }
  };

  // Helper: find exact frame or nearest successfully loaded frame so canvas never flashes blank
  const getBestImage = (frameIdx: number): HTMLImageElement | null => {
    const imgs = imagesRef.current;
    const clamped = Math.max(0, Math.min(totalFrames - 1, frameIdx));
    const exact = imgs[clamped];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;

    for (let offset = 1; offset < totalFrames; offset++) {
      const prev = clamped - offset;
      if (prev >= 0) {
        const candidate = imgs[prev];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) return candidate;
      }
      const next = clamped + offset;
      if (next < totalFrames) {
        const candidate = imgs[next];
        if (candidate && candidate.complete && candidate.naturalWidth > 0) return candidate;
      }
    }
    return null;
  };

  const renderFrame = (frameIdx: number, force = false) => {
    const rounded = Math.max(0, Math.min(totalFrames - 1, Math.round(frameIdx)));
    currentFrameRef.current = rounded;
    if (!force && rounded === lastDrawnFrameRef.current) return;

    const img = getBestImage(rounded);
    if (!img) return;
    drawImageCover(img);
    lastDrawnFrameRef.current = rounded;
  };

  // Preload frame 1 immediately, then stream remaining frames in concurrent batches
  useEffect(() => {
    let cancelled = false;
    const imgs: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null);
    imagesRef.current = imgs;
    lastDrawnFrameRef.current = -1;

    const hasMobile = Boolean(mobileFramePath || mobileFramesDir);
    const useMobile =
      hasMobile &&
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches;
    const resolvePath = useMobile
      ? mobileFramePath ?? ((i: number) => `${mobileFramesDir}/frame_${String(i).padStart(4, "0")}.webp`)
      : framePath;

    let loadedCount = 0;
    const readyThreshold = Math.max(1, Math.ceil((Math.min(100, Math.max(1, minReadyPercent)) / 100) * totalFrames));

    const loadSingleFrame = (oneBasedIndex: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = resolvePath(oneBasedIndex);

        const finish = (success: boolean) => {
          if (cancelled) {
            resolve();
            return;
          }
          if (success) {
            imgs[oneBasedIndex - 1] = img;
            if (oneBasedIndex === 1 && lastDrawnFrameRef.current === -1) {
              renderFrame(0, true);
            } else if (oneBasedIndex - 1 === currentFrameRef.current) {
              renderFrame(currentFrameRef.current, true);
            }
          }
          loadedCount += 1;
          const pct = Math.min(100, Math.round((loadedCount / totalFrames) * 100));
          setLoadProgress(pct);
          if (loadedCount >= readyThreshold) {
            setIsReady(true);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === "function") {
            img
              .decode()
              .then(() => finish(true))
              .catch(() => finish(true));
          } else {
            finish(true);
          }
        };
        img.onerror = () => finish(false);
      });

    // Load key frame immediately first (frame 1, or reducedMotionFrame under reduced motion)
    const initialFrame = reducedMotion ? Math.max(1, Math.min(totalFrames, reducedMotionFrame)) : 1;

    (async () => {
      await loadSingleFrame(initialFrame);
      if (cancelled) return;
      renderFrame(initialFrame - 1, true);

      if (reducedMotion) {
        setLoadProgress(100);
        setIsReady(true);
        return;
      }

      // Queue remaining frames in concurrent batches
      const queue: number[] = [];
      for (let i = 1; i <= totalFrames; i++) {
        if (i !== initialFrame) queue.push(i);
      }

      let cursor = 0;
      const worker = async () => {
        while (!cancelled && cursor < queue.length) {
          const nextIdx = queue[cursor++];
          await loadSingleFrame(nextIdx);
        }
      };

      const workerCount = Math.min(concurrency, queue.length);
      await Promise.all(Array.from({ length: workerCount }, () => worker()));
      if (!cancelled) {
        setIsReady(true);
        renderFrame(currentFrameRef.current, true);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalFrames, framePath, mobileFramePath, mobileFramesDir, minReadyPercent, concurrency, reducedMotion, reducedMotionFrame]);

  // ResizeObserver + debounced resize to maintain crisp Retina cover rendering
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderFrame(currentFrameRef.current, true);
      }, 60);
    };

    const observer = new ResizeObserver(() => {
      renderFrame(currentFrameRef.current, true);
    });
    observer.observe(stage);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (resizeTimer) clearTimeout(resizeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalFrames]);

  // Update DOM styles for story beats directly (zero React re-renders during scroll)
  const applyBeatsAtProgress = (progress: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    }

    let highestActive = -1;
    beats.forEach((beat, idx) => {
      const el = beatRefs.current[idx];
      if (!el) return;
      const [start, end] = beat.range;
      const span = Math.max(0.01, end - start);
      const fadeInEdge = idx === 0 ? 0 : Math.min(0.06, span * 0.28);
      const fadeOutEdge = idx === beats.length - 1 ? 0 : Math.min(0.06, span * 0.28);

      let opacity = 0;
      let translateY = 0;

      if (progress < start) {
        opacity = 0;
        translateY = 26;
      } else if (fadeInEdge > 0 && progress < start + fadeInEdge) {
        const t = (progress - start) / fadeInEdge;
        opacity = t;
        translateY = (1 - t) * 26;
      } else if (progress <= end - fadeOutEdge) {
        opacity = 1;
        translateY = 0;
      } else if (fadeOutEdge > 0 && progress <= end) {
        const t = (progress - (end - fadeOutEdge)) / fadeOutEdge;
        opacity = 1 - t;
        translateY = -t * 22;
      } else {
        opacity = 0;
        translateY = -22;
      }

      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;

      const interactive = opacity > 0.35;
      el.style.pointerEvents = interactive ? "auto" : "none";
      if (interactive) highestActive = idx;
    });
    activeBeatIndexRef.current = highestActive;

    // Pick closest active beat (or transition midpoint) for the contextual corner badge
    let badgeBeatIdx = 0;
    for (let i = 0; i < beats.length; i++) {
      if (progress >= beats[i].range[0] - 0.03) {
        badgeBeatIdx = i;
      }
    }
    if (badgeBeatIdx !== lastBadgeBeatRef.current && beats[badgeBeatIdx]) {
      lastBadgeBeatRef.current = badgeBeatIdx;
      const b = beats[badgeBeatIdx];
      if (badgeTitleRef.current) badgeTitleRef.current.textContent = b.badgeLabel;
      if (badgeSubtitleRef.current) badgeSubtitleRef.current.textContent = b.badgeSublabel;
    }
  };

  // GSAP ScrollTrigger + Lenis momentum scroll setup (skipped under prefers-reduced-motion)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      applyBeatsAtProgress(0);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Initialize initial beat visibility before first scroll tick
    applyBeatsAtProgress(0);

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const playhead = { frame: 0 };

    const ctx = gsap.context(() => {
      gsap.to(playhead, {
        frame: totalFrames - 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${scrollDistance}`,
          pin: true,
          scrub,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            renderFrame(playhead.frame);
            applyBeatsAtProgress(self.progress);
          },
        },
      });
    }, section);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalFrames, scrollDistance, scrub, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Glisten International showcase"
      className="relative w-full bg-[#1F1A15] overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative w-full h-[100svh] min-h-[560px] max-h-[1200px] overflow-hidden"
      >
        {/* High-DPI WebP Sequence Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          aria-hidden="true"
        />

        {/* Subtle gradient scrims for crisp legibility without washing out golden oil tones */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1F1A15]/75 via-[#1F1A15]/28 to-[#1F1A15]/40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1F1A15]/60 via-transparent to-[#1F1A15]/35 pointer-events-none"
        />

        {/* Storytelling Overlay Beats */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {beats.map((beat, idx) => {
            const alignment =
              beat.align === "center"
                ? "items-center text-center mx-auto"
                : beat.align === "right"
                  ? "items-end text-right ml-auto"
                  : "items-start text-left mr-auto";
            const justifyCta =
              beat.align === "center"
                ? "justify-center"
                : beat.align === "right"
                  ? "justify-end"
                  : "justify-start";

            const vAlign =
              beat.verticalAlign === "bottom"
                ? "justify-end pb-14 sm:pb-16 lg:pb-20"
                : "justify-center pt-16 sm:pt-20 pb-14";
            const maxW =
              beat.align === "center" ? "max-w-2xl" : "max-w-md lg:max-w-[460px]";

            return (
              <div
                key={beat.id}
                ref={(el) => {
                  beatRefs.current[idx] = el;
                }}
                style={{
                  opacity: idx === 0 ? 1 : 0,
                  pointerEvents: idx === 0 ? "auto" : "none",
                }}
                className={`absolute inset-x-5 sm:inset-x-8 lg:inset-x-12 inset-y-0 flex flex-col ${vAlign} will-change-transform`}
              >
                <div className={`${maxW} flex flex-col ${alignment}`}>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1F1A15]/45 backdrop-blur-md px-3.5 sm:px-4 py-1.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DFB271] shrink-0" />
                    <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3E4CA]">
                      {beat.eyebrow}
                    </span>
                  </div>

                  {idx === 0 ? (
                    <h1 className="font-display text-[36px] sm:text-5xl lg:text-[60px] font-medium tracking-tight text-white leading-[1.04] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                      {beat.title}
                      {beat.highlight && (
                        <>
                          <br />
                          <span className="text-[#E3B46F] italic">{beat.highlight}</span>
                        </>
                      )}
                    </h1>
                  ) : (
                    <h2 className="font-display text-[32px] sm:text-4xl lg:text-[52px] font-medium tracking-tight text-white leading-[1.06] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                      {beat.title}
                      {beat.highlight && (
                        <>
                          <br />
                          <span className="text-[#E3B46F] italic">{beat.highlight}</span>
                        </>
                      )}
                    </h2>
                  )}

                  <p className="mt-4 sm:mt-6 text-[14.5px] sm:text-[16.5px] leading-relaxed text-white/90 max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                    {beat.description}
                  </p>

                  {(beat.primaryCta || beat.secondaryCta) && (
                    <div
                      className={`mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto ${justifyCta}`}
                    >
                      {beat.primaryCta && (
                        <Link
                          href={beat.primaryCta.href}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C6934B] hover:bg-[#9A6324] text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium tracking-wide transition-colors shadow-lg"
                        >
                          {beat.primaryCta.label}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                      {beat.secondaryCta && (
                        <Link
                          href={beat.secondaryCta.href}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors"
                        >
                          {beat.secondaryCta.icon === "download" && <FileDown className="w-4 h-4" />}
                          {beat.secondaryCta.label}
                        </Link>
                      )}
                    </div>
                  )}

                  {beat.badges && beat.badges.length > 0 && (
                    <div className={`mt-6 sm:mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/85 ${justifyCta}`}>
                      {beat.badges.map((badge) => (
                        <span key={badge} className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E3B46F]" /> {badge}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Contextual solid brand plate covering the bottom-right corner watermark, synced to active beat */}
        <div
          ref={badgeBoxRef}
          className="absolute z-20 hidden flex-col justify-center rounded-xl bg-[#1F1A15] border border-[#C6934B]/55 px-4 py-3 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)] pointer-events-none select-none"
          style={{ minWidth: 196, minHeight: 76 }}
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E3B46F] shrink-0" />
            <span
              ref={badgeTitleRef}
              className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#E3B46F] whitespace-nowrap"
            >
              {beats[0]?.badgeLabel}
            </span>
          </div>
          <span
            ref={badgeSubtitleRef}
            className="mt-1 text-[12.5px] font-medium text-white/95 leading-snug whitespace-nowrap"
          >
            {beats[0]?.badgeSublabel}
          </span>
        </div>

        {/* Thin golden-brown scroll progress bar */}
        {!reducedMotion && (
          <div className="absolute bottom-0 inset-x-0 h-[3px] bg-white/15 z-20 pointer-events-none">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)" }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#9A6324] via-[#C6934B] to-[#E3B46F]"
            />
          </div>
        )}

        {/* Minimal Preloader Overlay */}
        <div
          aria-hidden={isReady}
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#FFFFFF] transition-opacity duration-700 ${
            isReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="flex flex-col items-center gap-5 px-6 text-center">
            <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#E7DDD0] bg-white flex items-center justify-center shadow-sm">
              <img
                src="/images/glisten-logo.jpeg"
                alt="Glisten International"
                width={56}
                height={56}
                className="w-16 h-16 object-contain mix-blend-multiply scale-110"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A6324]">
                Glisten International
              </p>
              <p className="font-display text-2xl text-[#1F1A15]">Preparing visual showcase</p>
            </div>
            <div className="w-56 h-[3px] rounded-full bg-[#EFE6D8] overflow-hidden">
              <div
                style={{ width: `${loadProgress}%` }}
                className="h-full bg-[#9A6324] transition-all duration-150"
              />
            </div>
            <p className="text-[12px] font-medium tabular-nums text-[#665B50]">{loadProgress}%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
