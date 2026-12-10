import { Fragment } from "react";
import { IconType } from "react-icons";
import { FaCss3Alt, FaJava } from "react-icons/fa6";
import {
  SiC,
  SiCplusplus,
  SiExpress,
  SiFlask,
  SiGithub,
  SiGooglecolab,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  TbApi,
  TbBrain,
  TbBrandVscode,
  TbCode,
  TbShieldLock,
} from "react-icons/tb";
import "./styles/Expertise.css";

interface ExpertiseItem {
  name: string;
  icon: IconType;
  color: string;
}

interface ExpertiseGroup {
  index: string;
  label: string;
  theme: "emerald" | "sky" | "cyan" | "violet" | "amber";
  fullWidth?: boolean;
  items: ExpertiseItem[];
}

const expertiseGroups: ExpertiseGroup[] = [
  {
    index: "01",
    label: "LANGUAGES",
    theme: "emerald",
    fullWidth: true,
    items: [
      { name: "C", icon: SiC, color: "#60a5fa" },
      { name: "C++", icon: SiCplusplus, color: "#3b82f6" },
      { name: "Java", icon: FaJava, color: "#f87171" },
      { name: "JavaScript", icon: SiJavascript, color: "#facc15" },
      { name: "TypeScript", icon: SiTypescript, color: "#38bdf8" },
      { name: "Python", icon: SiPython, color: "#fbbf24" },
      { name: "HTML5", icon: SiHtml5, color: "#fb923c" },
      { name: "CSS3", icon: FaCss3Alt, color: "#60a5fa" },
    ],
  },
  {
    index: "02",
    label: "FRONTEND",
    theme: "sky",
    items: [
      { name: "React", icon: SiReact, color: "#38bdf8" },
      { name: "Next.js", icon: SiNextdotjs, color: "#f4f4f5" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#22d3ee" },
      { name: "GSAP", icon: SiGreensock, color: "#4ade80" },
      { name: "DOM / UI", icon: TbCode, color: "#7dd3fc" },
    ],
  },
  {
    index: "03",
    label: "BACKEND",
    theme: "cyan",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#4ade80" },
      { name: "Express.js", icon: SiExpress, color: "#e4e4e7" },
      { name: "Flask", icon: SiFlask, color: "#d4d4d8" },
      { name: "REST APIs", icon: TbApi, color: "#22d3ee" },
      { name: "JWT / OAuth", icon: TbShieldLock, color: "#67e8f9" },
    ],
  },
  {
    index: "04",
    label: "DATABASES & AI / ML",
    theme: "violet",
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#4ade80" },
      { name: "MySQL", icon: SiMysql, color: "#38bdf8" },
      { name: "Scikit-Learn", icon: SiScikitlearn, color: "#fb923c" },
      { name: "NLTK / NLP", icon: TbBrain, color: "#c084fc" },
    ],
  },
  {
    index: "05",
    label: "TOOLS & CLOUD",
    theme: "amber",
    items: [
      { name: "GitHub", icon: SiGithub, color: "#f4f4f5" },
      { name: "VS Code", icon: TbBrandVscode, color: "#38bdf8" },
      { name: "Google Colab", icon: SiGooglecolab, color: "#fbbf24" },
      { name: "Postman", icon: SiPostman, color: "#fb923c" },
      { name: "Vercel", icon: SiVercel, color: "#f4f4f5" },
    ],
  },
];

const Expertise = () => {
  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-backdrop" aria-hidden="true">
        <div className="expertise-spotlight" />
        <div className="expertise-grid-bg" />
        <div className="expertise-streak expertise-streak-1" />
        <div className="expertise-streak expertise-streak-2" />
      </div>

      <div className="expertise-container section-container">
        <header className="expertise-header">
          <div className="section-pill-wrap">
            <span className="section-pill section-pill-sky">TECH STACK</span>
            <span className="section-pill-spark" aria-hidden="true" />
          </div>
          <h2 className="expertise-title">Area of Expertise</h2>
          <p className="expertise-subtitle">
            Core languages, frameworks, and engineering tools used to build
            production-grade products.
          </p>
        </header>

        <div className="expertise-board">
          <div className="expertise-file-label">STACK.INDEX.TS</div>

          <div className="expertise-grid">
            {expertiseGroups.map((group) => (
              <article
                key={group.index}
                className={`expertise-group ${
                  group.fullWidth ? "expertise-group-full" : ""
                }`}
              >
                <div className="expertise-group-head">
                  <span className="expertise-group-title">
                    [{group.index}] {group.label}
                  </span>
                  <span className="expertise-group-count">
                    {group.items.length} items
                  </span>
                </div>

                <div
                  className={`expertise-chipline expertise-theme-${group.theme}`}
                >
                  {group.items.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Fragment key={item.name}>
                        <span className="expertise-chip">
                          <Icon
                            className="expertise-chip-icon"
                            style={{ color: item.color }}
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
                        </span>
                        {idx < group.items.length - 1 && (
                          <span className="expertise-dot" aria-hidden="true">
                            •
                          </span>
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
