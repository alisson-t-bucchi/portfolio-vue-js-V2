import { motion } from "motion/react"
import { ArrowDownToLine, Linkedin, Mail } from "lucide-react"
import ContactGlobe from "../../assets/images/contact-tech-globe.png"
import { Reveal, RevealItem } from "../../components/shared/Reveal"

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <Reveal  className="mx-auto grid w-full max-w-[1800px] grid-cols-1 px-5 py-5 sm:px-8 lg:px-10 lg:py-7 xl:grid-cols-1 xl:px-12 xl:py-8">
        <RevealItem className="relative z-10 isolate flex min-h-56 w-full flex-col justify-start overflow-hidden pt-3 sm:pt-4 lg:pt-5">
          <motion.img
            src={ContactGlobe}
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -5, 0], rotate: [0, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-0 right-0 z-0 w-[clamp(150px,22vw,380px)] max-w-none object-contain opacity-70 mix-blend-screen sm:w-64 xl:w-56"
          />
          <div className="relative z-10 max-w-[88%]">
            <p className="text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl xl:text-3xl">Let&apos;s Build Something Reliable.</p>
            <p className="mt-3 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6 xl:text-base">I&apos;m always open to connecting with professionals, exploring new opportunities and discussing technology.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/alisson-t-bucchi/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"><Linkedin size={16} /> Connect on LinkedIn</a>
              <a href="mailto:alisson.bucchi@outlook.com" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-slate-500/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 sm:text-sm"><Mail size={16} /> Send me an Email</a>
              <a href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-slate-500/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 sm:text-sm"><ArrowDownToLine size={16} /> Download Resume</a>
            </div>
          </div>
        </RevealItem>
      </Reveal>
    </section>
  )
}
