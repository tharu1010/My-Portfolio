import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Pizza,
  Camera,
  Shirt,
  Car,
  CloudSun,
  Brain,
} from "lucide-react";
import { motion } from "motion/react";
const projects = [
  [
    "OrderRush",
    "IT22371836/Food-Delivery-Management-System",
    "React · Node.js · Express · MongoDB · Power BI · Machine learning",
    "A delivery management system that connects incoming orders with restaurant operations.",
    "Order tracking|Admin dashboards|Power BI analytics",
    "#ff703a",
  ],
  [
    "PixelVibe",
    "Photography",
    "React · MongoDB · Spring Boot · REST API",
    "A community where photographers share work, exchange feedback and organize their learning.",
    "Photography posts|Custom profiles|Task management|Learning plans",
    "#bd83ff",
  ],
  [
    "Luxuriya",
    "Online-E-Shopping-Store",
    "Java · MySQL · Apache Tomcat",
    "An online clothing store covering the journey from catalog browsing to checkout.",
    "Customer accounts|Shopping cart|Order processing",
    "#eac49a",
  ],
  [
    "QuickDrive",
    "QuickDrive",
    "HTML5 · CSS3 · JavaScript · PHP",
    "A taxi reservation site for checking vehicle availability and managing bookings.",
    "Ride booking|Availability checks|Reservation management",
    "#f9c549",
  ],
  [
    "Weather App",
    "weather-app",
    "React · Weather API",
    "A compact weather lookup interface for checking local conditions by city.",
    "Location search|Current weather|Humidity and wind readings",
    "#5fbaff",
  ],
  [
    "Quiz App",
    "Quiz-App",
    "React",
    "An interactive quiz that calculates marks automatically after a participant answers questions.",
    "Login|Quiz questions|Automatic scoring",
    "#62dfc2",
  ],
];
function Preview({ index }: { index: number }) {
  const [title, , , , , color] = projects[index],
    Icon = [Pizza, Camera, Shirt, Car, CloudSun, Brain][index];
  return (
    <div
      aria-hidden
      className="art"
      style={{ "--c": color } as React.CSSProperties}
    >
      <div className="browser">
        <div>● ● ●　　{title}</div>
        <img alt="" loading="lazy" src={"./project" + index + ".webp"} />
      </div>
      <div className="phone">
        <Icon />
        {title}
      </div>
    </div>
  );
}
export default function Gallery() {
  const [zoom, enlarge] = useState(false),
    [show, display] = useState(false);
  const rail = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0),
    [position, select] = useState(0);
  const [title, path, stack, desc, features] = projects[index];
  function slide(d: number) {
    const count =
      projects.length - (matchMedia("(min-width:741px)").matches ? 1 : 0);
    const n = (position + d + count) % count;
    const el = rail.current!;
    el.scrollTo({
      left:
        el.children[n].getBoundingClientRect().left -
        el.getBoundingClientRect().left +
        el.scrollLeft,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section id="Projects" className="wrap">
      <small>04 / Projects</small>
      <div className="flex items-center justify-between">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              className="round"
              key={d}
              aria-label={d < 0 ? "Previous project" : "Next project"}
              onClick={() => slide(d)}
            >
              {d < 0 ? <ArrowLeft /> : <ArrowRight />}
            </button>
          ))}
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        onScroll={(e) => {
          const el = e.currentTarget;
          select(
            Math.round(
              el.scrollLeft / (el.children[1] as HTMLElement).offsetLeft,
            ),
          );
        }}
      >
        {projects.map(([name, , tech], i) => (
          <button
            key={name}
            className="project"
            onClick={() => {
              set(i);
              display(true);
              dialog.current!.showModal();
            }}
          >
            <Preview index={i} />
            <small>Concept illustration · 0{i + 1}</small>
            <h3 className="flex items-center justify-between">
              {name}
              <ArrowUpRight />
            </h3>
            <p>{tech}</p>
          </button>
        ))}
      </div>
      <dialog
        onClose={() => {
          display(false);
          enlarge(false);
        }}
        ref={dialog}
        data-lenis-prevent
        aria-labelledby="detail"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {show && (
          <motion.article
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button
              className="round"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <button
              className="zoom"
              aria-pressed={zoom}
              onClick={() => enlarge(!zoom)}
            >
              {zoom ? (
                <img
                  alt={title + " concept"}
                  src={"./project" + index + ".webp"}
                />
              ) : (
                <Preview index={index} />
              )}
              <small>
                Concept illustration · {zoom ? "Restore" : "Enlarge"}
              </small>
            </button>
            <h3 id="detail">{title}</h3>
            <p>{desc}</p>
            <b>{stack}</b>
            <ul className="my-5 list-disc pl-5">
              {features.split("|").map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a
              className="btn red"
              href={
                "https://github.com/" +
                (path.includes("/") ? "" : "tharu1010/") +
                path
              }
            >
              GitHub <ArrowUpRight />
            </a>
          </motion.article>
        )}
      </dialog>
    </section>
  );
}
