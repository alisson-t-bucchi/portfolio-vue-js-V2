import { motion } from "motion/react"
import { ArrowDownToLine, Linkedin, Mail, Quote } from "lucide-react"
import Person1 from "../assets/images/patricia-moutinho.webp"
import Person2 from "../assets/images/eduardo-donzelli.webp"
import ContactGlobe from "../assets/images/contact-tech-globe.png"
import { Reveal, RevealItem } from "./Reveal"

const testimonials = [
  {
    text: "He demonstrates a strong team spirit, an excellent willingness to collaborate with colleagues, is highly proactive... Alisson is a responsible, dynamic professional and, without a doubt, an asset to any organization.",
    image: Person1,
    name: "Patricia Moutinho",
    title: "UI Designer and Software Testing — Logicalis Portugal",
  },
  {
    text: "During this time, I could see his dedication, discipline, and, above all, his constant pursuit of knowledge and professional development... I recommend Alisson for his attitude, dedication, and eagerness to grow.",
    image: Person2,
    name: "Eduardo Donzelli Paino",
    title: "Platform Engineer — Streaming @PicPay Brasil",
  },
]

export default function Testimonials() {
  return (
    <section id="contact" className="scroll-mt-24">
      <Reveal className="mx-auto grid w-full max-w-[1800px] grid-cols-1 px-5 py-9 sm:px-8 lg:px-10 lg:py-11 xl:grid-cols-[minmax(0,1.7fr)_minmax(20rem,1fr)] xl:items-stretch xl:gap-8 xl:px-12 xl:py-12">
        <RevealItem id="testimonials" className="min-w-0 pb-8 lg:pb-10 xl:pb-0">
          <div className="flex items-center gap-3 text-sky-400"><Quote size={20} /><p className="text-xs font-semibold uppercase tracking-[0.18em] xl:text-sm">What People Say</p></div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="flex h-full flex-col rounded-xl border border-sky-200/25 bg-gradient-to-b from-[#1b3554] via-[#162b46] to-[#12243d] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(125,211,252,0.12)] transition duration-300 hover:-translate-y-1 hover:border-sky-200/60 hover:shadow-[0_12px_34px_rgba(0,105,220,0.24),inset_0_1px_0_rgba(125,211,252,0.2)] sm:p-6">
                <Quote size={22} className="mb-4 text-sky-300" aria-hidden="true" />
                <blockquote className="flex-1 text-sm leading-6 text-slate-300 xl:text-base xl:leading-7">&ldquo;{testimonial.text}&rdquo;</blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-sky-300/15 pt-4">
                  <img src={testimonial.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{testimonial.name}</p>
                    <p className="mt-1 text-xs text-slate-400 xl:text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealItem>

        <RevealItem className="relative isolate flex min-h-56 flex-col justify-center overflow-hidden border-t border-sky-400/50 pt-7 sm:pt-8 lg:pt-10 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
          <motion.img
            src={ContactGlobe}
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -5, 0], rotate: [0, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-0 right-0 z-0 w-56 max-w-none object-contain opacity-70 mix-blend-screen sm:w-64 xl:w-56"
          />
          <div className="relative z-10 max-w-[88%]">
            <p className="text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl xl:text-3xl">Let&apos;s Build Something Reliable.</p>
            <p className="mt-3 text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6 xl:text-base">I&apos;m always open to connecting with professionals, exploring new opportunities and discussing technology.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/alisson-tex-bucchi/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"><Linkedin size={16} /> Connect on LinkedIn</a>
              <a href="mailto:alisson.bucchi@outlook.com" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-slate-500/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 sm:text-sm"><Mail size={16} /> Send me an Email</a>
              <a href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-slate-500/60 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-300 sm:text-sm"><ArrowDownToLine size={16} /> Download Resume</a>
            </div>
          </div>
        </RevealItem>
      </Reveal>
    </section>
  )
}
