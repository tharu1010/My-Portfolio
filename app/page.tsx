"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu,
  X,
  Atom,
  BrainCircuit,
  CodeXml,
  Cloud,
  Database,
  Monitor,
  Server,
  Smartphone,
  Wrench,
  Copy,
  MapPin,
  ArrowUp,
  GraduationCap,
  BriefcaseBusiness,
  UserRound,
  Layers,
  Mouse,
  Terminal,
  Send,
  ChevronRight,
} from "lucide-react";
import {
  base,
  github,
  linkedin,
  cv,
  mail,
  education,
  experience,
  skills,
  certificates,
  exploring,
} from "../data/profile";
import Research from "./Research";
import Work from "./Work";
import "lenis/dist/lenis.css";
const sections = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Research",
  "Skills",
  "Contact",
];
const roles = [
  "Software Engineer",
  "AI/ML Researcher",
  "Aspiring DevOps Engineer",
];
function Contact() {
  const [status, set] = useState("");
  return (
    <section id="Contact">
      <small>06 / Contact</small>
      <div className="columns">
        <div>
          <h2>Let’s build something.</h2>
          <p>Have a project in mind or a question about my research?</p>
          <a href={"mailto:" + mail}>{mail}</a>{" "}
          <button
            aria-label="Copy email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(mail);
                set("Email copied");
              } catch {
                set("Select the email address to copy it.");
              }
            }}
          >
            <Copy size={17} />
          </button>
          <div role="status">{status}</div>
          <div className="row">
            <Social />
            <a href={cv} download>
              Download CV ↓
            </a>
          </div>
        </div>
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            location.href =
              "mailto:" +
              mail +
              "?subject=" +
              encodeURIComponent("Portfolio enquiry from " + d.get("name")) +
              "&body=" +
              encodeURIComponent(
                d.get("message") +
                  "\n\n" +
                  d.get("name") +
                  " · " +
                  d.get("email"),
              );
          }}
        >
          <label>
            Your name
            <input name="name" required maxLength={90} />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Message
            <textarea name="message" maxLength={1000} required />
          </label>
          <button className="btn primary">
            Open email draft <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
