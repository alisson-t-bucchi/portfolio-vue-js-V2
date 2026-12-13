import { motion } from "motion/react"
import { ArrowUpRight, Github } from "lucide-react"
import { useState } from "react"
import { Reveal, RevealItem } from "../../components/shared/Reveal"

import ComingSoon from "../../assets/images/coming-soon.webp"
//
import SaucedemoPage from "../../assets/images/saucedemo-page.webp"
//
import CostOfLivingPredictor from "../../assets/images/cost-of-living-ai.webp"
//
import AIChefDeCuisine from "../../assets/images/ai-chef-de-cuisine.webp"
import AIChefDeCuisineVideo from "../../assets/videos/ai-chef-de-cuisine.mp4"
//
import DashboardPowerBI_1 from "../../assets/images/DashboardPowerBI-1.png"
import DashboardPowerrBI_1Video from "../../assets/videos/power-bi-dashboards.mp4"
//
import BugBank from "../../assets/images/bug-bank.webp"
import BrowserStackDemo from "../../assets/images/browser-stack-demo.webp"

//import icons//
import JavaScriptIcon from "../../assets/icons/javascript-original.svg"
import PlaywrightIcon from "../../assets/icons/playwright-original.svg"
import PythonIcon from "../../assets/icons/python-original.svg"
import AllureIcon from "../../assets/icons/allure-framework.svg"
import CypressIcon from "../../assets/icons/cypressio-original.svg"
import K6Icon from "../../assets/icons/k6-original.svg"
import ScikitlearnIcon from "../../assets/icons/scikitlearn-original.svg"
import StreamlitIcon from "../../assets/icons/streamlit-original-wordmark.svg"
import PandasIcon from "../../assets/icons/pandas-original-wordmark.svg"
import CohereIcon from "../../assets/icons/cohere-color.svg"
import MySQLIcon from "../../assets/icons/mysql-original-wordmark.svg"
import PowerBIIcon from "../../assets/icons/power-bi-icon.svg"
import GitHubActionsIcon from "../../assets/icons/githubactions-original.svg"
import MochaReportIcon from "../../assets/icons/mocha-original.svg"
import RobotFrameworkIcon from "../../assets/icons/robotframework-original.svg"
import GreatExpectationsIcon from "../../assets/icons/gx-logo.svg"


const containerVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.22,
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 22,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
        },
    },
}

