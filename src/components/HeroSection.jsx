import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowDownToLine, ArrowRight } from "lucide-react"
import EngineeringIllustration from "../assets/images/hero-engineering-no-waves-2x.png"

const resumeUrl = "https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson"
const headingPrefix = "Building "
const headingHighlight = "reliable"
const headingSuffix = " software and data systems."
const headingText = `${headingPrefix}${headingHighlight}${headingSuffix}`
const descriptionText = "I combine software quality, data engineering, automation, security, performance and observability to build scalable and trustworthy systems."

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [visibleCharacters, setVisibleCharacters] = useState(0)
  const [visibleDescriptionCharacters, setVisibleDescriptionCharacters] = useState(0)
  const headingComplete = visibleCharacters >= headingText.length
  const introComplete = prefersReducedMotion || visibleDescriptionCharacters >= descriptionText.length

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined
    }

    let characterIndex = 0
    const intervalId = window.setInterval(() => {
      characterIndex += 1
      setVisibleCharacters(characterIndex)

      if (characterIndex >= headingText.length) {
        window.clearInterval(intervalId)
      }
    }, 45)

    return () => window.clearInterval(intervalId)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || !headingComplete) {
      return undefined
    }

    let characterIndex = 0
    const intervalId = window.setInterval(() => {
      characterIndex += 1
      setVisibleDescriptionCharacters(characterIndex)

      if (characterIndex >= descriptionText.length) {
        window.clearInterval(intervalId)
      }
    }, 30)

    return () => window.clearInterval(intervalId)
  }, [headingComplete, prefersReducedMotion])

  return (
    <header className="relative isolate overflow-hidden border-b border-white/[0.07]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,rgba(0,116,255,0.12),transparent_48%)]" />
      <div className="relative mx-auto grid w-full max-w-[1800px] items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[490px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10 lg:py-16 xl:gap-12 xl:px-12">
        <div className="relative z-10">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300 sm:text-xs">
            Quality Engineering × Data Engineering
          </p>
          <h1
            aria-label={headingText}
            className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-100 sm:text-5xl lg:text-[54px]"
          >
            <span aria-hidden="true">
              {headingPrefix.slice(0, prefersReducedMotion ? headingText.length : visibleCharacters)}
              <span className="text-sky-400">
                {headingHighlight.slice(0, Math.max(0, (prefersReducedMotion ? headingText.length : visibleCharacters) - headingPrefix.length))}
              </span>
              {headingSuffix.slice(0, Math.max(0, (prefersReducedMotion ? headingText.length : visibleCharacters) - headingPrefix.length - headingHighlight.length))}
              {!prefersReducedMotion && !headingComplete && (
                <span className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.08em] animate-pulse bg-sky-300 align-baseline" />
              )}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
            <span aria-hidden="true">
              {descriptionText.slice(0, prefersReducedMotion ? descriptionText.length : visibleDescriptionCharacters)}
              {!prefersReducedMotion && headingComplete && !introComplete && (
                <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.08em] animate-pulse bg-sky-300 align-baseline" />
              )}
            </span>
            <span className="sr-only">{descriptionText}</span>
          </p>
          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              delay: prefersReducedMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,112,255,0.35)] transition hover:bg-blue-500">
              Explore My Projects <ArrowRight size={16} />
            </a>
            <a href={resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-500/60 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:bg-white/5">
              <ArrowDownToLine size={15} /> Download Resume
            </a>
            <a href="#contact" className="px-2 py-2 text-sm font-medium text-sky-300 underline-offset-4 hover:underline">
              Let&apos;s Connect →
            </a>
            <p className="mt-5 flex w-full items-center gap-2 text-[11px] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Currently building reliable, data-driven solutions.
            </p>
          </motion.div>
        </div>
        <motion.div
          className="relative mx-auto flex w-full max-w-[900px] items-center justify-center lg:scale-[1.08]"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            className="relative w-full"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-[15%] rounded-full bg-blue-500/15 blur-3xl" />
            <div className="relative w-full">
              <div className="pointer-events-none absolute inset-[18%] rounded-full bg-blue-500/15 blur-3xl" />
              <img
                src={EngineeringIllustration}
                alt="Ilustração de engenharia de dados, qualidade, segurança e observabilidade"
                className="relative h-auto w-full object-contain mix-blend-screen drop-shadow-[0_18px_40px_rgba(0,112,255,0.18)]"
                style={{
                  maskImage: "radial-gradient(ellipse 92% 92% at center, #000 72%, rgb(0 0 0 / 92%) 82%, transparent 100%)",
                  WebkitMaskImage: "radial-gradient(ellipse 92% 92% at center, #000 72%, rgb(0 0 0 / 92%) 82%, transparent 100%)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  )
}
