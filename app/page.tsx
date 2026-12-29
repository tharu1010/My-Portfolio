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
  Mail,
  ArrowUp,
  Cloud,
  Infinity as Pipeline,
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

import DevOpsRibbon from "./DevOpsRibbon";
import UniHub from "./UniHub";
import Work from "./Work";
import "lenis/dist/lenis.css";

import {
  SiReact,
  SiJavascript,
  SiMongodb,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiPhp,
  SiMysql,
  SiSpringboot,
  SiLinux,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";

const tech = [
  ["React", SiReact, "#61dafb"],
  ["JavaScript", SiJavascript, "#f7df1e"],
  ["MongoDB", SiMongodb, "#55ce68"],
  ["HTML5", SiHtml5, "#ff7147"],
  ["CSS3", SiCss3, "#54afff"],
  ["Node.js", SiNodedotjs, "#8acc57"],
  ["PHP", SiPhp, "#abaefa"],
  ["MySQL", SiMysql, "#68c3eb"],
  ["Spring Boot", SiSpringboot, "#82c855"],
] as const;
const learningIcons = [SiLinux, SiDocker, Pipeline, SiKubernetes, Cloud];
const learning = exploring.map(
  (name, i) =>
    [
      name,
      learningIcons[i],
      ["#f6ca43", "#50adff", "#ff94ac", "#709cff", "#76ddfa"][i],
    ] as const,
);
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
                {[
                  "Turning ideas into intelligent solutions through",
                  "code, automation, and innovation.",
                ].map((phrase, group) => (
                  <span key={phrase}>
                    {group === 1 && " "}
                    {phrase.split(" ").map((word, i) => (
                      <span key={word}>
                        {i > 0 && " "}
                        <span
                          className="quoteWord"
                          style={{
                            animationDelay: 500 + (group * 6 + i) * 85 + "ms",
                          }}
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </span>
                ))}
              </p>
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

              <div className="row actions">
                <a className="btn primary" href="#Projects">
                  Portfolio <ArrowUpRight />
                </a>
                <a className="btn" href="#Contact">
                  Hire Me
                </a>
              </div>
            </div>
            <DevOpsRibbon />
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
                key={issuer + title}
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
            {certificates[cert][3] && (
              <a
                className="btn primary"
                href={base + certificates[cert][3]}
                target="_blank"
                rel="noopener noreferrer"
              >
                View presentation certificate (PDF) <ArrowUpRight />
              </a>
            )}
          </dialog>
        </section>
        <Work />

        <section id="Skills">
          <div className="techBoard">
            <small>04 / Skills</small>
            {[tech, learning].map((group, index) => (
              <div key={index} className="techGroup">
                <h2>
                  {index ? "Currently exploring" : "Technologies I work with"}
                </h2>
                <div className="techGrid">
                  {group.map(([name, Icon, color], i) => (
                    <div className="techItem" key={name}>
                      <Icon color={color} aria-hidden="true" />
                      <div>
                        <div className="techName">{name}</div>
                        <div className="track" aria-hidden="true">
                          <motion.div
                            initial={{ scaleX: reduced ? 1 : 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: reduced ? 0 : 0.85,
                              delay: reduced ? 0 : i * 0.055,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <details className="toolkit">
            <summary>Full technical toolkit</summary>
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
          </details>
        </section>
        <Contact />
        <footer>
          <div className="footGrid">
            <div className="signature">
              <a href="#Home">
                <Image width={60} height={42} alt="" src={base + "/mt.svg"} />{" "}
                Mihiri Tharushika
              </a>
              <p>
                Full-stack development and applied machine learning in Matara,
                Sri Lanka.
              </p>
            </div>
            <div role="navigation" aria-label="Footer">
              <strong>Quick links</strong>
              {sections.map((section) => (
                <a key={section} href={"#" + section}>
                  {section}
                </a>
              ))}
            </div>
            <div>
              <strong>Services</strong>
              <a href={base + "/projects/1/"}>Full-stack development</a>
              <a href={base + "/projects/6/"}>AI &amp; machine learning</a>
              <a href={base + "/projects/4/"}>Frontend development</a>
              <a href="#Experience">Social media management</a>
            </div>
            <div>
              <strong>Contact info</strong>
              <a href={"mailto:" + mail}>
                <Mail />
                {mail}
              </a>
              <span>
                <MapPin />
                Matara, Sri Lanka
              </span>
              <a className="reach" href="#Contact">
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="footEnd">
            <span>
              © {new Date().getFullYear()} Mihiri Tharushika. All rights
              reserved.
            </span>
            <span>Designed &amp; developed by Mihiri Tharushika</span>
            <a href="#Home" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
