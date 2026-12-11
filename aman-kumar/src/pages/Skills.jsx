import React, { useEffect, useRef, useState } from "react";
import {
  FiLayout,
  FiServer,
  FiCode,
  FiDatabase,
  FiTool,
  FiLayers,
  FiSmartphone,
  FiBox,
  FiKey,
  FiCpu,
  FiShare2,
  FiCheckCircle,
} from "react-icons/fi";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiCplusplus,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { FaJava, FaCss3Alt } from "react-icons/fa";
import "./Skills.css";

/* ---------- SARA INFORMATION---------- */

const slides = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Interfaces that feel fast and stay maintainable.",
    icon: FiLayout,
    color: "#61dafb",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61dafb" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
      { name: "Responsive Web Development", icon: FiSmartphone },
      { name: "Reusable Components", icon: FiBox },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "APIs, services and data flow built to scale.",
    icon: FiServer,
    color: "#00d9b8",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "Express.js", icon: SiExpress },
      { name: "REST API Development", icon: FiCode },
      { name: "Authentication", icon: FiKey },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "The core languages behind my day-to-day work.",
    icon: FiCode,
    color: "#f7df1e",
    skills: [
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Python", icon: SiPython, color: "#3776ab" },
      { name: "Java", icon: FaJava, color: "#ed8b00" },
      { name: "C++", icon: SiCplusplus, color: "#00599c" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Schemas, queries and reliable persistence layers.",
    icon: FiDatabase,
    color: "#47a248",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "Database Design", icon: FiDatabase },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "The workflow I use to ship and collaborate.",
    icon: FiTool,
    color: "#ff6c37",
    skills: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Concepts",
    subtitle: "Connecting systems, access and real workflows.",
    icon: FiLayers,
    color: "#7c6cff",
    skills: [
      { name: "Full-Stack Development", icon: FiLayers },
      { name: "REST API Design", icon: FiShare2 },
      { name: "Authentication & Authorization", icon: FiKey },
      { name: "AI-powered Application Development", icon: FiCpu },
      { name: "Clean Code", icon: FiCheckCircle },
    ],
  },
];

const LOCK_MS = 800; // minimum time between two slide changes

/* ---------- CODE BACKGROUND ---------- */

const CODE_LINES = [
  "import express from \"express\";",
  "import mongoose from \"mongoose\";",
  "",
  "const app = express();",
  "app.use(express.json());",
  "",
  "const userSchema = new mongoose.Schema({",
  "  name: String,",
  "  email: { type: String, unique: true },",
  "  role: { type: String, default: \"user\" },",
  "});",
  "",
  "app.get(\"/api/users\", async (req, res) => {",
  "  try {",
  "    const users = await User.find();",
  "    return res.json(users);",
  "  } catch (error) {",
  "    res.status(500).json({ error });",
  "  }",
  "});",
  "",
  "function authenticate(req, res, next) {",
  "  const token = req.headers.authorization;",
  "  if (!token) return res.sendStatus(401);",
  "  next();",
  "}",
  "",
  "export default function App() {",
  "  const [items, setItems] = useState([]);",
  "  useEffect(() => {",
  "    fetch(\"/api/items\").then(setItems);",
  "  }, []);",
  "  return <List data={items} />;",
  "}",
  "",
];

const CODE_TOKENS =
  /(\b(?:const|let|return|function|async|await|import|from|export|default|if|else|try|catch|new)\b|"[^"]*")/g;
const CODE_KEYWORD =
  /^(const|let|return|function|async|await|import|from|export|default|if|else|try|catch|new)$/;

function highlight(line) {
  return line.split(CODE_TOKENS).map((part, i) => {
    if (CODE_KEYWORD.test(part)) {
      return (
        <span className="code-kw" key={i}>
          {part}
        </span>
      );
    }
    if (part.startsWith('"')) {
      return (
        <span className="code-str" key={i}>
          {part}
        </span>
      );
    }
    return part;
  });
}

/* ---------- COMPONENT ---------- */

function Skills() {
  const sectionRef = useRef(null);
  const activeRef = useRef(0);
  const lastChange = useRef(0);
  const touchStart = useRef(null);

  const [active, setActive] = useState(0); // 0 = Frontend (first slide)

  // keep a ref copy so the event listeners always see the latest value
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    // true only while this section fills the screen
    const inView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return rect.top <= vh * 0.25 && rect.bottom >= vh * 0.75;
    };

    // returns true if a slide change was handled (or blocked by the lock)
    const step = (dir) => {
      const next = activeRef.current + dir;
      if (next < 0 || next >= slides.length) return false; // edge: let page scroll
      const now = Date.now();
      if (now - lastChange.current >= LOCK_MS) {
        lastChange.current = now;
        setActive(next);
      }
      return true;
    };

    const onWheel = (e) => {
      if (!inView()) return;
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 4) return;

      // scroll down / right => next slide, scroll up / left => previous slide
      if (step(delta > 0 ? 1 : -1)) e.preventDefault();
    };

    const onKey = (e) => {
      if (!inView()) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    const onTouchStart = (e) => {
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchEnd = (e) => {
      if (!touchStart.current) return;
      const dx = e.changedTouches[0].clientX - touchStart.current.x;
      const dy = e.changedTouches[0].clientY - touchStart.current.y;
      touchStart.current = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        step(dx < 0 ? 1 : -1);
      }
    };

    // passive:false is required to be able to call preventDefault()
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="skills-page" ref={sectionRef}>
      {/* CODING BACKGROUND */}
      <div className="skills-code-bg" aria-hidden="true">
        <div className="code-lines">
          {[0, 1, 2].map((copy) =>
            CODE_LINES.map((line, i) => (
              <div key={`${copy}-${i}`}>
                {line === "" ? "\u00a0" : highlight(line)}
              </div>
            ))
          )}
        </div>
      </div>

      {/* HEADER */}
      <header className="skills-header">
        <h2 className="skills-title">Skills</h2>
        <span className="skills-line" aria-hidden="true" />
        <p className="skills-subtitle">
          Languages, frameworks and tools I work with
        </p>
      </header>

      {/* HORIZONTAL SLIDER */}
      <div className="skills-viewport">
        <div
          className="skills-track"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((slide, index) => {
            const SlideIcon = slide.icon;
            return (
              <div
                className={`skills-slide ${index === active ? "is-active" : ""}`}
                key={slide.id}
                aria-hidden={index !== active}
              >
                <div className="skill-icon-box" style={{ color: slide.color }}>
                  <SlideIcon />
                </div>

                <h3 className="skill-category-title">{slide.title}</h3>
                <p className="skill-category-text">{slide.subtitle}</p>

                <ul className="skill-chips">
                  {slide.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <li className="skill-chip" key={skill.name}>
                        <Icon
                          className="skill-chip-icon"
                          style={skill.color ? { color: skill.color } : undefined}
                        />
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* PROGRESS BARS */}
      <div className="skills-progress" role="tablist" aria-label="Skill categories">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={item.title}
            className={`progress-bar ${index === active ? "active" : ""}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default Skills;