const qaProjects = [
    {
        id: 1,
        image: SaucedemoPage,
        title: "Playwright test suite for Saucedemo Store by Swag Labs.",
        description:    "The E2E test suite supports scalable workflows and critical navigation scenarios, enhancing overall reliability.\n" + 
                        "📌 Highlights: High test coverage, parallel execution, modular architecture.\n" + 
                        "📈 Results: Significant reduction in production bugs and improved shopping flow consistency. \n" +
                        "⚙️ Tools: ",
        icons: [
            { icon: JavaScriptIcon, name: "JavaScript" },
            { icon: PlaywrightIcon, name: "Playwright" },
            { icon: MochaReportIcon, name: "Mocha Awesome Report" },
            { icon: GitHubActionsIcon, name: "Github Actions" },
        ], 
        video: ComingSoon,  //criar video
        code: "https://github.com/alisson-t-bucchi/saucedemo-playwright-js.git", 
    },
    {
        id: 2,
        image: BugBank,
        title: "Robot Framework test suite for Bug Bank.",
        description:    "The solution ensures clear and traceable test logic through Gherkin syntax and rich reporting. \n" + 
                        "📌 Highlights: Business-readable test cases, visual evidence, CI integration \n" +
                        "📈 Results: Early regression detection and faster test cycles. \n" +
                        "⚙️ Tools: ", 
        icons: [
            { icon: PythonIcon, name: "Python" },
            { icon: RobotFrameworkIcon, name: "Robot Framework" },
            { icon: AllureIcon, name: "Allure" },
            { icon: GitHubActionsIcon, name: "Github Actions" },
        ], 
        video: ComingSoon, //criar video
        code:"https://github.com/alisson-t-bucchi/bug_bank_robot_python.git"
    },
/*     {
        id: 3,
        image: OrangeHRM,
        title: "Selenium with BDD test suite for Orange HRM Demo.",
        description:    "Scalable testing architecture covers key customer service flows.\n" +
                        "📌 Highlights: Reusable steps, CI/CD-ready, multiplatform testing. \n" +
                        "📈 Results: Increased system reliability and enhanced operator experience. \n" +
                        "⚙️ Tools: ",
        icons: [
            { icon: JavaIcon, name: "Java" },
            { icon: SeleniumIcon, name: "Selenium" },
            { icon: CucumberIcon, name: "Cucumber" },
            { icon: JunitIcon, name: "Junit 5" }, 
            { icon: AllureIcon, name: "Allure" },
            { icon: JMeterIcon, name: "JMeter" },
            { icon: JenkinsIcon, name: "Jenkins" },
        ],
        video: ComingSoon,
        code: "https://github.com/alisson-t-bucchi"
    },
    {
        id: 4,
        image: AutomationPractice,
        title: "Selenium test suite for Automation Practice page.", //http://www.automationpractice.pl/index.php
        description:    "End-to-end testing suite following the Page Object Model, designed to validate page dynamics, responsiveness, and user journey. \n" +
                        "📌 Highlights: Clean reports, scalable structure, maintainable design. \n" +
                        "📈 Results: Reduced release rework and verified interface stability. \n" +
                        "⚙️ Tools: ",
        icons: [
            { icon: PythonIcon, name: "Python" },
            { icon: SeleniumIcon, name: "Selenium" },
            { icon: PytestIcon, name: "Pytest" }, 
            { icon: AllureIcon, name: "Allure" },
            { icon: JenkinsIcon, name: "Jenkins" },
        ],
        video: ComingSoon,
        code: "https://github.com/alisson-t-bucchi"
    }, */
    {
        id: 5,
        image: BrowserStackDemo,
        title: "Cypress test suite for BrowserStack Demo.", //https://bstackdemo.com/
        description:    "Scalable E2E automation, featuring load testing and detailed reports. \n" +  
                        "Optimized for modern front-end architectures and user flow analysis. \n" +
                        "📌 Highlights: Stress testing, behavioral insights, CI-ready automation. \n" + 
                        "📈 Results: Performance boost in critical scenarios and data-driven decisions. \n" +
                        "⚙️ Tools: ", 
        icons: [
            { icon: JavaScriptIcon, name: "JavaScript" },
            { icon: CypressIcon, name: "Cypress" },
            { icon: AllureIcon, name: "Allure Reports" },
            { icon: K6Icon, name: "K6" },
            { icon: GitHubActionsIcon, name: "Github Actions" },
        ], 
        video: ComingSoon, //criar video
        code: "https://github.com/alisson-t-bucchi/browserstack-cypress-js.git"
    },
];

const dataQualityProjects = [
    {
      id: 1,
      image: ComingSoon,
      title: "E-Commerce Data Quality & Analytics Pipeline",
      description: "End-to-end data pipeline built on the Brazilian Olist public dataset.\n" +
               "Includes ingestion, profiling, and data quality validation with Great Expectations.\n" +
               "Transforms raw e-commerce data into a relational model loaded into MySQL.\n" +
               "📌 Highlights: Automated data quality checks, curated analytics schema, and seamless integration with Power BI.\n" +
               "📈 Results: Reliable business metrics, improved trust in data, and continuous monitoring of both quality and KPIs.",
      icons: [
        { icon: PythonIcon, name: "Python" },
        { icon: PandasIcon, name: "Pandas" },
        { icon: GreatExpectationsIcon, name: "Great Expectations" },
        { icon: MySQLIcon, name: "MySQL" },
        { icon: PowerBIIcon, name: "Power BI" },
  ],  
  video: ComingSoon,
  code: "https://github.com/alisson-t-bucchi/ecommerce-data-quality-pipeline"
},

   /*  {
      id: 2,
      image: ComingSoon,
      title: "Chatbot Application.",
      description:  "Real-time chatbot app with Firebase integration.\n" +
                    "Features user authentication, persistent chat history, and seamless live messaging.\n" +
                    "📌 Highlights: Scalable backend, session persistence, secure messaging flow.\n" +
                    "📈 Results: Real-time interaction with reliable communication and user state management.",
      icons: [
        { icon: JavaScriptIcon, name: "JavaScript" },
        { icon: ReactIcon, name: "React" },
        { icon: TailwindcssIcon, name: "Tailwindcss" },
        { icon: NodeIcon, name: "Node.js" },
        { icon: FirebaseIcon, name: "Firebase" },
    ],  
      video: ComingSoon,
      code: ""
    }, */
];

