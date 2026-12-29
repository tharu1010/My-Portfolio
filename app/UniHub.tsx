"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { base } from "../data/profile";

const posts = [
  [11, "Sharing study notes on UniHub Marketplace"],
  [15, "Hosting Kuppi sessions as a tutor"],
  [17, "Finding study guides and learning materials"],
  [20, "Watching recorded Kuppi sessions"],
  [23, "Finding verified student accommodation"],
  [30, "2027 study and tutoring goals"],
] as const;

export default function UniHub({
  date,
  title,
  body,
}: {
  date: string;
  title: string;
  body: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  const start = useRef<number | null>(null);
  const change = (n: number) =>
    set((i) => (i + n + posts.length) % posts.length);
  const [day, caption] = posts[index];
  return (
    <>
      <article className="panel uniCard">
        <small>{date}</small>
        <h3>
          <button
            className="uniOpen"
            aria-haspopup="dialog"
            onClick={() => {
              set(0);
              dialog.current?.showModal();
            }}
          >
            {title}
            <ChevronRight />
          </button>
        </h3>
        <p>{body}</p>
        <h4>UniHub.lk · November 2026 – Present</h4>
        <p>
          I manage UniHub’s social channels and design posts about tutoring,
          study resources and housing.
        </p>
        <div className="uniStrip">
          <div>
            {posts.slice(0, 3).map(([d]) => (
              <Image
                key={d}
                src={base + "/unihub/thumb-" + d + ".webp"}
                width={48}
                height={48}
                alt=""
              />
            ))}
          </div>
          <Images size={16} />
          View 6 posts
        </div>
        <a className="uni" href="https://www.unihub.lk/">
          www.unihub.lk ↗
        </a>
      </article>
      <dialog
        className="uniGallery"
        ref={dialog}
        data-lenis-prevent
        aria-label="UniHub social media posts"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            change(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="uniBar">
          <strong>UniHub.lk · Social media</strong>
          <button
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <Image
          className="uniPoster"
          key={day}
          src={base + "/unihub/post-" + day + ".webp"}
          width={1024}
          height={1024}
          alt={caption}
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (start.current !== null) {
              const delta = e.changedTouches[0].clientX - start.current;
              if (Math.abs(delta) > 45) change(delta < 0 ? 1 : -1);
            }
            start.current = null;
          }}
        />
        <div className="uniBar">
          <button aria-label="Previous post" onClick={() => change(-1)}>
            <ChevronLeft />
          </button>
          <div aria-live="polite">
            <small>{index + 1} / 6</small>
            <div>{caption}</div>
          </div>
          <button aria-label="Next post" onClick={() => change(1)}>
            <ChevronRight />
          </button>
        </div>
        <div className="uniThumbs">
          {posts.map(([d, label], i) => (
            <button
              key={d}
              aria-label={label}
              aria-pressed={index === i}
              onClick={() => set(i)}
            >
              <Image
                src={base + "/unihub/thumb-" + d + ".webp"}
                alt=""
                width={140}
                height={140}
              />
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}
