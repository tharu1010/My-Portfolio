import type Lenis from "lenis";
let smooth: Lenis | null = null;
export function useScroller(instance: Lenis | null) {
  smooth = instance;
}
export function moveTo(top: number, instant = false) {
  if (smooth)
    smooth.scrollTo(top, { duration: 0.68, immediate: instant, force: true });
  else window.scrollTo({ top, behavior: instant ? "instant" : "smooth" });
}