const iaProjects = [
    {
      id: 1,
      image: CostOfLivingPredictor,
      title: "Global cost of living predictor using Machine Learning.",
      description:  "Interactive cost of living predictor for any country and city, built in Python.\n" +
                    "Applies data analysis and supervised learning with an intuitive controls and dynamic predictions for users.\n" +
                    "📌 Highlights: Clean UI, accurate ML model, data-driven insights.\n" +
                    "📈 Results: Enables geographic cost comparisons and predictive planning with practical accuracy.\n" +
                    "🤖 Technologies: ",
      icons: [
        { icon: PythonIcon, name: "Python" },
        { icon: PandasIcon, name: "Pandas" },
        { icon: ScikitlearnIcon, name: "Scikilearn" },
        { icon: StreamlitIcon, name: "Streamlit" },
    ],  
      video: ComingSoon,
      code: "https://github.com/alisson-t-bucchi/cost-of-living-ai-ml.git"
    },
    {
        id: 2,
        image: AIChefDeCuisine,
        title: "Chef de cuisine with AI.",
        description:    "AI-powered recipe generator built with dual measurement systems (metric and imperial) for global accessibility using Regex for accurate parsing of ingredients and quantities.\n" +
                        "📌 Highlights: Natural language generation, intuitive design, multi-unit output.\n" +
                        "📈 Results: Produces diverse and personalized recipes in seconds with readable formatting.\n" +
                        "🤖 Technologies: ",
        icons: [
            { icon: PythonIcon, name: "Python" },
            { icon: CohereIcon, name: "Cohere" },
            { icon: StreamlitIcon, name: "Streamlit" },
        ],  
        video: AIChefDeCuisineVideo,
        code: "https://github.com/alisson-t-bucchi/chef_de_cuisine_ai.git"
    },
    {      
        id: 3,
        image: DashboardPowerBI_1, 
        title: "Power BI Dashboards.",
        description:    "Interactive dashboard built with Power BI using Excel-based databases and an ETL framework for data transformation.\n" +
                        "📌 Highlights: Accurate visualizations, intuitive layout, actionable business insights.\n" +
                        "📈 Results: Beautiful and insightful graphics that enhance decision-making.\n" +
                        "🤖 Technologies: ",
        icons: [
            { icon: PowerBIIcon, name: "Power BI" },
        ],
        video: DashboardPowerrBI_1Video,
        code: "https://github.com/alisson-t-bucchi/power-bi-dashboards.git"
    }, 
];

const featuredProjects = [
  { ...qaProjects[0], category: "Quality Engineering" },
  { ...dataQualityProjects[0], category: "Data Engineering" },
  { ...iaProjects[2], category: "Analytics" },
  { ...qaProjects[2], category: "Quality Engineering" },
]

const projectCategories = [
  { label: "Featured", projects: featuredProjects },
  { label: "Quality Engineering", projects: qaProjects.map((project) => ({ ...project, category: "Quality Engineering" })) },
  { label: "Data Engineering", projects: dataQualityProjects.map((project) => ({ ...project, category: "Data Engineering" })) },
  { label: "AI & Analytics", projects: iaProjects.map((project) => ({ ...project, category: "AI & Analytics" })) },
]

