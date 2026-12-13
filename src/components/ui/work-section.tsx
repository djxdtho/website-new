"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import { StarBorder } from "@/components/ui/star-border"
import { CornerBrackets } from "@/components/ui/card"

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ""

// Scroll distance per project in the desktop horizontal track. It was 130vh each, which made the section about 17 screens tall.
const SCROLL_PER_PROJECT_VH = 80

const projects = [
  {
    id: "001",
    src: `${BASE}/portfolio/card1.png`,
    name: "FitTrack",
    stack: "React / TS / Tailwind",
    description: "Fitness app with AI coach, workout tracking, analytics, and exercise library.",
    url: "https://djxdtho.github.io/3D-portfolio/fittrack/",
  },
  {
    id: "002",
    src: `${BASE}/portfolio/card2.png`,
    name: "Zari",
    stack: "React / TS / Tailwind",
    description: "Modern restaurant website with menu showcase, gallery, and reservation booking.",
    url: "https://djxdtho.github.io/Zari-Restaurant/",
  },
  {
    id: "003",
    src: `${BASE}/portfolio/card3.png`,
    name: "Notes",
    stack: "React / TS / Firebase",
    description: "Full-featured notes app with authentication and cloud sync across devices.",
    url: "https://djxdtho.github.io/notes-app/",
  },
  {
    id: "004",
    src: `${BASE}/portfolio/card4.png`,
    name: "Todo List",
    stack: "React / TS / Tailwind",
    description: "Task manager with priorities, due dates, overdue warnings, and search filters.",
    url: "https://djxdtho.github.io/todo-list/",
  },
  {
    id: "005",
    src: `${BASE}/portfolio/card5.png`,
    name: "Digital Clock",
    stack: "React / TS / PWA",
    description: "Futuristic digital clock with 10 themes, particles, 12/24h modes, and PWA support.",
    url: "https://djxdtho.github.io/digital-clock/",
  },
  {
    id: "006",
    src: `${BASE}/portfolio/card6.png`,
    name: "PinVid",
    stack: "Next.js / TS / Tailwind",
    description: "Pinterest video downloader — paste any Pinterest video link and download it instantly with one click.",
    url: "https://pinterest-video-downloader-seven.vercel.app",
  },
  {
    id: "007",
    src: `${BASE}/portfolio/card7.png`,
    name: "AA Elements",
    stack: "Next.js / TS / Framer Motion / Spline",
    description: "Immersive portfolio with 3D Spline scenes, theme system (Aurora/Venom/Inferno/Twilight/Arctic), scroll-driven animations, and interactive timeline.",
    url: "https://djxdtho.github.io/website-new/",
  },
  {
    id: "008",
    src: `${BASE}/portfolio/card8.png`,
    name: "Millionaire",
    stack: "React / TS / Supabase / Vite",
    description: "Who Wants to Be a Millionaire — full 15-tier trivia game with Fastest Finger, lifelines (50:50/Phone/Audience), circular timer, keyboard shortcuts, Supabase auth & leaderboard.",
    url: "https://djxdtho.github.io/millionaire/",
  },
  {
    id: "009",
    src: `${BASE}/portfolio/card9.png`,
    name: "KAY-FITS",
    stack: "React / Vite / Tailwind / Supabase",
    description: "Streetwear fashion marketplace with product catalog, cart, checkout, Supabase auth, wishlist, and admin panel — 24 products across 5 categories.",
    url: "https://djxdtho.github.io/kay-fits/",
  },
  {
    id: "010",
    src: `${BASE}/portfolio/card10.png`,
    name: "Birch & Bean — Starter",
    stack: "Next.js / TS / Tailwind",
    description: "[$120 Tier] Single-page artisan coffee roaster landing page with hero, roast showcase, story section, brew guides, and contact form. Perfect for a small business just getting online.",
    url: "https://djxdtho.github.io/website-new/coffee",
  },
  {
    id: "011",
    src: `${BASE}/portfolio/card11.png`,
    name: "Birch & Bean — Professional",
    stack: "Next.js / TS / Tailwind / Framer Motion",
    description: "[$300 Tier] Full e-commerce coffee shop with product catalog, shopping cart, checkout flow, order management, and brand storytelling. For growing businesses ready to sell online.",
    url: "https://djxdtho.github.io/website-new/shop",
  },
  {
    id: "012",
    src: `${BASE}/portfolio/card12.png`,
    name: "Birch & Bean — Premium",
    stack: "Next.js / TS / Tailwind / Framer Motion",
    description: "[$900 Tier] Full-featured roastery admin panel with Dashboard, Products CRUD (name, price, roast, origin, notes, cup sizes, stock), Order management with status workflow, Employee management (name, age, address, role, salary, document uploads), Customer profiles with order history, Inventory with low-stock alerts, and Settings. Complete business operations suite.",
    url: "https://djxdtho.github.io/website-new/coffee/admin",
  },
  {
    id: "013",
    src: `${BASE}/portfolio/card13.png`,
    name: "Ironclad Construction",
    stack: "Next.js / Tailwind v4 / GSAP / Framer Motion",
    description: "Industrial-grade construction landing page with parallax hero, animated counters, GSAP scroll effects, bento-grid projects, and mobile-first responsive design.",
    url: "https://github.com/djxdtho/construction-site",
  },
]

