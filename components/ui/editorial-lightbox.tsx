"use client"

import * as React from "react"
import gsap from "gsap"
import { ArrowLeft, ArrowRight, X } from "lucide-react"

export type EditorialPlate = {
  id: string
  number: string
  title: string
  discipline: string
  year: string
  location: string
  note: string
  src: string
  alt: string
  aspect: "portrait" | "wide" | "landscape"
  offsetY: string
}

export interface EditorialLightboxProps {
  plates: EditorialPlate[]
  activeIndex: number | null
  onClose: () => void
  onSelectIndex: (index: number) => void
  returnFocusRef?: React.RefObject<HTMLElement | null>
}

export default function EditorialLightbox({
  plates,
  activeIndex,
  onClose,
  onSelectIndex,
  returnFocusRef,
}: EditorialLightboxProps) {
  const overlayRef = React.useRef<HTMLDivElement | null>(null)
  const frameRef = React.useRef<HTMLDivElement | null>(null)
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null)
  const [imgFailed, setImgFailed] = React.useState(false)

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < plates.length
  const plate = isOpen ? plates[activeIndex] : null
  const activeIndexRef = React.useRef<number | null>(activeIndex)
  activeIndexRef.current = activeIndex

  React.useEffect(() => {
    setImgFailed(false)
  }, [activeIndex])

  React.useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    if (!reduced && overlayRef.current && frameRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out" },
      )
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, y: 18, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: "power3.out" },
      )
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus()
    }, 30)

    const onKeyDown = (e: KeyboardEvent) => {
      const idx = activeIndexRef.current
      if (idx === null) return
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        onSelectIndex((idx + 1) % plates.length)
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        onSelectIndex((idx - 1 + plates.length) % plates.length)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = prevOverflow
      returnFocusRef?.current?.focus?.()
    }
  }, [isOpen, plates.length, onClose, onSelectIndex, returnFocusRef])

  if (!isOpen || !plate || activeIndex === null) return null

  const goPrev = () => onSelectIndex((activeIndex - 1 + plates.length) % plates.length)
  const goNext = () => onSelectIndex((activeIndex + 1) % plates.length)

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Plate ${plate.number}: ${plate.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0d0a0a]/95 text-[#f7f3ee] backdrop-blur-md"
      style={{ fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Top chrome */}
      <div className="flex items-center justify-between gap-4 border-b border-[#f7f3ee]/15 px-5 py-4 md:px-10">
        <div className="flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-[#f7f3ee]/75 tabular-nums">
          <span>Plate {plate.number} / {String(plates.length).padStart(2, "0")}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{plate.discipline}</span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close plate viewer"
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[2px] border border-[#f7f3ee]/30 px-3.5 text-xs font-semibold tracking-[0.04em] text-[#f7f3ee] transition-colors duration-200 hover:border-[#f7f3ee] hover:bg-[#f7f3ee] hover:text-[#0d0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7f3ee] whitespace-nowrap shrink-0"
        >
          <span>Close</span>
          <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      {/* Main viewer area */}
      <div
        ref={frameRef}
        className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-6 md:px-10 md:py-8 lg:flex-row lg:items-center lg:gap-12"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        {/* Image mat */}
        <div className="flex min-h-[42svh] flex-1 items-center justify-center lg:h-full lg:min-h-0">
          {imgFailed ? (
            <div className="flex h-64 w-full max-w-xl flex-col items-center justify-center border border-[#f7f3ee]/20 bg-[#181414] px-6 text-center">
              <span className="text-xs font-semibold tracking-[0.08em] text-[#f7f3ee]/60 tabular-nums">
                {plate.number}
              </span>
              <span
                className="mt-2 text-2xl uppercase tracking-tight text-[#f7f3ee]"
                style={{ fontFamily: "Anton, Impact, sans-serif" }}
              >
                {plate.title}
              </span>
            </div>
          ) : (
            <img
              key={plate.id}
              src={plate.src}
              alt={plate.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-[62svh] w-auto max-w-full object-contain lg:max-h-[76svh]"
              draggable={false}
            />
          )}
        </div>

        {/* Metadata sidebar */}
        <aside className="flex w-full flex-col justify-between gap-8 lg:w-[340px] lg:shrink-0">
          <div>
            <p className="text-xs font-medium tracking-[0.04em] text-[#f7f3ee]/65 tabular-nums">
              {plate.discipline} · {plate.year} · {plate.location}
            </p>
            <h2
              className="mt-3 text-4xl font-normal uppercase leading-[0.98] tracking-[-0.01em] text-[#f7f3ee] md:text-5xl"
              style={{ fontFamily: "Anton, Impact, 'Arial Narrow', sans-serif" }}
            >
              {plate.title}
            </h2>
            <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-[#f7f3ee]/82">
              {plate.note}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[#f7f3ee]/15 pt-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous plate"
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[2px] border border-[#f7f3ee]/30 px-4 text-xs font-semibold tracking-[0.03em] text-[#f7f3ee] transition-colors duration-200 hover:border-[#f7f3ee] hover:bg-[#f7f3ee] hover:text-[#0d0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7f3ee] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next plate"
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[2px] border border-[#f7f3ee]/30 px-4 text-xs font-semibold tracking-[0.03em] text-[#f7f3ee] transition-colors duration-200 hover:border-[#f7f3ee] hover:bg-[#f7f3ee] hover:text-[#0d0a0a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7f3ee] whitespace-nowrap shrink-0"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
