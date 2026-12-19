"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export type CapabilityItem = {
  id: string
  number: string
  title: string
  summary: string
  deliverables: string
  cadence: string
  src: string
  alt: string
}

export const DEFAULT_CAPABILITIES: CapabilityItem[] = [
  {
    id: "brand-identity",
    number: "01",
    title: "Brand & Visual Identity",
    summary: "Cohesive visual languages built for longevity—balancing expressive typography, disciplined color architecture, and tactile print or digital collateral.",
    deliverables: "Art direction · Type systems · Color tokens · Editorial guidelines",
    cadence: "4 — 6 Weeks",
    src: "/src/assets/images/capability_brand_identity_1797667901249.jpg",
    alt: "Minimalist embossed warm ivory stationery, charcoal linen book spine, and matte black pen on travertine stone",
  },
  {
    id: "interface-design",
    number: "02",
    title: "Interface & Product Design",
    summary: "Editorial web experiences and focused product interfaces engineered around legibility, generous pacing, and unmistakable interaction hierarchy.",
    deliverables: "UX architecture · Responsive layouts · Design systems · Prototyping",
    cadence: "4 — 8 Weeks",
    src: "/src/assets/images/capability_interface_design_1797667900428.jpg",
    alt: "Overhead view of a sleek matte silver display edge, trackpad, and open cream sketchbook on pale linen",
  },
  {
    id: "frontend-engineering",
    number: "03",
    title: "Front-End Engineering",
    summary: "Production-grade React and TypeScript implementation with clean component systems, accessibility rigor, and smooth frame pacing across every screen.",
    deliverables: "React & TypeScript · Tailwind architecture · Performance · QA",
    cadence: "3 — 6 Weeks",
    src: "/src/assets/images/editorial_plate_industrial_1797666225283.jpg",
    alt: "Overhead studio arrangement of precision-machined brushed aluminum and anodized optical lens components",
  },
  {
    id: "motion-choreography",
    number: "04",
    title: "Motion & Scroll Choreography",
    summary: "Bespoke GSAP ScrollTrigger timelines, damped parallax sequences, and physical micro-interactions that give digital storytelling unmistakable weight.",
    deliverables: "Scroll choreography · Curtain transitions · Micro-motion · Reduced-motion",
    cadence: "2 — 4 Weeks",
    src: "/src/assets/images/capability_motion_choreography_1797667901963.jpg",
    alt: "Vertical fluted clear glass blocks refracting crisp diagonal daylight rays across warm plaster",
  },
]

export interface CapabilitiesCurtainShowcaseProps {
  capabilities?: CapabilityItem[]
  background?: string
  foreground?: string
  accent?: string
}

