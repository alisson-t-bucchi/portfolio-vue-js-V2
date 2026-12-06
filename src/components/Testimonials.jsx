import { motion } from "motion/react"
import { ArrowDownToLine, Linkedin, Mail, Quote } from "lucide-react"
import Person1 from "../assets/images/patricia-moutinho.webp"
import Person2 from "../assets/images/eduardo-donzelli.webp"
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
    <section id="testimonials" className="scroll-mt-24">
      <Reveal className="mx-auto w-full max-w-[1800px] px-5 py-9 sm:px-8 lg:px-10 lg:py-11 xl:px-12 xl:py-12">
        <RevealItem className="w-full min-w-0 pb-8 lg:pb-10 xl:pb-0">
          <div className="flex items-center gap-3 text-sky-400">
            <Quote size={20} />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] xl:text-sm">
              What People Say
            </p>
          </div>
          <div className="mt-5 grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="flex h-full min-w-0 flex-col rounded-xl border border-sky-200/25 bg-gradient-to-b from-[#1b3554] via-[#162b46] to-[#12243d] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(125,211,252,0.12)] transition duration-300 hover:-translate-y-1 hover:border-sky-200/60 hover:shadow-[0_12px_34px_rgba(0,105,220,0.24),inset_0_1px_0_rgba(125,211,252,0.2)] sm:p-6"
              >
                <Quote
                  size={22}
                  className="mb-4 text-sky-300"
                  aria-hidden="true"
                />
                <blockquote className="flex-1 text-sm leading-6 text-slate-300 xl:text-base xl:leading-7">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-sky-300/15 pt-4">
                  <img
                    src={testimonial.image}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-100">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 xl:text-sm">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealItem>
      </Reveal>
    </section>
  )
}
