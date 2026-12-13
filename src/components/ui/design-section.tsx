"use client"

import { useEffect, useRef, useState } from "react"
import type { KeyboardEvent, MouseEvent, SyntheticEvent, TouchEvent } from "react"
import Image from "next/image"
import { useMediaQuery } from "@/hooks/use-media-query"

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ""
const DESIGN_DIR = `${BASE}/media/design`
const VIDEO_DIR = `${BASE}/media/videos`

type Design = {
  slug: string
  title: string
  project: string
  description: string
  /** Pixel size of the full-size file. Card files are the same artwork at 720px wide. */
  width: number
  height: number
}

const designs: Design[] = [
  {
    slug: "opal",
    title: "Opal",
    project: "Poster series",
    description:
      "Concept poster for a fragrance called Opal: inflated, marbled letters over a striped, ringed field, with the colourway named as swatches.",
    width: 1600,
    height: 2263,
  },
  {
    slug: "seam",
    title: "Seam",
    project: "Poster series",
    description:
      "Concept poster for a tailoring studio: the name stitched in orange cloth across a cream and navy fabric split, needle and thread included.",
    width: 1600,
    height: 2263,
  },
  {
    slug: "bit-rot",
    title: "Bit Rot",
    project: "Poster series",
    description:
      "Concept poster for a symposium on digital memory. The layout breaks into glitches the further down you read.",
    width: 1600,
    height: 2263,
  },
  {
    slug: "copy-paste",
    title: "Copy Paste",
    project: "Poster series",
    description:
      "Concept poster for a zine and riso fair, in a photocopy style: halftones, tape, scissors and slightly misaligned ink.",
    width: 1600,
    height: 2263,
  },
  {
    slug: "the-hallway",
    title: "The Hallway",
    project: "Poster series",
    description:
      "Concept poster for a film: the title painted along a green corridor wall that runs towards a lone figure and the light.",
    width: 1588,
    height: 2245,
  },
  {
    slug: "tmv-talent",
    title: "You have got the talent",
    project: "True My Voice",
    description: "Campaign graphic highlighting creative talent and access to opportunities.",
    width: 1020,
    height: 1440,
  },
  {
    slug: "tmv-something-big",
    title: "Something big is happening",
    project: "True My Voice",
    description:
      "Community announcement with three reasons to join: early news of opportunities, a growing network and future projects.",
    width: 1020,
    height: 1440,
  },
  {
    slug: "tmv-louder",
    title: "Get louder",
    project: "True My Voice",
    description: "Campaign graphic building anticipation and encouraging people to sign up.",
    width: 1020,
    height: 1440,
  },
  {
    slug: "aa-elements-christmas",
    title: "This Christmas, get seen",
    project: "AA Elements",
    description: "Christmas flyer for my own services: posters, websites and short videos.",
    width: 1600,
    height: 2264,
  },
]

type Video = {
  slug: string
  title: string
  length: string
  orientation: "portrait" | "landscape"
}

const videos: Video[] = [
  { slug: "brand-ad", title: "AA Elements brand ad", length: "0:32", orientation: "portrait" },
  { slug: "christmas-ad", title: "Christmas ad", length: "0:32", orientation: "portrait" },
  { slug: "motion-reel", title: "Motion reel", length: "0:35", orientation: "portrait" },
  { slug: "motion-sample", title: "Motion graphics sample", length: "0:32", orientation: "portrait" },
  { slug: "design-promo", title: "Design promo", length: "0:21", orientation: "landscape" },
]

