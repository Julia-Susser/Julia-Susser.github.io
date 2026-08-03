import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import juliaPhoto from "@/imports/Julia_Susser_Photo.png";

const skills = [
  "Python", "Java", "C", "C++", "R", "JavaScript / Node.js",
  "SQL", "React", "OCaml", "Assembly (RISC-V & LC4)",
  "System Verilog", "AWS", "PyTorch",
];

const coursework = [
  "Algorithms",
  "Data Structures",
  "Operating Systems",
  "Computer Architecture",
  "Machine Learning",
  "Cloud Computing",
  "Databases",
  "Statistics & Probability",
  "Linear Algebra",
  "Complexity Theory",
  "Finance",
  "Accounting",
  "Investment Management",
];

export default function App() {
  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-10 sm:py-16">

        {/* Header */}
        <header className="mb-10 sm:mb-12">
          {/* Mobile: stacked. Desktop: side by side */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-secondary shrink-0 ring-2 ring-border">
              <ImageWithFallback
                src={juliaPhoto}
                alt="Julia Susser"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:pt-1">
              <h1
                className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Julia E. Susser
              </h1>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                M&T Engineering + Wharton &nbsp;&middot;&nbsp; CS &amp; Economics &nbsp;&middot;&nbsp; Penn &rsquo;26
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {[
                  { icon: <Mail size={12} />, label: "jsusser@wharton.upenn.edu", href: "mailto:jsusser@wharton.upenn.edu" },
                  { icon: <Phone size={12} />, label: "415-405-6458", href: "tel:4154056458" },
                  { icon: <Github size={12} />, label: "Julia-Susser", href: "https://github.com/Julia-Susser" },
                  { icon: <Linkedin size={12} />, label: "julia-susser", href: "https://linkedin.com/in/julia-susser" },
                ].map(({ icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-accent transition-colors duration-150"
                  >
                    {icon}
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-10">

          {/* Education */}
          <section>
            <h2
              className="text-xs uppercase tracking-widest text-muted-foreground mb-5"
              style={{ letterSpacing: "0.12em" }}
            >
              Education
            </h2>

            {/* Penn block */}
            <div className="mb-1">
              <div className="flex justify-between items-baseline gap-2 flex-wrap">
                <h3
                  className="text-base font-semibold text-foreground"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  University of Pennsylvania
                </h3>
                <span className="text-xs text-muted-foreground shrink-0">Philadelphia, PA</span>
              </div>

              {/* Undergrad row */}
              <div className="mt-1.5">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-sm text-foreground">Jerome Fisher M&T &mdash; BSE Computer Science, Minor in Mathematics</p>
                    <p className="text-sm text-foreground">Wharton School &mdash; BS Economics, Finance &amp; Statistics</p>
                    <p className="text-sm text-muted-foreground mt-0.5">GPA: 3.91</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0 pt-0.5">May 2026</span>
                </div>
              </div>

              {/* Bocconi — indented under Penn */}
              <div className="mt-3 pl-4 border-l-2 border-border">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-sm text-foreground">Università Bocconi &mdash; Junior Year Study Abroad</p>
                    <p className="text-xs text-muted-foreground">Milano, Italy</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0 pt-0.5">Dec 2024</span>
                </div>
              </div>

              {/* MSE — indented under Penn */}
              <div className="mt-3 pl-4 border-l-2 border-border">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-sm text-foreground">MSE in Computer Science</p>
                    <p className="text-xs text-muted-foreground">School of Engineering and Applied Science</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0 pt-0.5">Dec 2026</span>
                </div>
              </div>
            </div>
          </section>

          <div className="border-t border-border" />

          {/* Coursework */}
          <section>
            <h2
              className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
              style={{ letterSpacing: "0.12em" }}
            >
              Relevant Coursework
            </h2>
            <div className="flex flex-wrap gap-2">
              {coursework.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-1 text-xs rounded-md bg-secondary text-secondary-foreground border border-border"
                >
                  {c}
                </span>
              ))}
            </div>
          </section>

          <div className="border-t border-border" />

          {/* Skills */}
          <section>
            <h2
              className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
              style={{ letterSpacing: "0.12em" }}
            >
              Technical Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 text-xs rounded-md bg-card border border-border text-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

        </div>

        <footer className="mt-14 pt-6 border-t border-border text-xs text-muted-foreground">
          Julia E. Susser &middot; Philadelphia, PA
        </footer>
      </div>
    </div>
  );
}
