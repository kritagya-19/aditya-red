"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUp, ArrowUpRight, Maximize2 } from "lucide-react"
import EditorialLightbox, { type EditorialPlate } from "@/components/ui/editorial-lightbox"

gsap.registerPlugin(ScrollTrigger)

export const DEFAULT_EDITORIAL_PLATES: EditorialPlate[] = [
  {
    id: "plate-01",
    number: "01",
    title: "Monolith Atrium",
    discipline: "Architectural Direction",
    year: "2026",
    location: "Basel",
    note: "Midday light studies across cast travertine and coffered concrete beams, composed for a spatial exhibition catalogue and digital monograph.",
    src: "/src/assets/images/editorial_plate_architecture_1797666222933.jpg",
    alt: "Monumental brutalist concrete museum atrium with diagonal sunbeams and travertine walls",
    aspect: "portrait",
    offsetY: "-4%",
  },
  {
    id: "plate-02",
    number: "02",
    title: "Calibrated Optics",
    discipline: "Industrial Photography",
    year: "2026",
    location: "Munich",
    note: "Precision-machined brushed aluminum and anodized lens assemblies arranged on archival drafting stock under raking studio light.",
    src: "/src/assets/images/editorial_plate_industrial_1797666225283.jpg",
    alt: "Overhead studio composition of brushed aluminum and matte black optical camera lenses on drafting paper",
    aspect: "wide",
    offsetY: "6%",
  },
  {
    id: "plate-03",
    number: "03",
    title: "Concrete Monograph",
    discipline: "Editorial & Print",
    year: "2025",
    location: "Zurich",
    note: "Uncoated cotton paper spread exploring stark architectural shadows, pacing silence and density across a 192-page hardcover edition.",
    src: "/src/assets/images/editorial_plate_monograph_1797666225531.jpg",
    alt: "Open hardcover photography book on a dark basalt table showing black-and-white architectural spreads",
    aspect: "landscape",
    offsetY: "-3%",
  },
  {
    id: "plate-04",
    number: "04",
    title: "Raw Form Study",
    discipline: "Art Direction",
    year: "2025",
    location: "Antwerp",
    note: "Silver-gelatin studio study highlighting folded raw linen and matte wool geometry sculpted strictly with directional rim lighting.",
    src: "/src/assets/images/editorial_plate_sculpture_1797666225236.jpg",
    alt: "High-contrast black-and-white studio photograph of a sculpted folded linen and wool garment",
    aspect: "portrait",
    offsetY: "5%",
  },
  {
    id: "plate-05",
    number: "05",
    title: "Drafting Room",
    discipline: "Documentary Essay",
    year: "2026",
    location: "Milan",
    note: "Late-afternoon window shadows falling across matte plaster massing models and brass dividers during the early concept phase.",
    src: "/src/assets/images/editorial_plate_studio_1797666224322.jpg",
    alt: "Architectural studio table beside steel-mullioned windows with plaster models and drafting tools",
    aspect: "landscape",
    offsetY: "-2%",
  },
  {
    id: "plate-06",
    number: "06",
    title: "Stoneware Vessels",
    discipline: "Object Study",
    year: "2026",
    location: "Kyoto",
    note: "Unglazed wheel-thrown ceramic forms photographed on honed travertine under a single angled beam of afternoon light.",
    src: "/src/assets/images/editorial_plate_ceramic_1797668702120.jpg",
    alt: "Two raw unglazed stoneware ceramic vessels on a travertine plinth against dark matte plaster",
    aspect: "portrait",
    offsetY: "5%",
  },
  {
    id: "plate-07",
    number: "07",
    title: "Helix Stair",
    discipline: "Spatial Direction",
    year: "2025",
    location: "Copenhagen",
    note: "Curved raw concrete circulation descending beneath a gridded skylight, balancing monumental mass against quiet shadow planes.",
    src: "/src/assets/images/editorial_plate_staircase_1797668701977.jpg",
    alt: "Sweeping raw concrete spiral staircase lit by an overhead gridded skylight",
    aspect: "wide",
    offsetY: "-4%",
  },
  {
    id: "plate-08",
    number: "08",
    title: "Reading Room",
    discipline: "Editorial Space",
    year: "2026",
    location: "Seoul",
    note: "Long smoked oak tables, matte cantilevered task lamps, and tall glazed walls bathed in late-afternoon warmth.",
    src: "/src/assets/images/editorial_plate_library_1797668704016.jpg",
    alt: "Minimalist architectural reading room with smoked oak tables, task lamps, and warm window light",
    aspect: "wide",
    offsetY: "3%",
  },
]