function ProjectCard({ project, idx }: { project: (typeof projects)[number]; idx: number }) {
  return (
    <StarBorder
      className="w-full sharp-corners"
      color="rgba(255,255,255,0.08), rgba(255,255,255,0.01), rgba(255,255,255,0.08)"
      speed={`${8 + idx * 1.5}s`}
    >
      <div className="relative card-grid card-glow p-5 md:p-8 lg:p-10 border border-white/[0.06]">
        <CornerBrackets />
        <div className="flex items-start justify-between gap-4 mb-5 md:mb-8">
          <div className="flex items-start gap-3 md:gap-6">
            <span className="font-mono font-black text-4xl md:text-6xl lg:text-7xl leading-[0.8] text-foreground">
              {project.id}
            </span>
            <div className="pt-1 md:pt-2">
              <h3 className="font-display text-lg md:text-xl lg:text-2xl font-medium text-foreground">
                {project.name}
              </h3>
              <p className="text-[10px] md:text-xs text-white/35 font-mono mt-0.5 md:mt-1">
                {project.stack}
              </p>
            </div>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 text-[11px] font-mono text-white/70 hover:text-white hover:border-white/40 transition-colors duration-200"
          >
            Live Project
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-8 lg:gap-10 items-start">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.06] bg-white/[0.02]">
            <Image
              src={project.src}
              alt={project.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col gap-3 md:gap-4">
            <p className="text-sm md:text-base text-white/55 leading-relaxed">
              {project.description}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 text-[11px] font-mono text-white/70 hover:text-white hover:border-white/40 transition-colors duration-200"
            >
              Live Project
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </StarBorder>
  )
}

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const rafId = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    const row = rowRef.current
    if (!track || !row) return

    let currentX = 0

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    }

    function tick() {
      rafId.current = 0
      const t = trackRef.current
      const r = rowRef.current
      if (!t || !r) return
      const rect = t.getBoundingClientRect()
      const vh = window.innerHeight
      const scrolled = vh - rect.top
      const raw = scrolled / rect.height
      const eased = easeInOutCubic(Math.max(0, Math.min(1, raw)))
      const maxX = r.scrollWidth - window.innerWidth
      const targetX = -eased * maxX
      currentX += (targetX - currentX) * 0.12
      if (Math.abs(currentX - targetX) > 0.01) {
        r.style.transform = `translate3d(${currentX}px, 0, 0)`
      }
    }

    function schedule() {
      if (!rafId.current) rafId.current = requestAnimationFrame(tick)
    }

    tick()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return (
    <section id="work" ref={sectionRef} className="relative z-10 bg-black" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8 2v12M2 8h12' stroke='rgba(255,255,255,0.06)' stroke-width='1' fill='none'/%3E%3C/svg%3E")`, backgroundSize: "16px 16px" }}>
      <div className="mb-4 px-6 max-w-5xl mx-auto w-full pt-16 md:pt-24">
        <span className="text-[10px] font-mono text-white/40 tracking-[1px] uppercase">
          [ 05 ]  Projects
        </span>
      </div>

      {/* Desktop: horizontal scroll (skipped for visitors who ask for reduced motion) */}
      <div ref={trackRef} className="relative hidden md:motion-safe:block" style={{ height: `${projects.length * SCROLL_PER_PROJECT_VH}vh` }}>
        <div className="sticky top-0 h-dvh overflow-hidden" style={{ willChange: "transform" }}>
          <div ref={rowRef} className="flex h-full" style={{ willChange: "transform" }}>
            {projects.map((project, i) => (
              <div key={project.id} className="w-screen h-full flex-shrink-0 flex items-center justify-center p-6">
                <div className="w-full max-w-5xl">
                  <ProjectCard project={project} idx={i} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile, and desktop with reduced motion: normal flow */}
      <div className="md:motion-safe:hidden flex flex-col gap-6 px-6 pb-24 max-w-5xl mx-auto w-full">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} idx={i} />
        ))}
      </div>
    </section>
  )
}
