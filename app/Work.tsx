"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Network, Server } from "lucide-react";
import { base, github, weda } from "../data/profile";
import { projects } from "../data/projects";
export function Preview({ i }: { i: number }) {
  const [title, , , , , color] = projects[i];
  return (
    <div className="art" style={{ "--accent": color } as React.CSSProperties}>
      <div className="window">
        <div>● ● ●　 {title}</div>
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
            {i === 6 ? <Network /> : <Server />}
            {title}
            <span>{i === 6 ? "Request → 20 → 10 → 5" : "API → Services"}</span>
          </div>
        )}
      </div>
      <small>{i === 6 ? "Research site" : "Concept"}</small>
    </div>
  );
}
export default function Work() {
  const [filter, set] = useState("All");
  return (
    <section id="Projects">
      <small>03 / Portfolio</small>
      <h2>Selected projects</h2>
      <div className="row filters">
        {["All", "Full stack", "Frontend", "AI / ML"].map((f) => (
          <button aria-pressed={filter === f} key={f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="work grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[6, 0, 1, 2, 3, 4, 5, ...projects.slice(7).map((_, i) => 7 + i)]
          .filter(
            (i) =>
              filter === "All" ||
              (filter === "AI / ML"
                ? [0, 6].includes(i)
                : filter === "Frontend"
                  ? [4, 5].includes(i)
                  : i < 4 || i > 6),
          )
          .map((i) => {
            const [title, , stack] = projects[i];
            return (
              <a
                key={title}
                className="panel project"
                href={base + "/projects/" + i + "/"}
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
    </section>
  );
}
export function Repo({ i }: { i: number }) {
  let path = projects[i][1];
  return (
    <div className="row">
      <a
        className="btn primary"
        href={
          path.includes("/")
            ? "https://github.com/" + path
            : github + "/" + path
        }
      >
        GitHub {i === 6 ? "· Research site" : ""} <ArrowUpRight />
      </a>
      {i === 6 && (
        <a className="btn" href={weda}>
          Research portfolio ↗
        </a>
      )}
    </div>
  );
}
