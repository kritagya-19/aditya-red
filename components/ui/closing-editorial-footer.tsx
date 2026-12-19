"use client"

import * as React from "react"
import { ArrowUp, ArrowUpRight } from "lucide-react"

export interface ClosingEditorialFooterProps {
  background?: string
  foreground?: string
  brand?: string
  contactEmail?: string
}

export default function ClosingEditorialFooter({
  background = "#f2140c",
  foreground = "#f7f3ee",
  brand = "Aditya",
  contactEmail = "hello@aditya.design",
}: ClosingEditorialFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      id="contact"
      className="w-full border-t px-[clamp(16px,2.2vw,32px)] py-16 md:py-24"
      style={{
        backgroundColor: background,
        color: foreground,
        fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif",
        borderColor: "color-mix(in srgb, var(--cef-fg) 20%, transparent)",
        ["--cef-bg" as string]: background,
        ["--cef-fg" as string]: foreground,
      } as React.CSSProperties}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-12 md:flex-row md:items-end">
        <div>
          <p
            className="text-xs font-semibold tracking-[0.06em] uppercase"
            style={{ color: "color-mix(in srgb, var(--cef-fg) 75%, transparent)" }}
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
            className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-5 text-sm font-semibold tracking-[0.01em] transition-colors duration-200 hover:bg-[var(--cef-fg)] hover:text-[var(--cef-bg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cef-fg)] whitespace-nowrap shrink-0"
            style={{ borderColor: "color-mix(in srgb, var(--cef-fg) 48%, transparent)" }}
          >
            <span>{contactEmail}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[2px] border px-5 text-sm font-semibold tracking-[0.01em] transition-colors duration-200 hover:bg-[var(--cef-fg)] hover:text-[var(--cef-bg)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cef-fg)] whitespace-nowrap shrink-0"
            style={{ borderColor: "color-mix(in srgb, var(--cef-fg) 32%, transparent)" }}
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="mx-auto mt-16 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs font-medium tracking-[0.03em]"
        style={{
          borderColor: "color-mix(in srgb, var(--cef-fg) 16%, transparent)",
          color: "color-mix(in srgb, var(--cef-fg) 72%, transparent)",
        }}
      >
        <span>© 2026 {brand}</span>
        <span>Design · Front-End · Motion Direction</span>
      </div>
    </footer>
  )
}
