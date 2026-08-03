import { useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const skills = [
  "Python", "Java", "C", "C++", "R", "JavaScript / Node.js",
  "SQL", "React", "OCaml", "Assembly", "AWS",
  "PyTorch", "TensorFlow", "Bloomberg", "Excel",
];

const coursework = [
  "Data Structures & Algorithms",
  "Machine Learning",
  "Scalable & Cloud Computing",
  "Statistics & Probability",
  "Computer Systems",
  "Linear Algebra",
  "Complexity Theory",
  "Mathematical Foundations for CS",
  "Finance",
  "Accounting",
  "Physics",
];

const csExperience = [
  {
    org: "Centre for the Governance of AI",
    location: "Oxford, UK (Remote)",
    role: "AI Research Assistant",
    period: "Mar 2024 – Present",
    bullets: [
      "Decomposed 22K AI startups into products/tasks using LLMs; quantified workforce automation via cosine similarity between embeddings and O*NET occupations. Used PCA and t-SNE to show AI startups disproportionately target higher-income, higher-education jobs.",
      "Implemented standardized LLM prompting and evaluation on O*NET tasks to measure labor automation capabilities using LangChain and retrieval-augmented generation.",
      "Built an autonomous browser agent based on Super AGI to quantify productivity gains from LLM agents.",
    ],
  },
  {
    org: "Wharton OID Department & OpenAI",
    location: "Philadelphia, PA",
    role: "AI Research Assistant",
    period: "Jan 2023 – Jan 2024",
    bullets: [
      "Collaborated with OpenAI researchers on \"GPTs are GPTs: An Early Look at the Labor Market Impact Potential of Large Language Models\" — featured in the Wall Street Journal and published in Science (2024).",
      "Scraped 2M GitHub forks from 1K repositories to map post-ChatGPT developer interest; applied a difference-in-differences model to quantify growth rates.",
      "Developed semantic similarity search with FAISS and HNSW, implementing word vector indexing with GloVe, Transformer models, and Word2Vec.",
    ],
  },
  {
    org: "KALYP Financial Technologies",
    location: "London, UK",
    role: "Software Engineer",
    period: "Jun 2021 – Jun 2022",
    bullets: [
      "Built an optimization algorithm for KALYP's blockchain, balancing privacy, liquidity, and security for unspent transaction outputs (UTXOs).",
      "Developed a GUI and API to monitor American Depositary Receipt transactions between market makers.",
    ],
  },
];

const projects = [
  {
    name: "Scalable & Cloud Computing",
    subtitle: "Final Class Project",
    period: "Jan – May 2024",
    description:
      "Built a social media platform with group chat, graph-based recommendations, NLP, and user auth using AWS RDS/S3, Kafka, WebSockets, Chroma DB, and Apache Spark.",
  },
  {
    name: "Computer Systems & Architecture",
    subtitle: "Final Class Project",
    period: "Jan – May 2024",
    description:
      "Implemented an LC4 assembler/disassembler in C (assembly ↔ machine code via hash table), a von Neumann CPU simulator, and OS traps in assembly to modify I/O devices.",
  },
  {
    name: "Good Samaritan App",
    subtitle: "App Developer (iOS & Android)",
    period: "Sep 2020 – Sep 2022",
    description:
      "Built a React Native app connected to non-profit databases for volunteer sign-up and login at the Good Samaritan Family Resource Center.",
  },
  {
    name: "Closed End Fund Algorithm",
    subtitle: "S&P 500 & JNK Liquid High Yield Indices",
    period: "May 2021 – May 2022",
    description:
      "Designed an algorithm to maximize closed-end fund discounts; outperformed the S&P 500 by 15% with 70% overlap and an 11% average discount.",
  },
];

type Section = "about" | "experience" | "projects";

export default function App() {
  const [active, setActive] = useState<Section>("about");

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <header className="max-w-3xl mx-auto px-6 pt-16 pb-10">
        <h1
          className="text-5xl font-medium mb-1 tracking-tight"
          style={{ fontFamily: "'Lora', serif" }}
        >
          Julia E. Susser
        </h1>
        <p className="text-muted-foreground text-base mb-6 font-light">
          M&T Engineering + Wharton &mdash; Computer Science &amp; Economics &middot; Penn &rsquo;26
        </p>
        <div className="flex items-center gap-5 text-sm text-muted-foreground flex-wrap">
          <a
            href="mailto:jsusser@wharton.upenn.edu"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Mail size={14} />
            jsusser@wharton.upenn.edu
          </a>
          <a
            href="tel:4154056458"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Phone size={14} />
            415-405-6458
          </a>
          <a
            href="https://github.com/Julia-Susser"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Github size={14} />
            Julia-Susser
          </a>
          <a
            href="https://linkedin.com/in/julia-susser"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Linkedin size={14} />
            julia-susser
          </a>
        </div>
      </header>

      {/* Nav */}
      <nav className="max-w-3xl mx-auto px-6 mb-12">
        <div className="flex gap-0 border-b border-border">
          {(["about", "experience", "projects"] as Section[]).map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`px-5 py-2.5 text-sm capitalize tracking-wide transition-all border-b-2 -mb-px ${
                active === s
                  ? "border-foreground text-foreground font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {s === "about" ? "Education & Skills" : s === "experience" ? "Experience" : "Projects"}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 pb-24">
        {active === "about" && (
          <div className="space-y-12">
            {/* Education */}
            <section>
              <h2
                className="text-xs uppercase tracking-widest text-muted-foreground mb-6 font-medium"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Education
              </h2>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <h3
                      className="text-lg font-medium"
                      style={{ fontFamily: "'Lora', serif" }}
                    >
                      University of Pennsylvania
                    </h3>
                    <span className="text-sm text-muted-foreground">May 2026</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-0.5">Philadelphia, PA</p>
                  <p className="text-sm mb-0.5">
                    <span className="font-medium">Jerome Fisher M&T Program</span> &mdash; dual degree, Engineering + Wharton
                  </p>
                  <p className="text-sm mb-0.5">
                    BSE in Computer Science, Minor in Mathematics &middot; BS in Economics
                  </p>
                  <p className="text-sm mb-0.5">
                    Concentrations in Finance and Statistics &middot; GPA: 3.97
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Joseph Wharton Scholar &middot; Wharton Investment & Trading Group &middot; Python Instructor for K–12 students
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <h3
                      className="text-lg font-medium"
                      style={{ fontFamily: "'Lora', serif" }}
                    >
                      Massachusetts Institute of Technology
                    </h3>
                    <span className="text-sm text-muted-foreground">Jun 2024</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-0.5">Online</p>
                  <p className="text-sm">
                    Statistics for Applications &middot; Prediction: Machine Learning and Statistics
                  </p>
                </div>
              </div>
            </section>

            {/* Coursework */}
            <section>
              <h2
                className="text-xs uppercase tracking-widest text-muted-foreground mb-5 font-medium"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Relevant Coursework
              </h2>
              <div className="flex flex-wrap gap-2">
                {coursework.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full border border-border"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section>
              <h2
                className="text-xs uppercase tracking-widest text-muted-foreground mb-5 font-medium"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Technical Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 text-xs bg-card border border-border rounded-full"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </section>
          </div>
        )}

        {active === "experience" && (
          <div className="space-y-12">
            <h2
              className="text-xs uppercase tracking-widest text-muted-foreground mb-6 font-medium"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Computer Science Research &amp; Engineering
            </h2>
            {csExperience.map((job) => (
              <div key={job.org} className="group">
                <div className="flex justify-between items-start flex-wrap gap-1 mb-0.5">
                  <h3
                    className="text-lg font-medium"
                    style={{ fontFamily: "'Lora', serif" }}
                  >
                    {job.org}
                  </h3>
                  <span
                    className="text-xs text-muted-foreground mt-1.5"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {job.period}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {job.role} &middot; {job.location}
                </p>
                <ul className="space-y-2">
                  {job.bullets.map((b, i) => (
                    <li key={i} className="text-sm leading-relaxed flex gap-3">
                      <span className="text-accent mt-1.5 shrink-0">&#8212;</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-b border-border" />
              </div>
            ))}
          </div>
        )}

        {active === "projects" && (
          <div>
            <h2
              className="text-xs uppercase tracking-widest text-muted-foreground mb-6 font-medium"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Coding &amp; Personal Projects
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {projects.map((p) => (
                <div
                  key={p.name}
                  className="bg-card border border-border rounded-lg p-5 hover:border-foreground/30 transition-colors"
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h3
                      className="text-base font-medium leading-snug"
                      style={{ fontFamily: "'Lora', serif" }}
                    >
                      {p.name}
                    </h3>
                    <span
                      className="text-xs text-muted-foreground shrink-0 mt-0.5"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {p.period}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{p.subtitle}</p>
                  <p className="text-sm leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-3xl mx-auto px-6 pb-10 text-xs text-muted-foreground border-t border-border pt-6">
        Julia E. Susser &middot; Philadelphia, PA
      </footer>
    </div>
  );
}