import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  Eye,
  GraduationCap,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react"
import { Reveal, RevealItem } from "./Reveal"

const techStack = [
  {
    title: "Quality Engineering, Security & Performance",
    description: "Engineering reliable, secure and high-performance software through test automation, security validation and performance engineering.",
    items: ["Playwright", "Cypress", "Selenium", "JUnit 5", "Pytest", "JWT", "k6", "OAuth 2.0", "Keycloak"],
    icon: ShieldCheck,
    accent: "blue",
  },
  {
    title: "Data Engineering & Analytics",
    description: "Design, build and validate scalable data pipelines, ensuring data quality, reliable processing and actionable analytics.",
    items: ["Python", "SQL", "Kafka", "PyFlink", "Airbyte", "Avro", "dbt", "Great Expectations", "Pandas", "Power BI", "PostgreSQL"],
    icon: Database,
    accent: "cyan",
  },
  {
    title: "Observability & DevOps",
    description: "Monitor, observe and optimize systems for high availability.",
    items: ["Grafana", "Prometheus", "Docker", "AWS", "GitHub Actions", "Jenkins"],
    icon: Eye,
    accent: "orange",
  },
  {
    title: "AI-Assisted Engineering",
    description: "Leverage AI to improve development, testing and problem-solving.",
    items: ["Vertex AI", "Prompt Engineering", "LLMs"],
    icon: BrainCircuit,
    accent: "purple",
  },
]

const accentStyles = {
  blue: {
    icon: "bg-blue-500/15 text-blue-400",
    border: "border-l-blue-500",
  },
  cyan: {
    icon: "bg-cyan-500/15 text-cyan-400",
    border: "border-l-cyan-400",
  },
  violet: {
    icon: "bg-violet-500/15 text-violet-400",
    border: "border-l-violet-500",
  },
  emerald: {
    icon: "bg-emerald-500/15 text-emerald-400",
    border: "border-l-emerald-500",
  },
  orange: {
    icon: "bg-orange-500/15 text-orange-400",
    border: "border-l-orange-500",
  },
  purple: {
    icon: "bg-purple-500/15 text-purple-400",
    border: "border-l-purple-500",
  },
}

function TechCard({ title, description, items, icon: Icon, accent }) {
  const colors = accentStyles[accent]

  return (
    <article className={`flex min-h-[230px] flex-col rounded-xl border border-white/[0.06] border-l-2 ${colors.border} bg-[#102039]/95 px-6 pb-5 pt-5 shadow-[0_12px_35px_rgba(0,0,0,0.14)] transition duration-300 hover:-translate-y-1 hover:border-sky-400/25`}>
      <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${colors.icon}`}>
        <Icon size={27} strokeWidth={2} />
      </div>
      <h3 className="text-[16px] font-semibold leading-tight text-slate-100">{title}</h3>
      <p className="mt-3 min-h-[66px] text-[13px] leading-5 text-slate-300/90">{description}</p>
      <div className="mt-auto flex flex-wrap content-end gap-1.5 pt-4">
        {items.map((item) => (
          <span key={item} className="rounded-md border border-sky-300/[0.13] bg-[#1a3559]/75 px-2.5 py-1 text-[10px] leading-4 text-slate-200">
            {item}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function TechStack() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 overflow-hidden border-b border-white/[0.07]"
      style={{
        background:
          "radial-gradient(circle at 82% 28%, rgba(39,125,210,0.12), transparent 24%), linear-gradient(135deg, #09172e 0%, #0b1a31 48%, #092238 100%)",
      }}
    >
      <Reveal className="mx-auto w-full max-w-[1800px] px-5 py-10 sm:px-8 lg:px-10 lg:py-12 xl:px-12 xl:py-14">
        <RevealItem>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[3px] w-12 bg-sky-400" />
            <p className="text-xs font-medium tracking-[0.22em] text-sky-200/80 uppercase">Technical Expertise</p>
          </div>
          <h2 className="text-3xl font-semibold leading-tight text-slate-100 sm:text-4xl xl:text-[42px]">
            Skills &amp; <span className="text-sky-400">Technologies</span>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300/85 sm:text-[15px]">
            A comprehensive skill set across Quality Engineering, Data Engineering and modern technologies
            to build reliable, scalable and well-observed systems.
          </p>
        </RevealItem>

        <RevealItem className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {techStack.map((section) => (
            <TechCard key={section.title} {...section} />
          ))}

      {/* <article className="relative flex min-h-[230px] flex-col justify-center overflow-hidden rounded-xl border border-sky-300/[0.28] bg-gradient-to-r from-[#102746] to-[#132746] px-7 shadow-[0_12px_35px_rgba(0,0,0,0.16)] sm:col-span-2">
            <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 92% 70%, rgba(56,189,248,0.34), transparent 28%)" }} />
            <div className="relative">
              <h3 className="text-2xl font-semibold text-slate-100">
                Always <span className="text-sky-400">Learning</span>
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300/90">
                Currently exploring distributed streaming, real-time data processing and the latest advances in Data Engineering and AI.
              </p>
              <button type="button" className="mt-5 flex items-center gap-2 rounded-lg border border-sky-300/20 bg-[#1b395e]/70 px-4 py-2.5 text-xs text-slate-100 transition hover:border-sky-300/50 hover:bg-[#23486f]">
                <GraduationCap size={15} />
                Explore My Learning Journey
                <ArrowRight size={14} />
              </button>
            </div>
          </article> */}
          
        </RevealItem>
      </Reveal>
    </section>
  )
}
