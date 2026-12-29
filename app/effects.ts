import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Vector3, Euler } from "three";
gsap.registerPlugin(ScrollTrigger);
export function setup() {
  const desktop = matchMedia("(pointer:fine)").matches;
  const lenis = desktop
    ? new Lenis({
        autoRaf: true,
        anchors: { duration: 0.8 },
        allowNestedScroll: true,
      })
    : null;
  lenis?.on("scroll", ScrollTrigger.update);
  const ctx = gsap.context(() => {
    gsap.utils
      .toArray<HTMLElement>(
        "section:not(#Home) h2,.timeline article,.skill,.focusCards a,.bio,footer",
      )
      .forEach((el, i) =>
        gsap.from(el, {
          y: 24,
          ...(el.matches(".timeline article")
            ? {
                rotationX: () => (innerWidth <= 760 ? -9 : -18),
                rotationY: () => (innerWidth <= 760 ? 4 : 9),
                transformPerspective: 950,
                clearProps: "transform",
              }
            : {}),
          ease: "power2.out",
          opacity: 0,
          delay: el.matches(".skill,.focusCards a") ? (i % 4) * 0.06 : 0,
          duration: 0.82,
          scrollTrigger: {
            trigger: el,
            start: "top 98%",
            once: true,
            invalidateOnRefresh: el.matches(".timeline article"),
          },
        }),
      );
    if (desktop)
      gsap.to(".intro", {
        opacity: 0,
        yPercent: 12,
        scrollTrigger: {
          trigger: "#Home",
          start: "top top",
          end: "48% top",
          scrub: true,
        },
      });
  });
  const abort = new AbortController(),
    opts = { signal: abort.signal };
  if (desktop) {
    document
      .querySelectorAll<HTMLElement>(".actions a,.timeline article")
      .forEach((el) => {
        const project = el.matches(".timeline article");
        el.addEventListener(
          "pointermove",
          (e) => {
            const b = el.getBoundingClientRect(),
              x = (e.clientX - b.left) / b.width - 0.5,
              y = (e.clientY - b.top) / b.height - 0.5;
            const point = new Vector3(0, 0, 80).applyEuler(
              new Euler(-y * 0.22, x * 0.22, 0),
            );
            gsap.to(el, {
              ...(project
                ? {
                    rotationX: -y * 10,
                    rotationY: x * 10,
                    transformPerspective: 900,
                  }
                : { x: point.x, y: point.y }),
              duration: 0.4,
              overwrite: "auto",
            });
          },
          opts,
        );
        el.addEventListener(
          "pointerleave",
          () =>
            gsap.to(el, {
              rotationX: 0,
              rotationY: 0,
              x: 0,
              y: 0,
              overwrite: true,
            }),
          opts,
        );
      });
  }
  return () => {
    abort.abort();
    ctx.revert();

    lenis?.destroy();
  };
}
