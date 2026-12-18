import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { HERO_SLIDES, HeroSlide } from '../data/gymData';
import { SevenSegment } from './SevenSegment';

interface HeroShowcaseProps {
  onBookTrial: () => void;
}

const AUTO_ADVANCE_MS = 5000;

function renderBackdrop(slide: HeroSlide) {
  switch (slide.backdropKind) {
    case 'wordmark':
      return (
        <div className="flex flex-col items-center justify-center w-full">
          <span className="font-display text-[92px] sm:text-[184px] lg:text-[214px] xl:text-[246px] font-bold uppercase leading-[0.8] tracking-[0.02em] text-white whitespace-nowrap">
            {slide.backdropTitle}
          </span>
          <span className="mt-1.5 font-display text-[40px] sm:text-[78px] lg:text-[86px] xl:text-[100px] font-bold uppercase leading-[0.88] tracking-[0.02em] text-white whitespace-nowrap">
            {slide.backdropSubtitle}
          </span>
        </div>
      );

    case 'barbell-plate':
      return (
        <div className="relative flex flex-col items-center justify-center w-full">
          {/* Concentric Olympic competition plate hairline rings behind the lifter */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full border border-white/25 pointer-events-none"
          >
            <div className="absolute inset-7 rounded-full border border-white/20" />
            <div className="absolute inset-16 rounded-full border border-dashed border-white/15" />
          </div>
          <span className="relative z-10 font-display text-[104px] sm:text-[190px] lg:text-[220px] xl:text-[252px] font-bold uppercase leading-[0.8] tracking-[0.02em] text-white whitespace-nowrap">
            {slide.backdropTitle}
          </span>
          <span className="relative z-10 mt-2 font-display text-[38px] sm:text-[72px] lg:text-[82px] xl:text-[94px] font-bold uppercase leading-[0.88] tracking-[0.04em] text-white/95 whitespace-nowrap">
            {slide.backdropSubtitle}
          </span>
        </div>
      );

    case 'clock-matrix':
      return (
        <div className="relative flex flex-col items-center justify-center w-full">
          <div className="opacity-95">
            <SevenSegment
              value={slide.backdropTitle}
              ghostMask="88:88"
              color="rgba(255, 255, 255, 0.92)"
              ghostColor="rgba(0, 0, 0, 0.14)"
              sizeClass="text-[110px] sm:text-[175px] lg:text-[205px] xl:text-[235px]"
            />
          </div>
          <span className="mt-3 font-display text-[42px] sm:text-[74px] lg:text-[86px] xl:text-[98px] font-bold uppercase leading-[0.88] tracking-[0.04em] text-white whitespace-nowrap">
            {slide.backdropSubtitle}
          </span>
        </div>
      );

    case 'track-lanes':
      return (
        <div className="relative flex flex-col items-center justify-center w-full">
          {/* Diagonal sprint-lane rules across the stage */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[220px] sm:h-[300px] flex flex-col justify-between -skew-y-6 pointer-events-none"
          >
            <span className="block w-full h-px bg-white/25" />
            <span className="block w-full h-px bg-white/20" />
            <span className="block w-full h-px bg-white/20" />
            <span className="block w-full h-px bg-white/25" />
          </div>
          <span className="relative z-10 font-display text-[100px] sm:text-[184px] lg:text-[216px] xl:text-[246px] font-bold uppercase leading-[0.8] tracking-[0.02em] text-white whitespace-nowrap">
            {slide.backdropTitle}
          </span>
          <span className="relative z-10 mt-1.5 font-display text-[38px] sm:text-[74px] lg:text-[84px] xl:text-[96px] font-bold uppercase leading-[0.88] tracking-[0.03em] text-white whitespace-nowrap">
            {slide.backdropSubtitle}
          </span>
        </div>
      );
  }
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ onBookTrial }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const activeCutoutRef = useRef<HTMLImageElement | null>(null);
  const activeBackdropRef = useRef<HTMLDivElement | null>(null);
  const supportsFineHover = useRef(false);

  const dragState = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startTime: number;
    lastDx: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startTime: 0,
    lastDx: 0,
  });

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      setReducedMotion(mqMotion.matches);
      supportsFineHover.current = mqHover.matches && !mqMotion.matches;
    };
    sync();
    mqMotion.addEventListener('change', sync);
    mqHover.addEventListener('change', sync);
    return () => {
      mqMotion.removeEventListener('change', sync);
      mqHover.removeEventListener('change', sync);
    };
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const total = HERO_SLIDES.length;
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(wrapped >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // 10-second auto-crossfade (pauses on hover/focus/drag/hidden tab or reduced-motion)
  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, reducedMotion]);

  const resetPointerDepth = () => {
    if (activeCutoutRef.current) {
      activeCutoutRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
    if (activeBackdropRef.current) {
      activeBackdropRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, select')) return;

    dragState.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startTime: performance.now(),
      lastDx: 0,
    };
    setIsPaused(true);
    resetPointerDepth();

    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const st = dragState.current;
    if (st.active && st.pointerId === e.pointerId) {
      const dx = e.clientX - st.startX;
      st.lastDx = dx;
      if (trackRef.current) {
        const clamped = Math.max(-140, Math.min(140, dx * 0.45));
        trackRef.current.style.transform = `translate3d(${clamped}px, 0, 0)`;
      }
      return;
    }

    // Subtle gated pointer depth separation (desktop fine pointer only, no React state)
    if (supportsFineHover.current && e.pointerType === 'mouse') {
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (activeCutoutRef.current) {
        activeCutoutRef.current.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 4).toFixed(1)}px, 0)`;
      }
      if (activeBackdropRef.current) {
        activeBackdropRef.current.style.transform = `translate3d(${(-nx * 5).toFixed(1)}px, ${(-ny * 2).toFixed(1)}px, 0)`;
      }
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLElement>) => {
    const st = dragState.current;
    if (!st.active || st.pointerId !== e.pointerId) return;

    const dx = st.lastDx;
    const elapsed = Math.max(1, performance.now() - st.startTime);
    const velocity = Math.abs(dx) / elapsed;

    dragState.current.active = false;
    dragState.current.pointerId = null;

    if (trackRef.current) {
      trackRef.current.style.transition =
        'transform 260ms cubic-bezier(0.23, 1, 0.32, 1)';
      trackRef.current.style.transform = 'translate3d(0, 0, 0)';
    }

    if (Math.abs(dx) > 56 || velocity > 0.38) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
    setIsPaused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];
  const inactiveCutoutTransform =
    direction > 0
      ? 'translate3d(24px, 12px, 0) scale(0.96)'
      : 'translate3d(-24px, 12px, 0) scale(0.96)';

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Spider Gym training highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseLeave={resetPointerDepth}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      className="relative overflow-hidden bg-[#D8310D] select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <div
        ref={trackRef}
        className="mx-auto max-w-[1440px] px-6 lg:px-8 pt-8 sm:pt-12 pb-0 lg:min-h-[540px] xl:min-h-[570px] relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 hero-enter"
      >
        {/* Left Column: Crossfading Copy + Fixed Action & Slide Switcher */}
        <div className="lg:col-span-3 relative z-30 flex flex-col items-start lg:pb-6">
          <div className="relative w-full min-h-[210px] sm:min-h-[235px]">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={
                    isActive
                      ? 'relative opacity-100 translate-y-0 z-10 transition-[opacity,transform] duration-[380ms] delay-[50ms] ease-[cubic-bezier(0.23,1,0.32,1)]'
                      : 'absolute inset-0 opacity-0 translate-y-1.5 pointer-events-none z-0 transition-[opacity,transform] duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)]'
                  }
                >
                  {idx === 0 ? (
                    <h1 className="font-display text-[48px] sm:text-[56px] font-bold uppercase leading-[0.9] tracking-[0.02em] text-white">
                      {slide.headlineLines[0]}
                      <br />
                      {slide.headlineLines[1]}
                      <br />
                      {slide.headlineLines[2]}
                    </h1>
                  ) : (
                    <p className="font-display text-[48px] sm:text-[56px] font-bold uppercase leading-[0.9] tracking-[0.02em] text-white">
                      {slide.headlineLines[0]}
                      <br />
                      {slide.headlineLines[1]}
                      <br />
                      {slide.headlineLines[2]}
                    </p>
                  )}
                  <p className="mt-4 max-w-[26ch] text-[14px] sm:text-[15px] leading-[1.45] text-white">
                    {slide.subcopy}
                  </p>
                </div>
              );
            })}
          </div>

          <button
            id="hero-cta"
            type="button"
            onClick={onBookTrial}
            className="mt-5 inline-flex items-center gap-2.5 bg-[#090A0C] px-5 py-3 text-[12px] font-medium tracking-[0.14em] text-white uppercase hover:bg-[#181A20] transition-colors cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 text-white" strokeWidth={1.5} />
            {activeSlide.ctaLabel}
          </button>

          {/* Unboxed Hero Slide Switcher (Buttons + 5s Progress Hairlines) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            className="mt-6 pt-4 border-t border-black/20 w-full flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${slide.indexLabel}: ${slide.tabLabel}`}
                    onClick={() => goToSlide(idx)}
                    className={`relative px-2 py-2.5 font-mono-tabular text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      isActive ? 'text-white font-semibold' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {slide.indexLabel}
                    <span
                      className="absolute left-1 right-1 bottom-1 h-[2px] bg-black/25 overflow-hidden"
                      aria-hidden="true"
                    >
                      {isActive && (
                        <span
                          key={`prog-${activeIndex}-${isPaused ? 'p' : 'r'}`}
                          className={`block h-full w-full bg-white origin-left ${
                            isPaused || reducedMotion ? '' : 'slide-progress-fill'
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous hero slide"
                onClick={handlePrev}
                className="inline-flex h-10 w-10 items-center justify-center border border-black/25 bg-black/15 text-white hover:bg-black/35 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next hero slide"
                onClick={handleNext}
                className="inline-flex h-10 w-10 items-center justify-center border border-black/25 bg-black/15 text-white hover:bg-black/35 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Seven-Segment Telemetry Stack */}
        <div className="lg:order-3 lg:col-span-3 relative z-20 grid grid-cols-3 gap-4 lg:flex lg:flex-col lg:items-end lg:gap-0 lg:pb-6">
          {activeSlide.telemetry.map((item, idx) => (
            <div
              key={`metric-${idx}`}
              className={`lg:w-[210px] flex flex-col items-start lg:items-center ${
                idx === 0
                  ? 'lg:pb-4 lg:border-b border-black/20'
                  : idx === 1
                  ? 'lg:py-4 lg:border-b border-black/20'
                  : 'lg:pt-4'
              }`}
            >
              <SevenSegment
                value={item.value}
                ghostMask={item.ghostMask}
                color="#FFFFFF"
                ghostColor="rgba(0, 0, 0, 0.16)"
                sizeClass="text-[30px] sm:text-[42px] lg:text-[48px]"
                label={item.ariaLabel}
              />
              <span className="mt-1.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Center Stage: Unique Backdrop Motifs + Staggered Animated Cutouts */}
        <div className="lg:order-2 lg:col-span-6 relative flex flex-col items-center justify-end self-stretch min-h-[340px] sm:min-h-[430px] lg:min-h-[540px] xl:min-h-[570px] pointer-events-none">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={`stage-${slide.id}`}
                aria-hidden={!isActive}
                className="absolute inset-0 flex flex-col items-center justify-end"
              >
                {/* Backdrop Motif Layer (enters first, subtle depth scale) */}
                <div
                  className={`hero-backdrop-layer relative z-0 w-full pb-[195px] sm:pb-[250px] lg:pb-[265px] ${
                    isActive
                      ? 'is-active opacity-100 scale-100'
                      : 'opacity-0 scale-[0.95]'
                  }`}
                >
                  <div
                    ref={isActive ? activeBackdropRef : undefined}
                    className="hero-depth-target w-full"
                  >
                    {renderBackdrop(slide)}
                  </div>
                </div>

                {/* Cutout Athlete Layer (enters 60ms after backdrop with directional step-in) */}
                <div
                  style={{
                    transform: isActive ? 'translate3d(0, 0, 0) scale(1)' : inactiveCutoutTransform,
                  }}
                  className={`hero-cutout-layer absolute bottom-0 left-1/2 -translate-x-1/2 z-10 w-[290px] sm:w-[370px] lg:w-[405px] xl:w-[430px] h-[88%] flex items-end justify-center ${
                    isActive ? 'is-active opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    ref={isActive ? activeCutoutRef : undefined}
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    draggable={false}
                    className="hero-depth-target w-full max-h-full object-contain object-bottom"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
