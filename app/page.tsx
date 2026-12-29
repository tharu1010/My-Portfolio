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

import UniHub from "./UniHub";
import Work from "./Work";
import "lenis/dist/lenis.css";
const sections = [
  "Home",
  "About",
  "Experience",
  "Projects",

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
      <small>05 / Contact</small>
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
          <Image
            src={base + "/mt.svg"}
            width={72}
            height={50}
            alt="Mihiri Tharushika home"
            priority
          />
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
        <a
          className="btn primary"
          href="#Contact"
          onClick={() => toggle(false)}
        >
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
      </header>
      <main>
        <section id="Home">
          <div className="intro">
            <div className="specialty">
              <RoleTitle />
            </div>
            <h1>
              Mihiri
              <br />
              <span>Tharushika</span>
            </h1>
            <p>
              I build full-stack applications and use machine learning to help
              people make better decisions.
            </p>
            <div className="row actions">
              <a className="btn primary" href="#Projects">
                View projects <ArrowUpRight />
              </a>
              <a className="btn" href={cv} download>
                Download CV <Download />
              </a>
            </div>
            <div className="row social">
              <Social />
            </div>
          </div>
          <div className="scene">
            <div className="orbit" aria-hidden="true" />
            <Image
              priority
              width={920}
              height={1227}
              src={base + "/mihiri-suit.webp"}
              alt="Mihiri Tharushika in a brown suit"
            />
            <CodeXml className="codeMark" aria-hidden="true" />
          </div>
        </section>
        <section id="About">
          <small>01 / About me</small>
          <div className="bio">
            <div className="workPhoto">
              <Image
                src={base + "/mihiri-laptop.webp"}
                width={1672}
                height={941}
                alt="Mihiri working at her laptop"
              />
            </div>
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
              "AI & ML development",
              "Frontend development",
            ].map((title, i) => (
              <a key={title} href={base + "/projects/" + [1, 6, 4][i] + "/"}>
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
                  {items.map(([date, title, body]) =>
                    date.includes("Freelance") ? (
                      <UniHub
                        key={date}
                        date={date}
                        title={title}
                        body={body}
                      />
                    ) : (
                      <article key={date} className="panel">
                        <small>{date}</small>
                        <h3>{title}</h3>
                        <p>{body}</p>
                        {date.includes("Weda.lk") && (
                          <a className="wedaLink" href={base + "/projects/6/"}>
                            <Image
                              src={base + "/project6.webp"}
                              width={90}
                              height={60}
                              alt=""
                            />
                            Explore Weda.lk ↗
                          </a>
                        )}
                      </article>
                    ),
                  )}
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
          <div className="grid md:grid-cols-2 gap-4">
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
            <p>{certificates[cert][2]}</p>
            <a className="btn" href={cv}>
              View CV record ↗
            </a>
          </dialog>
        </section>
        <Work />

        <section id="Skills">
          <small>04 / Skills</small>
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
          <div className="row">
            <Social />
          </div>
          <a href={cv} download>
            <Download /> Download CV
          </a>
          <a href="#Home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </footer>
      </main>
    </MotionConfig>
  );
}
