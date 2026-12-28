"use client";
import { useState, useRef, useEffect } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { metrics, pipeline, publications } from "../data/research";
import { researchTitle, researchRepo } from "../data/projects";
import { weda } from "../data/profile";
export default function Research() {
  const [step, set] = useState(3),
    [fraction, count] = useState(1),
    ref = useRef(null),
    visible = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!visible || reduce) return;
    const start = performance.now();
    let id = 0;
    function tick() {
      const n = Math.min(1, (performance.now() - start) / 900);
      count(n);
      if (n < 1) id = requestAnimationFrame(tick);
    }
    tick();
    return () => cancelAnimationFrame(id);
  }, [visible, reduce]);
  return (
    <section id="Research">
      <small>04 / Research lab · 2026</small>
      <h2>{researchTitle}</h2>
      <p>
        Weda.lk connects households in Sri Lanka with maintenance service
        providers.
      </p>
      <div className="lab panel">
        <div className="row stats" ref={ref}>
          {metrics.map(([n, label], i) => (
            <div key={label}>
              <strong>
                {(n * (reduce ? 1 : fraction)).toLocaleString("en-US", {
                  minimumFractionDigits: i === 2 ? 2 : 0,
                  maximumFractionDigits: i === 2 ? 2 : 0,
                })}
                {i > 1 ? "%" : ""}
              </strong>
              {label}
            </div>
          ))}
        </div>
        <div className="columns">
          <div>
            <h3>Research architecture</h3>
            <p>Explore the four components</p>
            {pipeline.map(([name], i) => (
              <button
                key={name}
                aria-pressed={step === i}
                onClick={() => set(i)}
              >
                0{i + 1}　{name}
                {i === 3 ? " · My work" : ""}
              </button>
            ))}
            <p aria-live="polite">{pipeline[step][1]}</p>
          </div>
          <div>
            <h3>Aspect classification</h3>
            <p>Test accuracy · ICCMM 2026 paper</p>
            {["Quality", "Punctuality", "Communication", "Professionalism"].map(
              (name, i) => {
                const n = [96.1, 87.33, 85.48, 85.48][i];
                return (
                  <div className="bar" key={name}>
                    {name}
                    <b>{n.toFixed(2)}%</b>
                    <div
                      style={{
                        width: n + "%",
                        transform: "scaleX(" + (reduce ? 1 : fraction) + ")",
                      }}
                    />
                  </div>
                );
              },
            )}
          </div>
        </div>
      </div>
      <div className="row">
        <a className="btn" href={researchRepo}>
          GitHub repository ↗
        </a>
        {["Research portfolio", "Documents", "Presentations"].map((s, i) => (
          <a
            className="btn"
            key={s}
            href={weda + ["", "documents.html", "presentations.html"][i]}
          >
            {s} ↗
          </a>
        ))}
      </div>
      <h2>Publications & presentations</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {publications.map(([venue, status, title, url, label]) => (
          <article className="panel paper" key={venue + status}>
            <small>{venue}</small>
            <h3>{title}</h3>
            <p>{status}</p>
            {url && <a href={url}>{label} ↗</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
