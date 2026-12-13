import { ArrowUpRight, Award, Cloud, Sparkles } from "lucide-react"
import { Reveal, RevealItem } from "../../components/shared/Reveal"
import expleoLogo from "../../assets/images/expleo-logo.webp"
import logicalisLogo from "../../assets/images/logicalis-logo.webp"
import solinftecLogo from "../../assets/images/solinftec-logo.webp"

const experiences = [
  {
    company: "Solinftec",
    duration: "1 yr 3 mos",
    location: "Remote",
    employment: "Full-time",
    logo: solinftecLogo,
    roles: [
      {
        title: "Software Quality Assurance - Engineering, Security & Observability",
        period: "Sep 2025 - Present",
        activities: [
          "Defined QA strategy for a large-scale AgTech platform, aligning testing with business goals and user needs.",
          "Built Playwright automation and GitHub Actions CI/CD pipelines to expand coverage and accelerate feedback.",
          "Designed security testing for OAuth, Keycloak, JWT, token handling and session protection.",
          "Implemented K6 performance tests and observability practices for metrics, logs and application behavior.",
          "Used quality indicators and failure analysis to guide reliability and performance improvements.",
        ],
        skills: ["Software Quality", "Playwright", "Security Testing", "K6", "OAuth", "Observability"],
      },
    ],
  },
  {
    company: "Expleo Group",
    duration: "8 mos",
    location: "Dublin, County Dublin, Ireland · Remote",
    employment: "Contract",
    logo: expleoLogo,
    roles: [
      {
        title: "QA & Data Analyst",
        period: "Jan 2025 - Aug 2025",
        activities: [
          "Designed and executed web and mobile test strategies with Cypress and Playwright.",
          "Conducted exploratory, functional and regression testing to improve defect detection.",
          "Analyzed test results, application behavior and quality metrics to identify recurring issues.",
          "Validated data with SQL and collaborated with Agile teams to improve testing processes and delivery timelines.",
        ],
        skills: ["SQL", "Software Quality", "Cypress", "Playwright", "Agile"],
      },
    ],
  },
  {
    company: "Logicalis",
    duration: "3 yrs 1 mo",
    location: "Oeiras, Lisbon, Portugal · Hybrid",
    employment: "Full-time",
    logo: logicalisLogo,
    roles: [
      {
        title: "QA Engineer & Data Developer | Analyst Specialist",
        period: "Jan 2022 - Jan 2025",
        activities: [
          "Led quality engineering and automation strategies across enterprise systems to support reliable continuous delivery.",
          "Built ETL and data integration pipelines using Cisco APIs, Make and Apache Airflow.",
          "Developed automated and manual end-to-end, integration and unit tests with Selenium, Cypress, Cucumber, JUnit 5 and Pytest.",
          "Integrated testing into Jenkins and Jira-based CI/CD workflows, collaborating with DevOps teams on Docker and AWS.",
        ],
        skills: ["TypeScript", "Software Quality", "Data Integration", "CI/CD", "Automation"],
      },
    ],
  },
]

const credentials = [
  { title: "AWS Certified Cloud Practitioner", provider: "Amazon Web Services", year: "Issued 2024", icon: Cloud },
  { title: "Python Professional Certificate", provider: "Python Institute", year: "Issued 2024", icon: Award },
]

function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-white/[0.07]">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-6 px-5 py-9 sm:px-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 lg:px-10 lg:py-11 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-12 xl:px-12 xl:py-12">
        <RevealItem>
          <h2 className="text-2xl font-semibold leading-tight text-slate-100 xl:text-3xl">Professional <span className="text-sky-400">Experience</span></h2>
          <p className="mt-3 text-sm leading-6 text-slate-400 xl:text-base xl:leading-7">Building quality into software and data systems.</p>
          <a href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-md border border-sky-400/30 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-300 xl:text-sm">
            View Full Resume <ArrowUpRight size={15} />
          </a>
        </RevealItem>
        <RevealItem>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {experiences.map((experience) => (
              <article key={experience.company} className="rounded-2xl border border-blue-200/20 bg-gradient-to-br from-[#18304c] to-[#11233a] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.06)] transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 sm:p-6 xl:p-7">
                <div className="flex items-start gap-4 sm:gap-5">
                  {experience.logo ? (
                    <img src={experience.logo} alt={`${experience.company} logo`} className="h-14 w-14 shrink-0 rounded-lg object-contain bg-slate-950/20 p-1 sm:h-16 sm:w-16" />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-slate-100 sm:text-lg xl:text-xl">{experience.company}</h3>
                    <p className="mt-1 text-sm text-slate-400">{experience.employment} · {experience.duration}</p>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">{experience.location}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-5">
                  {experience.roles.map((role) => (
                    <div key={`${role.title}-${role.period}`} className="border-t border-sky-200/10 pt-4 first:border-t-0 first:pt-0">
                      <h4 className="text-sm font-semibold text-slate-100 sm:text-base">{role.title}</h4>
                      <p className="mt-1 text-xs text-sky-300/80 sm:text-sm">{role.period}</p>
                      <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm leading-6 text-slate-300 xl:text-base xl:leading-7">
                        {role.activities.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {role.skills.map((item) => (
                          <span key={item} className="rounded-full bg-blue-300/10 px-3 py-1.5 text-xs text-sky-200">{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </RevealItem>
      </Reveal>
    </section>
  )
}

function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24 border-b border-white/[0.07]">
      <Reveal className="mx-auto grid w-full max-w-[1800px] gap-6 px-5 py-9 sm:px-8 md:grid-cols-[260px_minmax(0,1fr)] md:gap-9 lg:px-10 lg:py-11 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-12 xl:px-12 xl:py-12">
        <RevealItem>
          <h2 className="text-2xl font-semibold leading-tight text-slate-100 xl:text-3xl">Certifications &amp; <span className="text-sky-400">Learning</span></h2>
          <p className="mt-3 text-sm leading-6 text-slate-400 xl:text-base xl:leading-7">Continuous learning is part of my journey.</p>
        </RevealItem>
        <RevealItem className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {credentials.map(({ title, provider, year, icon: Icon }) => (
            <article key={title} className="flex items-center gap-4 rounded-2xl border border-sky-200/[0.13] bg-gradient-to-br from-[#142943] to-[#102139] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.05)] transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 sm:p-6">
              <span className="rounded-xl bg-amber-400/10 p-3 text-amber-300"><Icon size={26} /></span>
              <div>
                <h3 className="text-sm font-semibold text-slate-100 xl:text-base">{title}</h3>
                <p className="mt-1.5 text-xs text-slate-400 xl:text-sm">{provider}</p>
                <p className="mt-1 text-xs text-slate-500 xl:text-sm">{year}</p>
              </div>
            </article>
          ))}
          <article className="flex items-center gap-4 rounded-2xl border border-sky-300/25 bg-gradient-to-br from-[#183653] to-[#11243d] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(186,230,253,0.07)] transition duration-300 hover:-translate-y-1 hover:border-sky-200/50 sm:p-6">
            <span className="rounded-xl bg-blue-400/10 p-3 text-sky-300"><Sparkles size={26} /></span>
            <div>
              <h3 className="text-sm font-semibold text-slate-100 xl:text-base">Currently Exploring</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-400 xl:text-sm xl:leading-6">Apache Kafka · Distributed Streaming · PyFlink · Cloud Architecture &amp; AWS</p>
            </div>
          </article>
        </RevealItem>
      </Reveal>
    </section>
  )
}

export function ExperienceAndCertifications() {
  return (
    <>
      <ExperienceSection />
      <CertificationsSection />
    </>
  )
}
