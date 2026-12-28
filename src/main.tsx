import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Layers,
  Atom,
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu,
  X,
  ArrowUp,
  MapPin,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import Gallery from "./Gallery";
gsap.registerPlugin(ScrollTrigger);
const sections = [
  "Home",
  "About",
  "Career",
  "Education",
  "Projects",
  "Research",
  "Contact",
];
const icons = [UserRound, BriefcaseBusiness, GraduationCap, Layers, Atom];
const colors = ["#ff385d", "#ae7aff", "#509fff", "#ffad4d", "#43e5ce"];
const roles = [
  "Full-Stack Developer",
  "AI / ML Researcher",
  "IT Undergraduate",
];
const cv = "./Mihiri-Tharushika-CV.pdf";
const weda = "https://weda-research-portfolio.vercel.app/";
const mail = "mihiritharushika030@gmail.com";
function Network() {
  const nodes = [5, 7, 4, 2].flatMap((size, col) =>
    Array.from({ length: size }, (_, i) => ({
      x: 28 + col * 122,
      y: 55 + (i - (size - 1) / 2) * 15,
      col,
    })),
  );
  return (
    <svg className="network" viewBox="0 0 422 110" aria-hidden="true">
      {nodes.map((a, i) => (
        <g key={i}>
          {nodes
            .filter((b) => b.col === a.col + 1)
            .map((b) => (
              <path key={b.y} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} />
            ))}
          <circle
            cx={a.x}
            cy={a.y}
            r="3"
            style={{ animationDelay: a.col * 0.42 + "s" }}
          />
        </g>
      ))}
    </svg>
  );
}
function App() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState("Home"),
    [open, toggle] = useState(false),
    [role, rotate] = useState(0);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const timer = reduced
      ? 0
      : window.setInterval(() => rotate((n) => (n + 1) % roles.length), 3400);
    const lenis =
      !reduced && matchMedia("(pointer:fine)").matches
        ? new Lenis({
            autoRaf: true,
            anchors: { duration: 0.85 },
            allowNestedScroll: true,
          })
        : null;
    lenis?.on("scroll", ScrollTrigger.update);
    const ctx = gsap.context(() => {
      sections.forEach((id) =>
        ScrollTrigger.create({
          trigger: "#" + id,
          start: "top 35%",
          end: "bottom 35%",
          onToggle: (t) => {
            if (t.isActive) setActive(id);
          },
        }),
      );
      ScrollTrigger.create({
        start: "max-=5",
        onEnter: () => setActive("Contact"),
        onLeaveBack: () => setActive("Research"),
      });
      if (reduced) return;
      gsap.from(".intro>*", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
      });
      gsap.from(".portrait", {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.95,
        ease: "power3.out",
      });
      gsap.from(".tile", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        delay: 0.3,
        duration: 0.6,
      });
      gsap.to(".portrait", {
        yPercent: 13,
        scrollTrigger: {
          trigger: "#Home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>("h2,.entry,.reveal").forEach((el) =>
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        }),
      );
      gsap.from(".track", {
        scaleY: 0,
        transformOrigin: "top",
        scrollTrigger: {
          trigger: "#Career",
          start: "top 80%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    });
    return () => {
      ctx.revert();
      lenis?.destroy();
      clearInterval(timer);
    };
  }, [reduced]);
  function move(e: React.PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const el = e.currentTarget,
      b = el.getBoundingClientRect(),
      x = (e.clientX - b.left) / b.width - 0.5,
      y = (e.clientY - b.top) / b.height - 0.5;
    if (el === hero.current)
      gsap.to(".orbit", { x: x * 28, y: y * 24, overwrite: true });
    else
      gsap.to(el, {
        ...(el.classList.contains("tile")
          ? { rotationY: x * 22, rotationX: -y * 24, transformPerspective: 650 }
          : { x: x * 13, y: y * 11 }),
        overwrite: "auto",
        duration: 0.35,
      });
  }
  const interactive = {
    onPointerMove: move,
    onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
      if (!reduced)
        gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0, x: 0, y: 0 });
    },
  };
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap flex items-center justify-between">
          <a
            href="#Home"
            aria-label="Mihiri Tharushika home"
            onClick={() => toggle(false)}
          >
            <svg
              width="57"
              height="36"
              viewBox="0 0 60 34"
              fill="none"
              strokeWidth="5"
            >
              <path stroke="white" d="M3 31L9 5L17 23L32 5L26 31" />
              <path stroke="#ff2848" d="M36 6H59M47 6L41 31" />
            </svg>
          </a>
          <nav className={open ? "show" : ""}>
            {sections.slice(0, -1).map((s) => (
              <a
                key={s}
                href={"#" + s}
                onClick={() => toggle(false)}
                aria-current={active === s ? "location" : undefined}
              >
                {s}
                {active === s && <motion.i layoutId="indicator" />}
              </a>
            ))}
          </nav>
          <a className="btn talk" href="#Contact" onClick={() => toggle(false)}>
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => {
              toggle(!open);
              if (!open)
                requestAnimationFrame(() =>
                  document.querySelector<HTMLElement>("nav a")?.focus(),
                );
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="Home" ref={hero} onPointerMove={move}>
          <div className="wrap stage">
            <div className="scene">
              <div className="portrait">
                <img
                  src="./mihiri.webp"
                  alt="Mihiri Tharushika"
                  fetchPriority="high"
                />
              </div>
              <div className="orbit">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="intro">
              <small>
                <b /> Makandura, Sri Lanka
              </small>
              <h1>
                Mihiri
                <br />
                <span>Tharushika</span>
              </h1>
              <div className="role">
                <em>&lt;/&gt;</em>{" "}
                <motion.span
                  key={role}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {roles[role]}
                </motion.span>
              </div>
              <div className="flex gap-3 actions">
                <a {...interactive} className="btn red" href="#Projects">
                  View Projects <ArrowDown />
                </a>
                <a {...interactive} className="btn" href={cv} download>
                  Download CV <Download />
                </a>
              </div>
            </div>
            <div className="tiles">
              {icons.map((Icon, i) => (
                <a
                  {...interactive}
                  key={i}
                  className="tile"
                  style={{ "--c": colors[i] } as React.CSSProperties}
                  href={"#" + sections[i + 1]}
                >
                  <span>
                    <Icon strokeWidth={1.6} />
                  </span>
                  <ArrowUpRight size={17} />
                  {i === 0 ? "About Me" : sections[i + 1]}
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="About" className="wrap split">
          <div>
            <small>01 / About me</small>
            <h2>
              Behind the code<span>.</span>
            </h2>
            <p>
              I’m Mihiri, an IT undergraduate at SLIIT. I build web applications
              and study how people make decisions online. In my Weda.lk
              research, I explore what a star rating misses when a customer
              praises the work but mentions a late arrival.
            </p>
            <p className="flex gap-2">
              <MapPin /> Makandura, Sri Lanka
            </p>
          </div>
          <div className="reveal">
            {[
              ["Frontend", "React · JavaScript · HTML · CSS · Tailwind"],
              ["Backend", "Node.js · Express · Spring Boot · Java · PHP"],
              [
                "Data & mobile",
                "MongoDB · MySQL · React Native · Expo · Android",
              ],
              [
                "Languages & tools",
                "C · C++ · Figma · Draw.io · IntelliJ IDEA · Eclipse · Android Studio · Visual Studio",
              ],
            ].map(([title, stack]) => (
              <details
                onToggle={() => ScrollTrigger.refresh()}
                key={title}
                open={title === "Frontend"}
              >
                <summary>{title}</summary>
                <p>{stack}</p>
              </details>
            ))}
          </div>
        </section>
        {["Career", "Education"].map((id, i) => (
          <section className="wrap split" id={id} key={id}>
            <div>
              <small>
                0{i + 2} / {id}
              </small>
              <h2>
                {i ? "Education" : "Career"}
                <span>.</span>
              </h2>
            </div>
            <div className="timeline">
              <div className="track" />
              {(i
                ? [
                    [
                      "Feb 2023 — Present",
                      "BSc (Hons) in Information Technology",
                      "Sri Lanka Institute of Information Technology (SLIIT) · Specializing in Information Technology. Member of the Leo Club of SLIIT.",
                    ],
                    [
                      "Commerce stream",
                      "G.C.E. Advanced Level",
                      "Godapitiya National School, Matara, Sri Lanka",
                    ],
                    [
                      "Certifications",
                      "Prompt Engineer · React for Beginners",
                      "DataCamp (Prompt Engineer)",
                    ],
                  ]
                : [
                    [
                      "2026 · Weda.lk",
                      "Undergraduate Researcher",
                      "Developed the review intelligence component of a four-part AI/ML platform for matching customers with maintenance providers in Sri Lanka.",
                    ],
                    [
                      "From 2023 · Freelance",
                      "Social Media Handler",
                      "Created content and tracked engagement across Instagram, LinkedIn and Facebook for personal and client brands.",
                    ],
                  ]
              ).map(([date, title, desc]) => (
                <article key={title} className="entry">
                  <small>{date}</small>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
        <Gallery />
        <section id="Research" className="wrap">
          <small>05 / AI & ML research</small>
          <h2>
            Weda.lk<span>.</span>
          </h2>
          <div className="split">
            <div>
              <h3>Trust-aware review intelligence</h3>
              <p>
                My component uses a bidirectional LSTM with attention to
                classify sentiment about quality, punctuality, communication and
                professionalism. An Isolation Forest flags unusual review
                patterns. These signals help rank providers and explain the
                final shortlist.
              </p>
              <a
                className="btn"
                href={
                  weda + "assets/documents/Component%204/IT22914200_DRAFT.pdf"
                }
              >
                Individual draft <ArrowUpRight />
              </a>
            </div>
            <div className="diagram reveal">
              <Network />
              <small>Provider targets</small>
              {[
                "C1  ·  Hybrid recommendation",
                "C2  ·  Context & timing",
                "C4  ·  My review model",
              ].map((s, i) => (
                <div key={s}>
                  {s}
                  <strong>{[20, 10, 5][i]}</strong>
                </div>
              ))}
              <p>C3 independently assesses skills and credibility.</p>
            </div>
          </div>
          <div className="metrics reveal">
            <div>
              <strong>88.94%</strong>Mean test accuracy across four sentiment
              aspects
            </div>
            <div>
              <strong>96%</strong>Review credibility test accuracy
            </div>
          </div>
          <h3>Publications & presentations</h3>
          <p>
            Trust-Aware Review Intelligence for Reliable Service Provider
            Ranking Using Multi-Task Aspect-Based Sentiment Analysis
          </p>
          <div className="split papers">
            <article>
              <small>ICCMM 2026</small>
              <p>
                Presented at the University of Colombo, 12–14 November 2026.
                Included in the conference abstract proceedings.
              </p>
            </article>
            <article>
              <small>IEEE ICAC 2026</small>
              <p>
                Accepted for presentation and consideration for proceedings
                publication. Camera-ready submission and registration
                incomplete. Unpublished.
              </p>
            </article>
          </div>
          <div className="flex gap-3 flex-wrap">
            {["Research portfolio", "Documents", "Presentations"].map(
              (s, i) => (
                <a
                  key={s}
                  className="btn"
                  href={weda + ["", "documents.html", "presentations.html"][i]}
                >
                  {s}
                  <ArrowUpRight />
                </a>
              ),
            )}
          </div>
        </section>
      </main>
      <footer id="Contact" className="wrap">
        <small>06 / Contact</small>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <a href={"mailto:" + mail}>{mail} ↗</a>
        <div className="flex gap-6 mt-8">
          <a href="https://github.com/tharu1010">GitHub ↗</a>
          <a href="https://linkedin.com/in/mihiri-tharushika-8b266a322">
            LinkedIn ↗
          </a>
          <a href="#Home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </footer>
      {active !== "Home" && (
        <a className="btn dock" href={cv} download>
          <Download /> CV
        </a>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
);