const ProjectCard = ({ image, title, description, icons, code, video, category }) => (
  <motion.article
    whileHover={{ y: -5, scale: 1.01 }}
    transition={{ duration: 0.2 }}
    className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-sky-200/25 bg-gradient-to-b from-[#1b3554] via-[#162b46] to-[#12243d] shadow-[0_8px_24px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(125,211,252,0.12)] transition duration-300 hover:border-sky-200/60 hover:shadow-[0_12px_34px_rgba(0,105,220,0.24),inset_0_1px_0_rgba(125,211,252,0.2)]"
  >
    <div className="relative h-32 overflow-hidden border-b border-sky-300/15 sm:h-36">
      <img src={image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute left-3 top-2.5 rounded-full border border-emerald-200/50 bg-emerald-500 px-2.5 py-1 text-[10px] font-semibold text-emerald-950 shadow-[0_2px_12px_rgba(52,211,153,0.3)]">{category}</span>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1729]/45 via-transparent to-white/[0.04]" />
    </div>
    <div className="flex flex-1 flex-col p-4 sm:p-[18px]">
      <h3 className="text-sm font-semibold leading-5 text-slate-100">{title}</h3>
      <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-300/90">{description.split("\n")[0]}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {icons.slice(0, 4).map(({ name }) => <span key={name} className="rounded-full border border-blue-300/15 bg-blue-400/15 px-2.5 py-1 text-[10px] font-medium text-blue-100">{name}</span>)}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <a href={code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/45 bg-slate-950/25 px-2.5 py-1.5 text-[10px] font-semibold text-slate-100 transition hover:border-sky-300 hover:bg-sky-400/10 hover:text-sky-100">
          <Github size={13} /> View on GitHub <ArrowUpRight size={12} />
        </a>
        {video && video !== ComingSoon && (
          <a href={video} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-sky-400/45 px-2.5 py-1.5 text-[10px] font-semibold text-sky-200 transition hover:border-sky-300 hover:bg-sky-400/10">
            Watch Demo <ArrowUpRight size={12} />
          </a>
        )}
      </div>
    </div>
  </motion.article>
)

export default function Cards() {
  const [selectedCategory, setSelectedCategory] = useState("Featured")
  const selectedProjects = projectCategories.find(({ label }) => label === selectedCategory)?.projects ?? featuredProjects

  return (
    <section id="projects" className="scroll-mt-24 border-b border-white/[0.07]">
      <div className="mx-auto w-full max-w-[1800px] px-5 py-9 sm:px-8 sm:py-10 lg:px-10 lg:py-11 xl:px-12 xl:py-12">
        <div className="grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-10">
          <div>
            <Reveal>
              <RevealItem>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Selected work</p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-slate-100 xl:text-3xl">Featured <span className="text-sky-400">Projects</span></h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">Real-world projects that demonstrate my skills in data engineering and quality.</p>
              </RevealItem>
              <RevealItem className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                {projectCategories.map(({ label }) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={selectedCategory === label}
                    onClick={() => setSelectedCategory(label)}
                    className={`rounded-full border px-3.5 py-1.5 text-[11px] transition sm:px-4 sm:py-2 sm:text-xs ${selectedCategory === label ? "border-sky-400/50 bg-sky-400/10 text-sky-200" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"}`}
                  >
                    {label}
                  </button>
                ))}
              </RevealItem>
            </Reveal>
          </div>
          <motion.div
            key={selectedCategory}
            className={selectedCategory === "Featured"
              ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
              : "grid gap-3 sm:grid-cols-2 xl:flex xl:overflow-x-auto xl:pb-2"}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2, once: true }}
            variants={containerVariants}
          >
            {selectedProjects.map((project) => (
              <motion.div key={`${selectedCategory}-${project.id}-${project.title}`} variants={cardVariants} className={selectedCategory === "Featured" ? "" : "xl:min-w-[240px] xl:flex-1"}>
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
