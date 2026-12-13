import { Check, Code2, Github, GraduationCap, Linkedin, Mail, Settings2, ShieldCheck } from "lucide-react"
import PersonalImage from "../../assets/images/personal_image.png"
import { Reveal, RevealItem } from "../../components/shared/Reveal"

const approach = [
  { title: "Quality by design", detail: "Build reliable into every stage.", icon: Check },
  { title: "Data-driven decisions", detail: "Turn data into insights.", icon: Code2 },
  { title: "Automation at Scale", detail: "Reduce manual efforts.", icon: Settings2 },
  { title: "Reliability through observability", detail: "Monitor, understand and improve.", icon: ShieldCheck },
  { title: "Continuous improvement", detail: "Keep learning and building together.", icon: GraduationCap },
]

export default function AboutMe() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-white/[0.07]">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)_minmax(300px,0.8fr)] lg:items-stretch lg:gap-10 lg:px-10 lg:py-10 xl:grid-cols-[260px_minmax(0,1.5fr)_minmax(400px,1fr)] xl:gap-12 xl:px-12">
        <RevealItem className="flex flex-col items-center gap-4">
          <img
            src={PersonalImage}
            alt="Alisson Bucchi"
            className="h-auto w-auto rounded-full object-cover object-top shadow-[0_8px_30px_rgba(27,104,197,.2)] transition duration-500 hover:scale-[1.04] hover:shadow-[0_8px_38px_rgba(27,140,255,.32)] sm:h-32 sm:w-32 lg:h-[240px] lg:w-[185px] xl:h-[290px] xl:w-[240px]"
          />
          <div className="flex w-full flex-nowrap items-center justify-center gap-4 whitespace-nowrap text-sm text-slate-400">
            {/* <span className="inline-flex items-center gap-1"><MapPin size={22} /> Brazil</span> */}
            <a href="https://www.linkedin.com/in/alisson-tex-bucchi/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-sky-300"><Linkedin size={22} /></a>
            <a href="https://github.com/alisson-t-bucchi" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-sky-300"><Github size={22} /></a>
            <a href="mailto:alisson.bucchi@outlook.com" aria-label="Email" className="transition-colors hover:text-sky-300"><Mail size={22} /></a>
          </div>
        </RevealItem>

        <RevealItem className="lg:py-1">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100 xl:text-[32px]">About <span className="text-sky-400">Me</span></h2>
          <p className="mt-3 text-sm text-slate-300 xl:text-lg">Hi, I&apos;m Alisson Bucchi.</p>
          <p className="mt-3 text-sm leading-6 text-slate-400 xl:text-lg xl:leading-[1.85rem]">
            I&apos;m a Quality Engineering professional focused on building reliable software and data-driven systems. I&apos;m expanding my expertise in Data Engineering and Analytics, with a focus on building reliable, scalable and data-driven solutions.
          </p>
          <p className="mt-4 text-xs font-semibold text-slate-200 xl:text-base">Quality by design. Data-driven decisions. Automation as leverage.</p>
        </RevealItem>

        <RevealItem className="border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:py-1 lg:pl-8 lg:pt-1 xl:pl-10">
          <h3 className="mb-5 text-sm font-semibold text-slate-100 xl:text-lg">My Approach</h3>
          <ul className="space-y-4">
            {approach.map(({ title, detail, icon: Icon }) => (
              <li key={title} className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-1">
                <Icon size={21} className="mt-0.5 shrink-0 text-sky-400" />
                <div>
                  <p className="text-xs font-semibold text-slate-200 xl:text-sm">{title}</p>
                  <p className="mt-1 text-[11px] text-slate-400 xl:text-sm">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </RevealItem>
      </Reveal>
    </section>
  )
}