export default function CapabilitiesCurtainShowcase({
  capabilities = DEFAULT_CAPABILITIES,
  background = "#f2140c",
  foreground = "#f7f3ee",
  accent = "#f7f3ee",
}: CapabilitiesCurtainShowcaseProps) {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const pinWrapRef = React.useRef<HTMLDivElement | null>(null)
  const stageFrameRef = React.useRef<HTMLDivElement | null>(null)
  const layerRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const layerImgRefs = React.useRef<(HTMLImageElement | null)[]>([])
  const activeTracker = React.useRef<number>(0)
  const prevIndexRef = React.useRef<number>(0)

  const [activeIndex, setActiveIndex] = React.useState(0)
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({})

  // Perform GSAP clip-path curtain wipe whenever activeIndex changes
  React.useEffect(() => {
    const prevIdx = prevIndexRef.current
    if (prevIdx === activeIndex) return
    prevIndexRef.current = activeIndex

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    const incomingLayer = layerRefs.current[activeIndex]
    const incomingImg = layerImgRefs.current[activeIndex]
    const outgoingLayer = layerRefs.current[prevIdx]
    const direction = activeIndex > prevIdx ? 1 : -1

    capabilities.forEach((_, i) => {
      const el = layerRefs.current[i]
      if (!el) return
      if (i === activeIndex) gsap.set(el, { zIndex: 3 })
      else if (i === prevIdx) gsap.set(el, { zIndex: 2 })
      else gsap.set(el, { zIndex: 1, opacity: 0 })
    })

    if (!incomingLayer) return

    if (reduced) {
      gsap.set(incomingLayer, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" })
      if (outgoingLayer) gsap.set(outgoingLayer, { opacity: 0 })
      return
    }

    gsap.killTweensOf(incomingLayer)
    if (incomingImg) gsap.killTweensOf(incomingImg)

    gsap.fromTo(
      incomingLayer,
      {
        opacity: 1,
        clipPath: direction > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
      },
      {
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.68,
        ease: "power3.out",
      },
    )

    if (incomingImg) {
      gsap.fromTo(
        incomingImg,
        { scale: 1.1 },
        { scale: 1.0, duration: 0.85, ease: "power3.out" },
      )
    }

    if (outgoingLayer) {
      gsap.to(outgoingLayer, {
        opacity: 0.35,
        duration: 0.5,
        ease: "power2.out",
      })
    }
  }, [activeIndex, capabilities])

  // Pin showcase and bind scroll progress + vertical inner parallax on desktop
  React.useEffect(() => {
    const section = sectionRef.current
    const pinWrap = pinWrapRef.current
    const stageFrame = stageFrameRef.current
    if (!section || !pinWrap || !stageFrame) return

    // Initialize layer z-order cleanly
    layerRefs.current.forEach((el, i) => {
      if (!el) return
      gsap.set(el, {
        zIndex: i === 0 ? 3 : 1,
        opacity: i === 0 ? 1 : 0,
        clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
      })
    })

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: pinWrap,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Subtle inner vertical drift across active plate while pinned
            const yShift = (self.progress - 0.5) * 8
            layerImgRefs.current.forEach((imgEl) => {
              if (imgEl) gsap.set(imgEl, { yPercent: yShift })
            })

            const next = Math.min(
              capabilities.length - 1,
              Math.floor(self.progress * capabilities.length),
            )
            if (next !== activeTracker.current) {
              activeTracker.current = next
              setActiveIndex(next)
            }
          },
        })
      })
    }, section)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [capabilities.length])

  const handleSelect = (idx: number) => {
    activeTracker.current = idx
    setActiveIndex(idx)
  }

  const activeCap = capabilities[activeIndex] ?? capabilities[0]

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      aria-label="Capabilities Showcase"
      className="relative w-full border-t"
      style={{
        backgroundColor: background,
        color: foreground,
        borderColor: "color-mix(in srgb, #f7f3ee 20%, transparent)",
        fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div
        ref={pinWrapRef}
        className="mx-auto flex w-full max-w-[1440px] flex-col justify-center px-[clamp(16px,2.2vw,32px)] py-20 lg:h-[100svh] lg:py-12"
      >
        {/* Top chapter header */}
        <div
          className="mb-10 flex items-end justify-between gap-6 border-b pb-5 lg:mb-8"
          style={{ borderColor: "rgba(247,243,238,0.22)" }}
        >
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.06em] uppercase tabular-nums">
              <span
                className="inline-block h-[1px] w-7"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
              <span>Capabilities · {String(activeIndex + 1).padStart(2, "0")} / {String(capabilities.length).padStart(2, "0")}</span>
            </div>
            <h2
              className="mt-3 text-[clamp(2.4rem,4.6vw,4.25rem)] font-normal uppercase leading-[0.95] tracking-[-0.01em]"
              style={{
                fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif",
                textWrap: "balance",
              }}
            >
              Capabilities
            </h2>
          </div>

          <span
            className="hidden text-xs font-semibold tracking-[0.05em] uppercase tabular-nums sm:inline whitespace-nowrap shrink-0"
            style={{ color: "color-mix(in srgb, #f7f3ee 76%, transparent)" }}
          >
            {activeCap.cadence}
          </span>
        </div>

        {/* Split stage: Curtain Viewport (left) + Discipline Index (right) */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clip-Path Curtain Viewport */}
          <div className="flex flex-col lg:col-span-5">
            <div
              ref={stageFrameRef}
              className="relative aspect-[3/4] w-full overflow-hidden lg:aspect-auto lg:min-h-0 lg:flex-1"
              style={{
                backgroundColor: "#b80d07",
                border: "1px solid rgba(247,243,238,0.22)",
              }}
            >
              {capabilities.map((cap, idx) => {
                const failed = failedImages[cap.id]
                return (
                  <div
                    key={cap.id}
                    ref={(el) => {
                      layerRefs.current[idx] = el
                    }}
                    className="absolute inset-0 will-change-[clip-path,opacity]"
                    aria-hidden={idx !== activeIndex}
                  >
                    {failed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <span className="text-xs font-semibold tracking-[0.08em] opacity-75 tabular-nums">
                          {cap.number}
                        </span>
                        <span
                          className="mt-2 text-2xl uppercase tracking-tight"
                          style={{ fontFamily: "Anton, Impact, sans-serif" }}
                        >
                          {cap.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        ref={(el) => {
                          layerImgRefs.current[idx] = el
                        }}
                        src={cap.src}
                        alt={cap.alt}
                        loading="lazy"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((prev) => ({ ...prev, [cap.id]: true }))}
                        className="h-[112%] w-full -translate-y-[6%] object-cover will-change-transform"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <div
              className="mt-3 flex items-center justify-between gap-4 text-xs font-medium tracking-[0.04em] tabular-nums"
              style={{ color: "color-mix(in srgb, #f7f3ee 78%, transparent)" }}
            >
              <span>{activeCap.number} / {String(capabilities.length).padStart(2, "0")}</span>
              <span>{activeCap.cadence}</span>
            </div>
          </div>

          {/* Right: Interactive Hairline Discipline List */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <ul
              className="border-t"
              style={{ borderColor: "rgba(247,243,238,0.22)" }}
            >
              {capabilities.map((cap, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li
                    key={cap.id}
                    className="relative border-b transition-colors duration-200"
                    style={{
                      borderColor: isActive
                        ? accent
                        : "rgba(247,243,238,0.22)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(idx)}
                      aria-expanded={isActive}
                      className="group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7f3ee] lg:py-6"
                    >
                      <div className="flex items-baseline gap-4 md:gap-7">
                        <span
                          className="text-xs font-semibold tracking-[0.06em] tabular-nums transition-colors duration-200"
                          style={{
                            color: isActive ? foreground : "color-mix(in srgb, #f7f3ee 58%, transparent)",
                          }}
                        >
                          {cap.number}
                        </span>

                        <div>
                          <h3
                            className="text-[clamp(1.45rem,2.6vw,2.2rem)] font-normal uppercase leading-none tracking-[-0.005em] transition-colors duration-200"
                            style={{
                              fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif",
                              color: isActive ? foreground : "color-mix(in srgb, #f7f3ee 60%, transparent)",
                            }}
                          >
                            {cap.title}
                          </h3>

                          {isActive && (
                            <p
                              className="mt-3 text-xs font-medium tracking-[0.03em]"
                              style={{ color: "color-mix(in srgb, #f7f3ee 80%, transparent)" }}
                            >
                              {cap.deliverables}
                            </p>
                          )}
                        </div>
                      </div>

                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: isActive ? foreground : "color-mix(in srgb, #f7f3ee 52%, transparent)" }}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
