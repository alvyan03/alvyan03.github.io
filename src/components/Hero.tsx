import {
  ArrowUpRight,
  Code2,
  Server,
  Download,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import profilePhoto from "../assets/profile.png";
import "../hero-motion.css";

type Seg = { t: string; c?: string };
type Line = { indent?: boolean; segs: Seg[] };

const CODE: Line[] = [
  {
    segs: [{ t: "const ", c: "purple" }, { t: "IT", c: "blue" }, { t: " = {" }],
  },
  {
    indent: true,
    segs: [{ t: "name: " }, { t: '"Alfian"', c: "green" }, { t: "," }],
  },
  {
    indent: true,
    segs: [
      { t: "role: " },
      { t: '"IT & Software Development"', c: "green" },
      { t: "," },
    ],
  },
  {
    indent: true,
    segs: [{ t: "stack: " }, { t: '"Web & Infrastructure"', c: "green" }],
  },
  { segs: [{ t: "}" }] },
];

const TOTAL_CHARS = CODE.reduce(
  (sum, line) => sum + line.segs.reduce((s, seg) => s + seg.t.length, 0),
  0,
);

function useTyping(total: number, startDelay = 1500, speed = 30) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(total);
      return;
    }

    let i = 0;
    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= total) window.clearInterval(interval);
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [total, startDelay, speed]);

  return count;
}

function TypedCode() {
  const typed = useTyping(TOTAL_CHARS);
  let remaining = typed;
  let caretPlaced = false;

  return (
    <>
      {CODE.map((line, li) => {
        const lineLen = line.segs.reduce((s, seg) => s + seg.t.length, 0);
        const showCaret = !caretPlaced && remaining < lineLen;
        const isLastDone = li === CODE.length - 1 && remaining >= lineLen;
        if (showCaret) caretPlaced = true;

        const parts = line.segs.map((seg, si) => {
          const shown = Math.max(0, Math.min(seg.t.length, remaining));
          remaining -= shown;
          return (
            <span key={si} className={seg.c}>
              {seg.t.slice(0, shown)}
              {shown < seg.t.length && (
                <span className="hm-ghost">{seg.t.slice(shown)}</span>
              )}
            </span>
          );
        });

        return (
          <p key={li} className={line.indent ? "indent" : undefined}>
            {parts}
            {(showCaret || isLastDone) && <span className="hm-caret" />}
          </p>
        );
      })}
    </>
  );
}

function Hero() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  function handleMagnet(event: MouseEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest<HTMLElement>(
      ".button",
    );
    event.currentTarget
      .querySelectorAll<HTMLElement>(".button")
      .forEach((btn) => {
        if (btn !== target) {
          btn.style.setProperty("--mx", "0px");
          btn.style.setProperty("--my", "0px");
        }
      });
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.3;
    target.style.setProperty("--mx", `${dx}px`);
    target.style.setProperty("--my", `${dy}px`);
  }

  function resetMagnet(event: MouseEvent<HTMLDivElement>) {
    event.currentTarget
      .querySelectorAll<HTMLElement>(".button")
      .forEach((btn) => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
  }

  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="availability hero-reveal">
          <span></span>
          Available for opportunities
        </div>

        <p className="eyebrow hero-reveal">HELLO, I'M</p>

        {/* hero-reveal dilepas dari h1, animasinya sekarang dipegang hero-motion.css */}
        <h1 className="hero-title" aria-label="Alfian Ramdhan.">
          <span aria-hidden="true">
            {"Alfian".split("").map((char, i) => (
              <span
                key={i}
                className="hm-letter"
                style={{ "--i": i } as React.CSSProperties}
              >
                {char}
              </span>
            ))}
          </span>{" "}
          <span className="hm-last" aria-hidden="true">
            Ramdhan.
            <svg
              className="hm-underline"
              viewBox="0 0 200 12"
              preserveAspectRatio="none"
            >
              <path
                d="M2 8 Q 50 1 100 7 T 198 5"
                pathLength={1}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>
        </h1>

        <div className="hero-role hero-reveal">
          <span className="role-line"></span>
          IT & Software Development
        </div>

        <p className="hero-description hero-reveal">
          Informatics Management graduate with an interest in software
          development, IT infrastructure, and networking. Experienced in
          developing web applications and working with modern technologies, with
          a strong interest in building practical and reliable IT solutions.
        </p>

        <div
          className="hero-buttons hero-reveal"
          onMouseMove={handleMagnet}
          onMouseLeave={resetMagnet}
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <a href="#projects" className="button primary">
            View My Work
            <ArrowUpRight size={18} />
          </a>

          {/* Tombol Dropdown Download CV */}
          <div className="cv-dropdown-container">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="button secondary"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <Download size={18} />
              Download CV
              <ChevronDown
                size={16}
                style={{
                  transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                }}
              />
            </button>

            {isDropdownOpen && (
              <div className="cv-dropdown-menu">
                <a
                  href="/CV_Alfian Ramdhan - DD.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsDropdownOpen(false)}
                  className="cv-dropdown-item"
                >
                  💻 CV 
                </a>
              </div>
            )}
          </div>

          <a href="#contact" className="button secondary">
            Contact Me
          </a>
        </div>

        <div className="hero-meta hero-reveal">
          <div>
            <strong>Software</strong>
            <span>Development</span>
          </div>

          <div>
            <strong>IT</strong>
            <span>Infrastructure</span>
          </div>

          <div>
            <strong>2026</strong>
            <span>Graduate</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow"></div>

        <div className="photo-frame">
          <div className="photo-border"></div>

          <img src={profilePhoto} alt="Alfian Ramdhan" />
        </div>

        <div className="visual-card">
          <div className="code-header">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="code-content">
            <TypedCode />
          </div>
        </div>

        <div className="tech-badge react-badge">
          <Code2 size={17} />
          <span>Software Development</span>
        </div>

        <div className="tech-badge web-badge">
          <Server size={17} />
          <span>IT Infrastructure</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
