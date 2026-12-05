import { useState } from "react"
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react"
import { SpeedInsights } from "@vercel/speed-insights/react"

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
]

export default function Layout({ children }) {
  const [menuVisible, setMenuVisible] = useState(false)

  const closeMenu = () => setMenuVisible(false)

  return (
    <div className="min-h-screen overflow-hidden">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#050f1e]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] w-full max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12">
          <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-[-0.1em] text-sky-400">AB</span>
            <span className="hidden text-sm font-semibold text-slate-200 sm:block">Alisson T. Bucchi</span>
          </a>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-200 hover:bg-white/10 lg:hidden"
            aria-label={menuVisible ? "Close menu" : "Open menu"}
            aria-expanded={menuVisible}
            onClick={() => setMenuVisible((visible) => !visible)}
          >
            {menuVisible ? <X size={21} /> : <Menu size={21} />}
          </button>

          <div className={`${menuVisible ? "flex" : "hidden"} absolute left-0 right-0 top-[67px] flex-col gap-1 border-b border-white/10 bg-[#071426] p-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}>
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-sky-300 lg:px-0 lg:py-1"
              >
                {label}
              </a>
            ))}
          </div>

          {/* 
          <div className="hidden items-center gap-4 text-slate-300 lg:flex">
            <a href="https://github.com/alisson-t-bucchi" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-sky-300"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/alisson-tex-bucchi/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-sky-300"><Linkedin size={16} /></a>
            <a href="mailto:alisson.bucchi@outlook.com" aria-label="Email" className="transition hover:text-sky-300"><Mail size={16} /></a>
            <a
              href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson"
              target="_blank"
              rel="noreferrer"
              className="ml-1 inline-flex items-center gap-2 rounded-md border border-sky-400/40 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-sky-300 hover:bg-sky-400/10"
            >
              Download Resume <ArrowUpRight size={14} />
            </a>
          </div> 
          */}


        </div>
      </nav>

      <main id="home" className="pt-[68px]">{children}</main>

      <footer className="border-t border-white/[0.08] bg-[#040c18]">
        <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-4 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10 xl:px-12">
          <a href="#home" className="flex items-center gap-3 text-slate-200">
            <span className="text-2xl font-bold tracking-[-0.1em] text-sky-400">AB</span>
            <span><strong>Alisson T. Bucchi</strong><br />Quality Engineering &amp; Data Engineering</span>
          </a>
          <div className="flex flex-wrap gap-5">
            <a href="https://www.linkedin.com/in/alisson-tex-bucchi/" target="_blank" rel="noreferrer" className="hover:text-sky-300">LinkedIn</a>
            <a href="https://github.com/alisson-t-bucchi" target="_blank" rel="noreferrer" className="hover:text-sky-300">GitHub</a>
            <a href="mailto:alisson.bucchi@outlook.com" className="hover:text-sky-300">Email</a>
            <a href="https://issuu.com/alisson-tech-dev/docs/professional_skills_documents_alisson" target="_blank" rel="noreferrer" className="hover:text-sky-300">Resume</a>
          </div>
          <p>© {new Date().getFullYear()} Alisson Bucchi. All rights reserved.</p>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  )
}
