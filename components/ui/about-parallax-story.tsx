"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export type AboutChapter = {
  id: string
  number: string
  label: string
  title: string
  body: string
  caption: string
  meta: string
  src: string
  alt: string
  aspect: "portrait" | "landscape"
}

export const DEFAULT_ABOUT_CHAPTERS: AboutChapter[] = [
  {
    id: "practice",
    number: "01",
    label: "Practice",
    title: "Design meets code",
    body: "From early visual direction straight into shipped front-end craft.",
    caption: "Studio Portrait",
    meta: "Daylight Study",
    src: "/src/assets/images/about_chapter_practice_1797667899382.jpg",
    alt: "Editorial portrait of Aditya standing beside a tall steel-framed studio window in natural directional light",
    aspect: "portrait",
  },
  {
    id: "systems",
    number: "02",
    label: "Systems",
    title: "Structure before ornament",
    body: "Disciplined grids and clear hierarchy that let work stand quietly.",
    caption: "Grid Study",
    meta: "Vellum & Oak",
    src: "/src/assets/images/about_chapter_systems_1797667898364.jpg",
    alt: "Overhead view of hands aligning translucent architectural grid vellum sheets and charcoal swatches on a dark oak desk",
    aspect: "landscape",
  },
  {
    id: "motion",
    number: "03",
    label: "Motion",
    title: "Weighted choreography",
    body: "Scroll physics and parallax tuned to guide attention calmly.",
    caption: "Light Study",
    meta: "Long Exposure",
    src: "/src/assets/images/about_chapter_motion_1797667900583.jpg",
    alt: "Long-exposure fine-art photograph of warm ivory light arcs passing behind a matte black prism",
    aspect: "portrait",
  },
]

const EXPERIENCE_LEDGER = [
  { period: "2024 — Now", role: "Independent Practice" },
  { period: "2022 — 2024", role: "Product & Design Systems" },
  { period: "2020 — 2022", role: "Editorial Front-End" },
]

export interface AboutParallaxStoryProps {
  chapters?: AboutChapter[]
  background?: string
  foreground?: string
  entryBackground?: string
  accent?: string
}

