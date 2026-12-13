import Image from "next/image"
import { CornerBrackets } from "@/components/ui/card"

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ""
const DOCS_DIR = `${BASE}/media/docs`

const documents = [
  {
    title: "CV",
    summary: "Skills, projects, education and contact details on one page.",
    file: "Abdurrahman-Ali-CV.pdf",
    cover: "cv-cover.webp",
    details: "PDF, 1 page, 29 KB",
  },
  {
    title: "Creative portfolio",
    summary: "My graphic design and website work, in one A4 document.",
    file: "Abdurrahman-Ali-Portfolio.pdf",
    cover: "portfolio-cover.webp",
    details: "PDF, 7 pages, 581 KB",
  },
]

export function ResumeSection() {
  return (
    <section id="cv" aria-labelledby="cv-heading" className="relative z-10 border-t border-white/[0.06] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <span className="font-mono text-[10px] uppercase tracking-[1px] text-white/40">Documents</span>
        <div className="mb-10 mt-3 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2
            id="cv-heading"
            className="font-display text-3xl font-medium leading-[1.05] tracking-tight text-foreground md:text-5xl"
          >
            CV &amp; creative portfolio
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/55 md:text-base">
            Open either one in your browser, or download a copy to keep.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {documents.map((doc) => {
            const href = `${DOCS_DIR}/${doc.file}`
            return (
              <li key={doc.file} className="card-grid card-glow relative flex gap-4 border border-white/[0.06] bg-card p-4 sm:gap-6 sm:p-6">
                <CornerBrackets />
                <Image
                  src={`${DOCS_DIR}/${doc.cover}`}
                  alt={`First page of the ${doc.title === "CV" ? "CV" : "creative portfolio"}`}
                  width={480}
                  height={679}
                  className="h-auto w-24 shrink-0 self-start border border-white/10 sm:w-32"
                />
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="font-display text-xl font-medium text-foreground md:text-2xl">{doc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{doc.summary}</p>
                  <p className="mt-2 font-mono text-[11px] text-white/40">{doc.details}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-foreground px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      View<span className="sr-only"> {doc.title} (opens in a new tab)</span>
                    </a>
                    <a
                      href={href}
                      download={doc.file}
                      className="border border-white/20 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Download<span className="sr-only"> {doc.title}</span>
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