export interface HorizontalParallaxGalleryProps {
  plates?: EditorialPlate[]
  background?: string
  foreground?: string
  brand?: string
  contactEmail?: string
  showFooter?: boolean
}

const ASPECT_CLASSES: Record<EditorialPlate["aspect"], string> = {
  portrait: "w-[74vw] sm:w-[44vw] md:w-[32vw] lg:w-[27vw] aspect-[3/4]",
  wide: "w-[86vw] sm:w-[64vw] md:w-[50vw] lg:w-[44vw] aspect-[16/9]",
  landscape: "w-[82vw] sm:w-[54vw] md:w-[40vw] lg:w-[35vw] aspect-[4/3]",
}

export default function HorizontalParallaxGallery({
  plates = DEFAULT_EDITORIAL_PLATES,
  background = "#f2140c",
  foreground = "#f7f3ee",
  brand = "Aditya",
  contactEmail = "hello@aditya.design",
  showFooter = true,
}: HorizontalParallaxGalleryProps) {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const marqueeTopRef = React.useRef<HTMLDivElement | null>(null)
  const marqueeBottomRef = React.useRef<HTMLDivElement | null>(null)
  const pinWrapRef = React.useRef<HTMLDivElement | null>(null)
  const trackRef = React.useRef<HTMLDivElement | null>(null)
  const progressBarRef = React.useRef<HTMLDivElement | null>(null)
  const cardLeanRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const innerImgRefs = React.useRef<(HTMLImageElement | null)[]>([])
  const mobileScrollRef = React.useRef<HTMLDivElement | null>(null)
  const activeTriggerRef = React.useRef<HTMLElement | null>(null)
  const activeIndexTracker = React.useRef<number>(1)

  const [currentFrame, setCurrentFrame] = React.useState(1)
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({})

  React.useEffect(() => {
    const section = sectionRef.current
    const pinWrap = pinWrapRef.current
    const track = trackRef.current
    const progressBar = progressBarRef.current
    const mTop = marqueeTopRef.current
    const mBot = marqueeBottomRef.current
    if (!section || !pinWrap || !track) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      // Opposing horizontal drift for the transition display band
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (mTop) {
          gsap.fromTo(
            mTop,
            { xPercent: -6 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: mTop,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          )
        }
        if (mBot) {
          gsap.fromTo(
            mBot,
            { xPercent: 8 },
            {
              xPercent: -8,
              ease: "none",
              scrollTrigger: {
                trigger: mBot,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            },
          )
        }
      })

      // Desktop pinned horizontal parallax strip with velocity lean
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const getScrollAmount = () => Math.max(0, track.scrollWidth - pinWrap.clientWidth)

        const skewSetters = cardLeanRefs.current
          .filter((el): el is HTMLButtonElement => el !== null)
          .map((el) => gsap.quickTo(el, "skewX", { duration: 0.35, ease: "power3.out" }))

        const clampSkew = gsap.utils.clamp(-2.8, 2.8)
        let resetTimer: number | undefined

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: pinWrap,
            start: "top top",
            end: () => `+=${Math.max(getScrollAmount(), window.innerHeight * 1.4)}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar) {
                gsap.set(progressBar, { scaleX: self.progress })
              }

              const nextFrame = Math.min(
                plates.length,
                Math.max(1, Math.round(self.progress * (plates.length - 1)) + 1),
              )
              if (nextFrame !== activeIndexTracker.current) {
                activeIndexTracker.current = nextFrame
                setCurrentFrame(nextFrame)
              }

              const velocitySkew = clampSkew(self.getVelocity() / -520)
              for (let i = 0; i < skewSetters.length; i++) {
                skewSetters[i](velocitySkew)
              }

              if (resetTimer) window.clearTimeout(resetTimer)
              resetTimer = window.setTimeout(() => {
                for (let i = 0; i < skewSetters.length; i++) {
                  skewSetters[i](0)
                }
              }, 110)
            },
            onLeave: () => {
              for (let i = 0; i < skewSetters.length; i++) skewSetters[i](0)
            },
            onLeaveBack: () => {
              for (let i = 0; i < skewSetters.length; i++) skewSetters[i](0)
            },
          },
        })

        // Independent counter-parallax glide for each image inside its aperture
        innerImgRefs.current.forEach((imgEl, i) => {
          const cardEl = cardLeanRefs.current[i]
          if (!imgEl || !cardEl) return
          gsap.fromTo(
            imgEl,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: cardEl,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "right left",
                scrub: 0.6,
              },
            },
          )
        })

        return () => {
          if (resetTimer) window.clearTimeout(resetTimer)
        }
      })
    }, section)

    const refresh = () => ScrollTrigger.refresh()
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const timer = window.setTimeout(refresh, 400)
    fonts?.ready?.then(refresh).catch(() => undefined)

    return () => {
      window.clearTimeout(timer)
      mm.revert()
      ctx.revert()
    }
  }, [plates.length])

  // Sync mobile horizontal scroll strip progress bar + frame index
  const handleMobileScroll = () => {
    const scroller = mobileScrollRef.current
    if (!scroller) return
    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    const p = maxScroll > 0 ? Math.min(1, Math.max(0, scroller.scrollLeft / maxScroll)) : 0
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${p})`
    }
    const nextFrame = Math.min(
      plates.length,
      Math.max(1, Math.round(p * (plates.length - 1)) + 1),
    )
    if (nextFrame !== activeIndexTracker.current) {
      activeIndexTracker.current = nextFrame
      setCurrentFrame(nextFrame)
    }
  }

  const openPlate = (index: number, el: HTMLButtonElement | null) => {
    activeTriggerRef.current = el
    setActiveIndex(index)
  }

  const closePlate = React.useCallback(() => setActiveIndex(null), [])
  const selectPlate = React.useCallback((idx: number) => setActiveIndex(idx), [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const themeStyle = {
    backgroundColor: background,
    color: foreground,
    fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif",
    ["--hpg-bg" as string]: background,
    ["--hpg-fg" as string]: foreground,
  } as React.CSSProperties

  const renderPlateButton = (plate: EditorialPlate, idx: number, isDesktop: boolean) => {
    const failed = failedImages[plate.id]
    return (
      <button
        key={plate.id}
        ref={
          isDesktop
            ? (el) => {
                cardLeanRefs.current[idx] = el
              }
            : undefined
        }
        type="button"
        onClick={(e) => openPlate(idx, e.currentTarget)}
        aria-label={`Inspect plate ${plate.number}: ${plate.title}`}
        style={isDesktop ? { transform: `translateY(${plate.offsetY})`, willChange: "transform" } : undefined}
        className="group relative flex shrink-0 snap-center cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[var(--hpg-fg)]"
      >
        {/* Unboxed top editorial index line */}
        <div
          className="mb-3 flex w-full items-center justify-between gap-4 text-[12px] font-medium tracking-[0.04em] tabular-nums"
          style={{ color: "color-mix(in srgb, var(--hpg-fg) 80%, transparent)" }}
        >
          <span>
            {plate.number} · {plate.discipline}
          </span>
          <span className="inline-flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span>View</span>
            <Maximize2 className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>

        {/* Clipped sharp-cornered image aperture */}
        <div
          className={`relative overflow-hidden ${ASPECT_CLASSES[plate.aspect]}`}
          style={{
            backgroundColor: "color-mix(in srgb, var(--hpg-fg) 10%, #1c100f)",
            border: "1px solid color-mix(in srgb, var(--hpg-fg) 18%, transparent)",
          }}
        >
          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <span className="text-xs font-semibold tracking-[0.08em] opacity-65 tabular-nums">
                {plate.number}
              </span>
              <span
                className="mt-2 text-2xl uppercase tracking-tight"
                style={{ fontFamily: "Anton, Impact, sans-serif" }}
              >
                {plate.title}
              </span>
            </div>
          ) : (
            <img
              ref={
                isDesktop
                  ? (el) => {
                      innerImgRefs.current[idx] = el
                    }
                  : undefined
              }
              src={plate.src}
              alt={plate.alt}
              loading="lazy"
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setFailedImages((prev) => ({ ...prev, [plate.id]: true }))}
              className={
                isDesktop
                  ? "absolute left-[-10%] top-0 h-full w-[120%] max-w-none object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  : "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              }
            />
          )}
        </div>

        {/* Bottom caption line */}
        <div className="mt-3.5 flex w-full items-baseline justify-between gap-4">
          <h3
            className="text-xl font-normal uppercase leading-none tracking-[0.005em] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 md:text-2xl"
            style={{ fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif" }}
          >
            {plate.title}
          </h3>
          <span
            className="text-[12px] font-medium tracking-[0.03em] tabular-nums"
            style={{ color: "color-mix(in srgb, var(--hpg-fg) 75%, transparent)" }}
          >
            {plate.year} · {plate.location}
          </span>
        </div>
      </button>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-label="Selected Editorial Plates"
      className="relative w-full"
      style={themeStyle}
    >
      {/* Seamless Act 1: Kinetic Transition Band */}
      <div
        className="w-full overflow-x-clip border-t py-20 md:py-28"
        style={{ borderColor: "color-mix(in srgb, var(--hpg-fg) 18%, transparent)" }}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-[clamp(16px,2.2vw,32px)] md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className="text-xs font-semibold tracking-[0.06em] uppercase tabular-nums"
              style={{ color: "color-mix(in srgb, var(--hpg-fg) 78%, transparent)" }}
            >
              Visual Archive · {String(plates.length).padStart(2, "0")} Plates
            </p>
            <p className="mt-2.5 max-w-[36ch] text-base font-medium leading-relaxed md:text-lg">
              Spatial, editorial, and industrial studies.
            </p>
          </div>
          <span
            className="text-xs font-semibold tracking-[0.06em] uppercase whitespace-nowrap shrink-0"
            style={{ color: "color-mix(in srgb, var(--hpg-fg) 80%, transparent)" }}
          >
            Scroll to pan →
          </span>
        </div>

        {/* Opposing display typography ribbons */}
        <div
          className="mt-14 flex flex-col gap-1 select-none md:mt-20"
          aria-hidden="true"
          style={{
            fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif",
            lineHeight: 0.92,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          <div
            ref={marqueeTopRef}
            className="whitespace-nowrap text-[clamp(3.2rem,9.5vw,8.5rem)] will-change-transform"
          >
            Selected Plates · Visual Direction · Editorial Archive · Selected Plates
          </div>
          <div
            ref={marqueeBottomRef}
            className="whitespace-nowrap text-[clamp(3.2rem,9.5vw,8.5rem)] will-change-transform"
            style={{ color: "color-mix(in srgb, var(--hpg-fg) 46%, transparent)" }}
          >
            Studies in Light · Form &amp; Motion · Contact Sheet · Studies in Light
          </div>
        </div>
      </div>

      {/* Act 2: Pinned Horizontal Parallax Strip (Desktop) */}
      <div
        id="plates"
        ref={pinWrapRef}
        className="relative hidden w-full flex-col justify-between overflow-x-clip md:flex md:h-[100svh]"
        style={{
          borderTop: "1px solid color-mix(in srgb, var(--hpg-fg) 18%, transparent)",
        }}
      >
        {/* Subtle top chapter index inside the pinned stage */}
        <div className="flex w-full items-center justify-between px-[clamp(16px,2.2vw,32px)] pt-6 text-xs font-semibold tracking-[0.05em] uppercase tabular-nums">
          <span>Selected Exhibition Strip</span>
          <span style={{ color: "color-mix(in srgb, var(--hpg-fg) 78%, transparent)" }}>
            Plate {String(currentFrame).padStart(2, "0")} / {String(plates.length).padStart(2, "0")}
          </span>
        </div>

        {/* Lateral track */}
        <div className="flex flex-1 items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-center gap-12 px-[clamp(24px,4vw,64px)] pr-[14vw] will-change-transform lg:gap-20"
          >
            {plates.map((plate, i) => renderPlateButton(plate, i, true))}
          </div>
        </div>

        {/* Bottom hairline progress rail */}
        <div className="px-[clamp(16px,2.2vw,32px)] pb-7">
          <div
            className="relative h-[1px] w-full"
            style={{ backgroundColor: "color-mix(in srgb, var(--hpg-fg) 22%, transparent)" }}
          >
            <div
              ref={progressBarRef}
              className="absolute inset-0 origin-left will-change-transform"
              style={{
                backgroundColor: "var(--hpg-fg)",
                transform: "scaleX(0)",
              }}
            />
          </div>
          <div
            className="mt-3 flex items-center justify-between text-[12px] font-medium tracking-[0.03em] tabular-nums"
            style={{ color: "color-mix(in srgb, var(--hpg-fg) 78%, transparent)" }}
          >
            <span>Select plate to expand</span>
            <span>
              {String(currentFrame).padStart(2, "0")} — {String(plates.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile & Touch Swipe Horizontal Strip */}
      <div
        className="flex w-full flex-col gap-6 border-t py-14 md:hidden"
        style={{ borderColor: "color-mix(in srgb, var(--hpg-fg) 18%, transparent)" }}
      >
        <div className="flex items-center justify-between px-4 text-xs font-semibold tracking-[0.05em] uppercase tabular-nums">
          <span>Selected Plates</span>
          <span style={{ color: "color-mix(in srgb, var(--hpg-fg) 80%, transparent)" }}>
            {String(currentFrame).padStart(2, "0")} / {String(plates.length).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2"
          style={{ scrollbarWidth: "none" }}
        >
          {plates.map((plate, i) => renderPlateButton(plate, i, false))}
        </div>

        <div className="px-4">
          <div
            className="h-[1px] w-full"
            style={{ backgroundColor: "color-mix(in srgb, var(--hpg-fg) 22%, transparent)" }}
          >
            <div
              className="h-full origin-left transition-transform duration-150"
              style={{
                backgroundColor: "var(--hpg-fg)",
                transform: `scaleX(${currentFrame / plates.length})`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Act 3: Quiet Closing Editorial Footer (optional when embedded before more chapters) */}
      {showFooter && (
      <footer
        id="contact"
        className="w-full border-t px-[clamp(16px,2.2vw,32px)] py-16 md:py-24"
        style={{ borderColor: "color-mix(in srgb, var(--hpg-fg) 20%, transparent)" }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p
              className="text-xs font-semibold tracking-[0.06em] uppercase"
              style={{ color: "color-mix(in srgb, var(--hpg-fg) 75%, transparent)" }}
            >
              Availability · 2026
            </p>
            <h2
              className="mt-3 max-w-[16ch] text-[clamp(2.4rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.96] tracking-[-0.01em]"
              style={{
                fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif",
                textWrap: "balance",
              }}
            >
              Let&apos;s build something lasting
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-5 text-sm font-semibold tracking-[0.01em] transition-colors duration-200 hover:bg-[var(--hpg-fg)] hover:text-[var(--hpg-bg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hpg-fg)] whitespace-nowrap shrink-0"
              style={{ borderColor: "color-mix(in srgb, var(--hpg-fg) 48%, transparent)" }}
            >
              <span>{contactEmail}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[2px] border px-5 text-sm font-semibold tracking-[0.01em] transition-colors duration-200 hover:bg-[var(--hpg-fg)] hover:text-[var(--hpg-bg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hpg-fg)] whitespace-nowrap shrink-0"
              style={{ borderColor: "color-mix(in srgb, var(--hpg-fg) 32%, transparent)" }}
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mx-auto mt-16 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs font-medium tracking-[0.03em]"
          style={{
            borderColor: "color-mix(in srgb, var(--hpg-fg) 16%, transparent)",
            color: "color-mix(in srgb, var(--hpg-fg) 72%, transparent)",
          }}
        >
          <span>© 2026 {brand}</span>
          <span>Design · Front-End · Motion Direction</span>
        </div>
      </footer>
      )}

      <EditorialLightbox
        plates={plates}
        activeIndex={activeIndex}
        onClose={closePlate}
        onSelectIndex={selectPlate}
        returnFocusRef={activeTriggerRef}
      />
    </section>
  )
}