function Social() {
  return (
    <>
      <a href={github}>
        GitHub <ArrowUpRight />
      </a>
      <a href={linkedin}>
        LinkedIn <ArrowUpRight />
      </a>
    </>
  );
}
export default function Page() {
  const [open, toggle] = useState(false),
    [active, mark] = useState("Home"),
    [role, set] = useState(0),
    [cert, select] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () =>
      mark(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4
          ? "Contact"
          : sections
              .filter(
                (id) =>
                  document.getElementById(id)!.getBoundingClientRect().top <=
                  innerHeight * 0.32,
              )
              .pop() || "Home",
      );
    update();
    addEventListener("scroll", update, { passive: true });
    let destroy = () => {},
      disposed = false;
    const timer = reduced
      ? 0
      : window.setInterval(() => set((r) => (r + 1) % roles.length), 3200);
    if (!reduced)
      import("./effects").then((m) => {
        if (!disposed) destroy = m.setup();
      });
    return () => {
      disposed = true;
      destroy();
      clearInterval(timer);
      removeEventListener("scroll", update);
    };
  }, [reduced]);
  return (
    <MotionConfig reducedMotion="user">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <a href="#Home" className="logo" onClick={() => toggle(false)}>
          <Terminal />
          Mihiri<span>.dev</span>
        </a>
        <nav className={open ? "open" : ""}>
          {sections.map((s) => (
            <a
              key={s}
              aria-current={active === s ? "location" : undefined}
              href={"#" + s}
              onClick={() => toggle(false)}
            >
              {s}
              {active === s && <motion.i layoutId="active" />}
            </a>
          ))}
        </nav>
        <a className="btn" download href={cv}>
          <Download /> Download CV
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
      </header>
      <main>
        <section id="Home">
          <div className="hero">
            <div className="intro">
              <div className="hello">
                <i /> Hello, I’m
              </div>
              <h1>
                Mihiri
                <br />
                <span>Tharushika</span>
              </h1>
              <div className="role">
                <CodeXml />
                <motion.span
                  key={role}
                  initial={role && !reduced ? { opacity: 0, y: 6 } : false}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {roles[role]}
                </motion.span>
              </div>
              <p>
                I build intelligent, scalable, and user-focused digital
                solutions while exploring the intersection of software
                engineering, artificial intelligence, and cloud technologies.
              </p>
              <div className="row actions">
                <a className="btn primary" href="#Projects">
                  View My Work <ArrowUpRight />
                </a>
                <a className="btn" href={cv} download>
                  <Download /> Download CV
                </a>
              </div>
              <div className="row social">
                <Social />
              </div>
            </div>
            <div className="scene">
              <Image
                priority
                width={1050}
                height={1050}
                src={base + "/portrait.webp"}
                alt="Mihiri Tharushika"
              />
              <div className="orbit">
                {[Atom, BrainCircuit, Cloud].map((Icon, i) => (
                  <div key={i}>
                    <Icon />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <a className="scroll" href="#About">
            <Mouse /> Scroll to explore <ArrowDown />
          </a>
        </section>
        <section id="About">
          <small>01 / About me</small>
          <div className="bio">
            <Image
              src={base + "/about.webp"}
              width={690}
              height={915}
              alt="Mihiri in a navy blazer"
            />
            <article>
              <h2>Behind the code</h2>
              <p>
                I’m Mihiri Tharushika, an Information Technology undergraduate
                at SLIIT in Sri Lanka. I enjoy tracing a problem from the first
                screen someone sees to the API and database behind it.
              </p>
              <p>
                My full-stack projects have taken me from building online stores
                with Java and MySQL to working with React, Node.js and Spring
                Boot. At VIHI IT Solutions, I worked on employee time tracking
                and rules for who could access different parts of an HR system.
              </p>
              <p>
                My interest in natural language processing started with a
                question about trust. What does a five-star rating miss when a
                customer praises the work but says the technician arrived late?
                For Weda.lk, I trained a model to distinguish those opinions.
              </p>
              <p>
                I’m now exploring DevOps and cloud engineering to learn how to
                test, ship and maintain the software I build.
              </p>
              <div className="row">
                <MapPin /> Makandura, Sri Lanka
              </div>
            </article>
          </div>
        </section>
        <section id="Experience">
          <small>02 / Journey</small>
          <div className="columns">
            {[experience, education].map((items, i) => (
              <div key={i}>
                <h2>
                  {i ? <GraduationCap /> : <BriefcaseBusiness />}
                  {i ? "Education" : "Work experience"}
                </h2>
                <div className="timeline">
                  {items.map(([date, title, body]) => (
                    <article key={title} className="panel">
                      <small>{date}</small>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </article>
                  ))}
                </div>
                {i === 1 && (
                  <article className="panel">
                    <small>Membership</small>
                    <h3>Leo Club of SLIIT</h3>
                    <p>Member</p>
                  </article>
                )}
              </div>
            ))}
          </div>
          <h2>Certifications & achievements</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {certificates.map(([title, issuer], i) => (
              <button
                className="panel"
                key={title}
                onClick={() => {
                  select(i);
                  dialog.current?.showModal();
                }}
              >
                <small>{issuer}</small>
                <h3>
                  {title}
                  <ChevronRight />
                </h3>
              </button>
            ))}
          </div>
          <dialog
            data-lenis-prevent
            ref={dialog}
            aria-label="Credential details"
          >
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
            <small>{certificates[cert][1]}</small>
            <h3>{certificates[cert][0]}</h3>
            <p>
              {
                [
                  "Prompt engineering course",
                  "Introductory React course",
                  "Presented research on trust-aware service provider ranking, 12–14 November 2026.",
                ][cert]
              }
            </p>
            <a className="btn" href={cv}>
              View CV record ↗
            </a>
          </dialog>
        </section>
        <Work />
        <Research />
        <section id="Skills">
          <small>05 / Skills</small>
          <h2>Technical toolkit</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(([title, list], i) => {
              const Icon = [
                CodeXml,
                Monitor,
                Server,
                Database,
                BrainCircuit,
                Atom,
                Smartphone,
                Wrench,
              ][i];
              return (
                <article className="panel skill" key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{list}</p>
                </article>
              );
            })}
          </div>
          <h2>Currently exploring</h2>
          <div className="row">
            {exploring.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
        </section>
        <Contact />
        <footer>
          © 2027 Mihiri Tharushika
          <a href="#Home">
            Back to top <ArrowUp />
          </a>
        </footer>
      </main>
    </MotionConfig>
  );
}