export default function AboutParallaxStory({
  chapters = DEFAULT_ABOUT_CHAPTERS,
  background = "#f2140c",
  foreground = "#f7f3ee",
  entryBackground = "#dc120a",
  accent = "#f7f3ee",
}: AboutParallaxStoryProps) {
  const outerRef = React.useRef<HTMLElement | null>(null)
  const curtainRef = React.useRef<HTMLDivElement | null>(null)
  const chapterRefs = React.useRef<(HTMLElement | null)[]>([])
  const maskRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const imgRefs = React.useRef<(HTMLImageElement | null)[]>([])
  const activeChapterTracker = React.useRef<number>(1)

  const [activeChapter, setActiveChapter] = React.useState(1)
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({})

  React.useEffect(() => {
    const outer = outerRef.current
    const curtain = curtainRef.current
    if (!outer || !curtain) return

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      // Seamless crimson-to-crimson curtain expansion on desktop
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          curtain,
          { clipPath: "inset(0% 5% 0% 5%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top 95%",
              end: "top 15%",
              scrub: 0.75,
            },
          },
        )

        // Per-chapter curtain reveals and inner-image vertical parallax
        chapterRefs.current.forEach((chapterEl, idx) => {
          if (!chapterEl) return
          const maskEl = maskRefs.current[idx]
          const imgEl = imgRefs.current[idx]

          if (maskEl) {
            gsap.fromTo(
              maskEl,
              { clipPath: "inset(14% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "none",
                scrollTrigger: {
                  trigger: chapterEl,
                  start: "top 88%",
                  end: "top 30%",
                  scrub: 0.7,
                },
              },
            )
          }

          if (imgEl) {
            gsap.fromTo(
              imgEl,
              { yPercent: -8, scale: 1.04 },
              {
                yPercent: 8,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: chapterEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            )
          }

          ScrollTrigger.create({
            trigger: chapterEl,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => {
              const next = idx + 1
              if (activeChapterTracker.current !== next) {
                activeChapterTracker.current = next
                setActiveChapter(next)
              }
            },
            onEnterBack: () => {
              const next = idx + 1
              if (activeChapterTracker.current !== next) {
                activeChapterTracker.current = next
                setActiveChapter(next)
              }
            },
          })
        })
      })
    }, outer)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [chapters.length])

  return (
    <section
      ref={outerRef}
      id="about"
      aria-label="About Aditya"
      className="relative w-full"
      style={{
        backgroundColor: entryBackground,
        color: foreground,
        fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div
        ref={curtainRef}
        className="relative w-full border-t"
        style={{
          backgroundColor: background,
          borderColor: "color-mix(in srgb, #f7f3ee 20%, transparent)",
        }}
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 px-[clamp(16px,2.2vw,32px)] py-20 lg:grid-cols-12 lg:gap-12 lg:py-0">
          {/* Left Column: Minimal Pinned Story Header */}
          <div className="lg:sticky lg:top-0 lg:col-span-5 lg:flex lg:h-[100svh] lg:flex-col lg:justify-between lg:py-16">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.06em] uppercase tabular-nums">
                <span
                  className="inline-block h-[1px] w-7"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                <span>About · {String(activeChapter).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}</span>
              </div>

              <h2
                className="mt-6 max-w-[11ch] text-[clamp(2.6rem,5.2vw,4.75rem)] font-normal uppercase leading-[0.94] tracking-[-0.01em]"
                style={{
                  fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif",
                  textWrap: "balance",
                }}
              >
                Design with restraint
              </h2>

              <p
                className="mt-5 max-w-[34ch] text-[15.5px] font-medium leading-[1.6]"
                style={{ color: "color-mix(in srgb, #f7f3ee 86%, transparent)" }}
              >
                Independent designer and engineer crafting identities, interfaces, and motion.
              </p>
            </div>

            {/* Quiet 2-column experience ledger */}
            <div className="mt-12 lg:mt-0">
              <ul className="border-t" style={{ borderColor: "rgba(247,243,238,0.22)" }}>
                {EXPERIENCE_LEDGER.map((entry) => (
                  <li
                    key={entry.period}
                    className="flex items-baseline justify-between gap-4 border-b py-3.5 text-[13px]"
                    style={{ borderColor: "rgba(247,243,238,0.22)" }}
                  >
                    <span
                      className="font-medium tabular-nums"
                      style={{ color: "color-mix(in srgb, #f7f3ee 74%, transparent)" }}
                    >
                      {entry.period}
                    </span>
                    <span className="font-semibold text-[#f7f3ee]">{entry.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Clean Parallax Photography Chapters */}
          <div className="flex flex-col gap-20 lg:col-span-7 lg:gap-28 lg:py-24 lg:pl-8">
            {chapters.map((chapter, idx) => {
              const failed = failedImages[chapter.id]
              const isPortrait = chapter.aspect === "portrait"
              return (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el
                  }}
                  className="relative flex flex-col"
                >
                  <div
                    ref={(el) => {
                      maskRefs.current[idx] = el
                    }}
                    className={`relative w-full overflow-hidden ${isPortrait ? "aspect-[3/4] max-w-[580px]" : "aspect-[4/3]"}`}
                    style={{
                      backgroundColor: "#b80d07",
                      border: "1px solid rgba(247,243,238,0.22)",
                    }}
                  >
                    {failed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <span className="text-xs font-semibold tracking-[0.08em] opacity-75 tabular-nums">
                          {chapter.number}
                        </span>
                        <span
                          className="mt-2 text-2xl uppercase tracking-tight"
                          style={{ fontFamily: "Anton, Impact, sans-serif" }}
                        >
                          {chapter.label}
                        </span>
                      </div>
                    ) : (
                      <img
                        ref={(el) => {
                          imgRefs.current[idx] = el
                        }}
                        src={chapter.src}
                        alt={chapter.alt}
                        loading="lazy"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((prev) => ({ ...prev, [chapter.id]: true }))}
                        className="h-[118%] w-full -translate-y-[9%] object-cover will-change-transform"
                      />
                    )}
                  </div>

                  {/* Single quiet caption line */}
                  <div className={`mt-5 flex flex-col gap-1.5 ${isPortrait ? "max-w-[580px]" : ""}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-normal uppercase leading-none tracking-[-0.005em]"
                        style={{ fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif" }}
                      >
                        {chapter.title}
                      </h3>
                      <span
                        className="shrink-0 text-xs font-semibold tracking-[0.05em] uppercase tabular-nums"
                        style={{ color: "color-mix(in srgb, #f7f3ee 76%, transparent)" }}
                      >
                        {chapter.number} · {chapter.label}
                      </span>
                    </div>
                    <p
                      className="text-[14.5px] font-medium leading-relaxed"
                      style={{ color: "color-mix(in srgb, #f7f3ee 82%, transparent)" }}
                    >
                      {chapter.body}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
