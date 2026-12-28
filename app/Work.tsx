"use client";
import { useState, useEffect, useRef } from "react";
import { moveTo } from "./scroll";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Utensils,
  UserRound,
} from "lucide-react";
import { base, github } from "../data/profile";
import { projects, projectIds } from "../data/projects";
export function Preview({ i }: { i: number }) {
  const [title, , , , , color] = projects[i];
  return (
    <div className="art" style={{ "--accent": color } as React.CSSProperties}>
      <div className="window">
        <div>● ● ●　 {i === 6 ? "Weda.lk" : title}</div>
        {i <= 6 ? (
          <Image
            src={base + "/project" + i + ".webp"}
            width={623}
            height={414}
            alt={
              title + (i === 6 ? " research website" : " concept illustration")
            }
          />
        ) : (
          <div className="concept">
            {i === 7 ? (
              <>
                <Utensils />
                Table 04<span>2 items · Review order →</span>
              </>
            ) : (
              <>
                <UserRound />
                Your name<span>About　 Projects　 Contact</span>
              </>
            )}
          </div>
        )}
      </div>
      <small>{i === 6 ? "Research site" : "Concept"}</small>
    </div>
  );
}
const groups: Record<string, number[]> = {
  All: [1, 6, 7, 8, 0, 2, 3, 4, 5],
  "Full stack": [0, 1, 2, 3],
  Frontend: [4, 5, 8],
  "AI / ML": [6, 0],
  Internship: [7, 8],
};
export default function Work() {
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(0);
  const items = groups[filter];
  const section = useRef<HTMLElement>(null),
    rail = useRef<HTMLDivElement>(null);
  const go = useRef<(n: number) => void>(() => {});
  useEffect(() => {
    const el = rail.current!,
      outer = section.current!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".project"));
    const desktop = matchMedia(
      "(min-width: 1060px) and (min-height: 720px) and (pointer: fine) and (prefers-reduced-motion:no-preference)",
    );
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    let step = 1,
      travel = 0;
    function paint() {
      const position = el.scrollLeft / step;
      setCurrent(Math.round(position));
      cards.forEach((card, i) => {
        const distance = Math.max(-2, Math.min(2, i - position));
        card.style.setProperty(
          "--angle",
          reduced.matches ? "0deg" : -distance * 20 + "deg",
        );
        card.style.setProperty("--depth", String(Math.abs(distance)));
      });
    }
    function sync() {
      if (!desktop.matches) return;
      const progress = Math.min(
        1,
        Math.max(0, (92 - outer.getBoundingClientRect().top) / travel),
      );
      el.scrollLeft = progress * (cards.length - 1) * step;
      paint();
    }
    function measure() {
      step = cards[1].offsetLeft - cards[0].offsetLeft;
      travel = (cards.length - 1) * Math.min(innerHeight * 0.48, 400);
      outer.style.setProperty(
        "--travel",
        desktop.matches ? travel + "px" : "0px",
      );
      el.scrollLeft = 0;
      sync();
      paint();
    }
    go.current = (n) => {
      const index = Math.min(cards.length - 1, Math.max(0, n));
      const behavior = reduced.matches ? "instant" : "smooth";
      if (desktop.matches)
        moveTo(
          scrollY +
            outer.getBoundingClientRect().top -
            92 +
            (travel * index) / (cards.length - 1),
        );
      else el.scrollTo({ left: step * index, behavior });
    };
    measure();
    window.dispatchEvent(new Event("gallery-resize"));
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", measure);
    desktop.addEventListener("change", measure);
    el.addEventListener("scroll", paint, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", measure);
      desktop.removeEventListener("change", measure);
      el.removeEventListener("scroll", paint);
    };
  }, [items]);
  return (
    <section id="Projects" ref={section}>
      <div className="shelf">
        <small>03 / Portfolio</small>
        <div className="galleryHead">
          <h2>Selected projects</h2>
          <div className="controls">
            <span>
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              aria-label="Previous project"
              disabled={current === 0}
              onClick={() => go.current(current - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next project"
              disabled={current === items.length - 1}
              onClick={() => go.current(current + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="row filters">
          {Object.keys(groups).map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => {
                if (filter !== f) {
                  if (section.current!.getBoundingClientRect().top < 91)
                    moveTo(
                      section.current!.getBoundingClientRect().top +
                        scrollY -
                        92,
                      true,
                    );
                  setCurrent(0);
                  setFilter(f);
                }
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div
          className="rail"
          ref={rail}
          aria-label="Project gallery"
          role="region"
          onKeyDown={(e) => {
            const d =
              e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const n = current + d;
            if (n >= 0 && n < items.length) {
              go.current(n);
              (rail.current?.children[n] as HTMLElement)?.focus({
                preventScroll: true,
              });
            }
          }}
        >
          {items.map((i, n) => {
            const [title, , stack] = projects[i];
            return (
              <a
                className="project panel"
                key={title}
                href={base + "/projects/" + projectIds[i] + "/"}
                onFocus={(e) => {
                  if (
                    e.currentTarget.matches(":focus-visible") &&
                    n !== current
                  )
                    go.current(n);
                }}
              >
                <Preview i={i} />
                <h3>
                  {title}
                  <ArrowUpRight />
                </h3>
                <p>{stack}</p>
              </a>
            );
          })}
        </div>
        <div className="galleryDots">
          {items.map((i, n) => (
            <button
              key={i}
              aria-label={"Show " + projects[i][0]}
              aria-current={current === n ? "true" : undefined}
              onClick={() => go.current(n)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Repo({ i }: { i: number }) {
  const path = projects[i][1];
  if (!path) return <p>Private company project · Concept illustration</p>;
  return (
    <div className="row">
      <a
        className="btn primary"
        href={
          path.startsWith("https://")
            ? path
            : path.includes("/")
              ? "https://github.com/" + path
              : github + "/" + path
        }
      >
        GitHub repository <ArrowUpRight />
      </a>
    </div>
  );
}
