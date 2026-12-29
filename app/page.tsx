import { ArrowUpRight, CodeXml } from "lucide-react"
import type { Metadata } from "next"

import { ThemeToggle } from "@/components/theme-provider"
import { buttonVariants } from "@/components/ui/button"

const title = "Brand New Series"
const description =
  "The Brand New Series is a collection of six small web projects, from AI and visual experiments to a form, a QR code tool, and a Wordle solver. Try each project live or explore its source on GitHub."

export const metadata: Metadata = { title, description }

const projects = [
  {
    name: "uc-ai",
    liveUrl: "https://brand-new-ai-future.silia.dev",
    repoUrl: "https://github.com/SilianZ/uc-ai",
  },
  {
    name: "uc-depth",
    liveUrl: "https://brand-new-depth.silia.dev",
    repoUrl: "https://github.com/SilianZ/uc-depth",
  },
  {
    name: "uc-form",
    liveUrl: "https://brand-new-uc.silia.dev",
    repoUrl: "https://github.com/SilianZ/uc-form",
  },
  {
    name: "uc-hfi-logo",
    liveUrl: "https://brand-new-hfi-logo.silia.dev",
    repoUrl: "https://github.com/SilianZ/uc-hfi-logo",
  },
  {
    name: "uc-qr-code",
    liveUrl: "https://brand-new-qr-code.silia.dev",
    repoUrl: "https://github.com/SilianZ/uc-qr-code",
  },
  {
    name: "uc-wordle",
    liveUrl: "https://brand-new-wordle.silia.dev",
    repoUrl: "https://github.com/SilianZ/uc-wordle",
  },
]

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-4xl flex-col gap-8 px-6 py-10 sm:py-16">
      <header className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <ThemeToggle />
        </div>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </header>
      <section aria-labelledby="projects" className="flex flex-col gap-4">
        <h2 id="projects" className="text-lg font-semibold">
          Projects
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map(({ name, liveUrl, repoUrl }) => (
            <li key={name} className="flex min-w-0 flex-col gap-3 rounded-lg border p-4">
              <h3 className="font-medium">{name}</h3>
              <div className="flex flex-wrap gap-2">
                <a
                  href={liveUrl}
                  className={buttonVariants({ size: "sm" })}
                  aria-label={`Live site: ${name}`}
                >
                  Live site
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </a>
                <a
                  href={repoUrl}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                  aria-label={`GitHub: ${name}`}
                >
                  <CodeXml data-icon="inline-start" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