const iconButton =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] bg-black/60 text-white transition-colors duration-200 hover:border-white/40 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M10 12L6 8L10 4" : "M6 4L10 8L6 12"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number | null
  onClose: () => void
  onStep: (direction: 1 | -1) => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const isOpen = index !== null
  const item = index === null ? null : designs[index]

  // The native dialog gives us focus trapping, Escape to close and focus return for free.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = "hidden"
    return () => {
      root.style.overflow = previous
    }
  }, [isOpen])

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") onStep(1)
    else if (event.key === "ArrowLeft") onStep(-1)
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartX.current
    const end = event.changedTouches[0]?.clientX
    touchStartX.current = null
    if (start === null || end === undefined) return
    const distance = end - start
    if (Math.abs(distance) > 48) onStep(distance < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      aria-label={item ? `${item.title}, ${item.project}` : "Design viewer"}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-contain border-0 bg-black/95 p-0 text-foreground backdrop:bg-black/70"
    >
      {item && index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2 md:px-8">
            <p className="font-mono text-[11px] text-white/50">
              {index + 1} / {designs.length}
            </p>
            <button type="button" onClick={onClose} aria-label="Close viewer" className={iconButton}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 md:px-24 md:py-8"
            onClick={(event: MouseEvent<HTMLDivElement>) => {
              if (event.target === event.currentTarget) onClose()
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <Image
              key={item.slug}
              src={`${DESIGN_DIR}/${item.slug}.webp`}
              alt={`${item.title}: ${item.description}`}
              width={item.width}
              height={item.height}
              className="h-auto max-h-full w-auto max-w-full object-contain motion-safe:transition-opacity motion-safe:duration-300 motion-safe:starting:opacity-0"
            />
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous design"
              className={`${iconButton} absolute left-2 top-1/2 -translate-y-1/2 md:left-6`}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next design"
              className={`${iconButton} absolute right-2 top-1/2 -translate-y-1/2 md:right-6`}
            >
              <Chevron direction="right" />
            </button>
          </div>

          <div
            aria-live="polite"
            className="border-t border-white/[0.06] px-4 py-4 md:flex md:items-baseline md:justify-between md:gap-10 md:px-8 md:py-5"
          >
            <h3 className="font-display text-lg font-medium text-foreground md:text-2xl">{item.title}</h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/55 md:mt-0">
              <span className="mr-2 font-mono text-[11px] text-white/40">{item.project}</span>
              {item.description}
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function DesignSection() {
  const [active, setActive] = useState<number | null>(null)
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const railRef = useRef<HTMLUListElement>(null)

  const step = (direction: 1 | -1) =>
    setActive((current) =>
      current === null ? current : (current + direction + designs.length) % designs.length,
    )

  const pauseOtherVideos = (event: SyntheticEvent<HTMLVideoElement>) => {
    railRef.current?.querySelectorAll("video").forEach((video) => {
      if (video !== event.currentTarget) video.pause()
    })
  }

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: reduceMotion ? "auto" : "smooth" })
  }

  return (
    <section id="design" className="relative z-10 border-t border-white/[0.06] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <span className="font-mono text-[10px] uppercase tracking-[1px] text-white/40">Design</span>
        <div className="mb-10 mt-3 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl font-medium leading-[1.05] tracking-tight text-foreground md:text-5xl">
            Graphic design
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-white/55 md:text-base">
            Self-initiated poster concepts, campaign graphics for True My Voice and promos for AA Elements. Select a
            piece to see it full size.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12">
          {designs.map((item, i) => (
            <li
              key={item.slug}
              className={
                i === designs.length - 1 ? "max-md:col-span-2 max-md:mx-auto max-md:w-full max-md:max-w-[22rem]" : undefined
              }
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-haspopup="dialog"
                aria-label={`View ${item.title} (${item.project}) full size`}
                className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="relative block aspect-[1/1.414] overflow-hidden border border-white/[0.06] bg-white/[0.03] transition-colors duration-300 group-hover:border-white/30">
                  <Image
                    src={`${DESIGN_DIR}/${item.slug}-sm.webp`}
                    alt=""
                    width={720}
                    height={Math.round((720 * item.height) / item.width)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </span>
                <span className="mt-3 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-3">
                  <span className="font-display text-sm font-medium leading-snug text-foreground md:text-lg">
                    {item.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-white/40">{item.project}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-24 md:mt-32">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-foreground md:text-4xl">
                Short videos
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55 md:text-base">
                Ads and motion pieces for AA Elements. Press play to watch with sound.
              </p>
            </div>
            <div className="hidden gap-2 md:flex">
              <button type="button" onClick={() => scrollRail(-1)} aria-label="Scroll videos left" className={iconButton}>
                <Chevron direction="left" />
              </button>
              <button type="button" onClick={() => scrollRail(1)} aria-label="Scroll videos right" className={iconButton}>
                <Chevron direction="right" />
              </button>
            </div>
          </div>

          <ul
            ref={railRef}
            className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin] md:gap-6"
          >
            {videos.map((video) => (
              <li key={video.slug} className="shrink-0 snap-start">
                <figure>
                  <div
                    className={
                      video.orientation === "portrait"
                        ? "aspect-[9/16] w-[62vw] max-w-[17rem] md:h-[30rem] md:w-auto md:max-w-none"
                        : "aspect-video w-[85vw] md:h-[30rem] md:w-auto"
                    }
                  >
                    <video
                      src={`${VIDEO_DIR}/${video.slug}.mp4`}
                      poster={`${VIDEO_DIR}/${video.slug}-poster.webp`}
                      controls
                      playsInline
                      preload="none"
                      onPlay={pauseOtherVideos}
                      aria-label={video.title}
                      className="h-full w-full border border-white/[0.06] bg-black object-contain"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="font-display text-sm font-medium text-foreground md:text-base">{video.title}</span>
                    <span className="font-mono text-[10px] text-white/40">{video.length}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox index={active} onClose={() => setActive(null)} onStep={step} />
    </section>
  )
}
