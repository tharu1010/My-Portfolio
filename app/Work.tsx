"use client";
import { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  ArrowUpRight,
  Plus,
  Pause,
  Play,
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
const wrap = (n: number, length: number) => ((n % length) + length) % length;

function Wheel({ items }: { items: number[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, pause] = useState(false);
  const reduced = useReducedMotion();
  const stop = useRef(false);
  stop.current = paused;
  const go = useRef<(index: number) => void>(() => {});
  const suppressClick = useRef(false);
  const looping = items.length === projects.length;
  useEffect(() => {
    const el = rail.current!;
    const cards = Array.from(el.querySelectorAll<HTMLAnchorElement>("a"));
    const count = cards.length;
    let position = 0,
      target: number | null = null,
      frame = 0,
      previous = 0,
      visible = false,
      hover = false,
      focused = false;
    let drag: { id: number; x: number; start: number } | null = null;
    let radius = 0,
      step = 0,
      width = 0,
      hold = 0,
      active = -1;
    const clamp = (p: number) =>
      looping ? p : Math.max(0, Math.min(count - 1, p));
    function draw() {
      const nearest = wrap(Math.round(position), count);
      if (nearest !== active) {
        active = nearest;
        setCurrent(nearest);
      }
      cards.forEach((card, i) => {
        const distance = looping
          ? wrap(i - position + count / 2, count) - count / 2
          : i - position;
        const angle = distance * step;
        const opacity = Math.max(
          0,
          Math.min(
            1,
            (Math.PI / 2 - Math.abs(angle)) * 5,
            looping ? (count / 2 - Math.abs(distance)) * 3 : 1,
          ),
        );
        card.style.transform =
          "translate(-50%, -50%) translateZ(" +
          -radius +
          "px) rotateY(" +
          angle +
          "rad) translateZ(" +
          radius +
          "px)";
        card.style.opacity = String(opacity);
        card.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
        card.style.zIndex = String(100 - Math.round(Math.abs(distance) * 10));
      });
    }
    function resize() {
      const w = el.clientWidth;
      width = Math.min(w * (w < 650 ? 0.56 : w < 980 ? 0.29 : 0.18), 316);
      radius = w * (w < 650 ? 0.92 : w < 980 ? 0.71 : 0.59);
      step = 2 * Math.atan((width * 0.54) / radius);
      el.style.setProperty("--card-width", width + "px");
      el.style.perspective = w * 3 + "px";
      draw();
    }
    function start() {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    }
    function tick(now: number) {
      frame = 0;
      const dt = Math.min(50, now - previous) / 1000;
      previous = now;
      if (target !== null) {
        position += (target - position) * (1 - Math.exp(-dt * 11));
        if (Math.abs(position - target) < 0.002) {
          position = target;
          target = null;
        }
      } else if (
        !looping ||
        stop.current ||
        reduced ||
        hover ||
        focused ||
        drag
      )
        return;
      else if (now > hold) position += dt * 0.43;
      draw();
      start();
    }
    go.current = (index) => {
      const delta = looping
        ? wrap(index - position + count / 2, count) - count / 2
        : index - position;
      target = clamp(position + delta);
      hold = performance.now() + 2100;
      if (reduced) {
        position = target;
        target = null;
        draw();
      }
      start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(el);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    const controller = new AbortController(),
      options = { signal: controller.signal };
    el.addEventListener(
      "pointerenter",
      (e) => {
        hover = e.pointerType === "mouse";
      },
      options,
    );
    el.addEventListener(
      "pointerleave",
      () => {
        hover = false;
        start();
      },
      options,
    );
    el.addEventListener(
      "focusin",
      (e) => {
        focused = true;
        const card = e.target as HTMLAnchorElement;
        if (card.matches(":focus-visible")) go.current(cards.indexOf(card));
      },
      options,
    );
    el.addEventListener(
      "focusout",
      () => {
        focused = false;
        start();
      },
      options,
    );
    el.addEventListener(
      "pointerdown",
      (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        target = null;
        suppressClick.current = false;
        drag = { id: e.pointerId, x: e.clientX, start: position };
      },
      options,
    );
    el.addEventListener(
      "pointermove",
      (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        const dx = e.clientX - drag.x;
        if (!suppressClick.current && Math.abs(dx) < 6) return;
        suppressClick.current = true;
        if (!el.hasPointerCapture(e.pointerId))
          el.setPointerCapture(e.pointerId);
        position = clamp(drag.start - dx / width);
        draw();
      },
      options,
    );
    const finish = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const shift = position - drag.start;
      if (suppressClick.current)
        go.current(Math.round(position + Math.sign(shift) * 0.22));
      drag = null;
      start();
    };
    window.addEventListener("pointerup", finish, options);
    window.addEventListener("pointercancel", finish, options);
    return () => {
      controller.abort();
      ro.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [items, looping, reduced]);
  const previous = () => go.current(current - 1),
    next = () => go.current(current + 1);
  return (
    <>
      <div
        className="rail"
        ref={rail}
        role="region"
        aria-label="Project gallery"
        aria-roledescription="carousel"
        onKeyDown={(e) => {
          const dir =
            e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!dir) return;
          e.preventDefault();
          const focusedIndex = Array.from(e.currentTarget.children).indexOf(
            e.target as Element,
          );
          const index = wrap(
            (focusedIndex < 0 ? current : focusedIndex) + dir,
            items.length,
          );
          go.current(index);
          (rail.current?.children[index] as HTMLElement).focus({
            preventScroll: true,
          });
        }}
        onClickCapture={(e) => {
          if (suppressClick.current && e.detail) {
            e.preventDefault();
            suppressClick.current = false;
          }
        }}
      >
        {items.map((i) => (
          <a
            key={i}
            draggable={false}
            className="project"
            href={base + "/projects/" + projectIds[i] + "/"}
          >
            <Image
              draggable={false}
              src={base + "/cover-" + i + ".webp"}
              width={356}
              height={476}
              alt=""
            />
            <Plus aria-hidden="true" />
            <h3>{projects[i][0]}</h3>
          </a>
        ))}
      </div>
      <div className="controls">
        <button
          aria-label="Previous project"
          disabled={!looping && current === 0}
          onClick={previous}
        >
          <ArrowLeft />
        </button>
        {looping && (
          <button
            className="autoToggle"
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            onClick={() => {
              pause(!paused);
              if (paused) go.current(current);
            }}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
        <button
          aria-label="Next project"
          disabled={!looping && current === items.length - 1}
          onClick={next}
        >
          <ArrowRight />
        </button>
        <span>
          {String(current + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </>
  );
}
export default function Work() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="Projects">
      <small>03 / Portfolio</small>
      <div className="galleryHead">
        <h2>Selected projects</h2>
        <div className="row filters">
          {Object.keys(groups).map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <Wheel key={filter} items={groups[filter]} />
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
