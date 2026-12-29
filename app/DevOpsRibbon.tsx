"use client";
import { useEffect, useRef } from "react";

export default function DevOpsRibbon() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = frame.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false,
      cleanup = () => {};
    import("./ribbonScene")
      .then(({ mountRibbon }) => {
        if (!disposed) cleanup = mountRibbon(host, motion);
      })
      .catch(() => {
        /* The inline ribbon also works without WebGL. */
      });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div className="devops">
      <div className="ribbonStage" ref={frame} aria-hidden="true">
        <svg viewBox="0 0 240 140">
          <defs>
            <linearGradient id="silk" x2="0.2" y2="1">
              <stop stopColor="#640b29" />
              <stop offset=".18" stopColor="#bd3457" />
              <stop offset=".46" stopColor="#740e2c" />
              <stop offset=".82" stopColor="#42071c" />
              <stop offset="1" stopColor="#b9294c" />
            </linearGradient>
            <path
              id="loop"
              d="M120 70 C84 27 72 28 58 28 A42 42 0 0 0 58 112 C95 112 145 28 182 28 A42 42 0 0 1 182 112 C168 112 156 113 120 70Z"
            />
          </defs>
          <g fill="none" strokeLinejoin="round">
            <use href="#loop" stroke="url(#silk)" strokeWidth="19" />
            <use
              href="#loop"
              stroke="#ffadc1"
              opacity=".42"
              strokeWidth="1.5"
              transform="translate(0 -6)"
            />
            <path
              d="M93 42 Q103 50 120 70 T147 98"
              stroke="url(#silk)"
              strokeWidth="18"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
