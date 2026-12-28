"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Download,
  Menu,
  X,
  Atom,
  BrainCircuit,
  CodeXml,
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
  "Full Stack Developer",
  "DevOps Engineer",
  "Software Engineer",
  "AI/ML Researcher",
];
function RoleTitle() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(
      () => setIndex((n) => (n + 1) % roles.length),
      3200,
    );
    return () => window.clearInterval(timer);
  }, [reduced]);
  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true" className="roleTitle" key={index}>
        {roles[index]}
      </span>
    </>
  );
}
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

    if (!reduced)
      import("./effects").then((m) => {
        if (!disposed) destroy = m.setup();
      });
    return () => {
      disposed = true;
      destroy();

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
          <span>M</span> Mihiri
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
          <div className="intro">
            <span className="hello">
              Hello!
              <svg aria-hidden="true" viewBox="0 0 40 40">
                <path d="M5 20 Q7 13 7 4 M13 23 L27 7 M19 31 L36 25" />
              </svg>
            </span>
            <h1>
              I’m <span>Mihiri Tharushika,</span>
              <br />
              <RoleTitle />
            </h1>
          </div>
          <div className="hero">
            <aside className="note">
              <b aria-hidden="true">“</b>
              <p>
                I build full-stack applications and research how AI can help
                people make better decisions.
              </p>
              <div className="row social">
                <Social />
              </div>
            </aside>
            <div className="scene">
              <div className="orbit" />
              <Image
                priority
                width={920}
                height={1227}
                src={base + "/mihiri-suit.webp"}
                alt="Mihiri Tharushika in a brown suit"
              />
              <svg className="spark" viewBox="0 0 82 88" aria-hidden="true">
                <path d="M33 4Q31 34 6 39Q31 42 33 72Q38 43 60 40Q37 36 33 4ZM62 5Q61 18 52 21Q61 23 62 36Q65 23 74 21Q64 18 62 5Z" />
              </svg>
              <svg className="swirl" viewBox="0 0 120 90" aria-hidden="true">
                <path d="M6 5C0 51 51 62 55 33C58 13 11 27 37 60Q58 83 105 66M91 58L108 65L96 81" />
              </svg>
              <div className="row actions">
                <a className="btn primary" href="#Projects">
                  Portfolio <ArrowUpRight />
                </a>
                <a className="btn" href="#Contact">
                  Hire Me
                </a>
              </div>
            </div>
            <aside className="location">
              <MapPin />
              <strong>Matara, Sri Lanka</strong>

              <a href={cv} download>
                Download CV <Download />
              </a>
            </aside>
          </div>
        </section>
        <div className="focus">
          <div className="focusTop">
            <h2>
              What I <span>do</span>
            </h2>
            <p>From the interface to the models behind it.</p>
          </div>
          <div className="focusCards">
            {[
              "Full-stack development",
              "AI & ML research",
              "Frontend development",
            ].map((title, i) => (
              <a
                key={title}
                href={
                  i === 1
                    ? "#Research"
                    : base + "/projects/" + [1, 6, 4][i] + "/"
                }
              >
                <h3>
                  {title}
                  <ArrowUpRight />
                </h3>
                <div>
                  <Image
                    src={base + "/project" + [1, 6, 4][i] + ".webp"}
                    alt=""
                    width={623}
                    height={414}
                  />
                  <small>
                    {i === 1 ? "Weda.lk research site" : "Concept preview"}
                  </small>
                </div>
              </a>
            ))}
          </div>
        </div>
        <section id="About">
          <small>01 / About me</small>
          <div className="bio">
            <Image
              src={base + "/mihiri-suit.webp"}
              width={920}
              height={1227}
              alt="Mihiri Tharushika"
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
                Boot. During my software engineering internship at VIHI IT
                Solutions, I worked on a restaurant POS system. I also designed
                a portfolio template so people could introduce themselves and
                showcase their projects without starting from a blank page.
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
                <MapPin /> Matara, Sri Lanka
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
          <div className="footerTop">
            <div>
              <strong>Mihiri Tharushika</strong>
              <p>
                <MapPin />
                Matara, Sri Lanka
              </p>
            </div>
            <div className="footerLinks">
              <a href="#About">About</a>
              <a href="#Projects">Projects</a>
              <a href="#Research">Research</a>
              <a href="#Contact">Contact</a>
            </div>
            <a className="btn" href={cv} download>
              <Download /> Download CV
            </a>
          </div>
          <div className="footerBottom">
            <span>© {new Date().getFullYear()} Mihiri Tharushika</span>
            <div className="row">
              <Social />
            </div>
            <a href="#Home">
              Back to top <ArrowUp />
            </a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
