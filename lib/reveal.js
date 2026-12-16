// reveal.js: arm [data-reveal] elements below the fold, play them as they scroll in.
// Pairs with reveal.css. Visibility never waits on frame rate: arming happens after two frames
// or 150 ms, whichever is first, and a scroll sweep backs up IntersectionObserver (WebKit can
// skip entries).
import { motionReduced } from "./settings.js";

/** @param {ParentNode} [root] */
export function reveal(root = document) {
  if (motionReduced() || typeof IntersectionObserver === "undefined") return () => {};
  const els = [...root.querySelectorAll("[data-reveal]")];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) show(/** @type {HTMLElement} */ (e.target));
  }, { rootMargin: "0px 0px -8% 0px" });
  /** @param {HTMLElement} el */
  const show = (el) => {
    el.removeAttribute("data-pending");
    io.unobserve(el);
  };
  let armed = false;
  const arm = () => {
    if (armed) return;
    armed = true;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight) {
        el.setAttribute("data-pending", "");
        io.observe(el);
      }
    }
  };
  requestAnimationFrame(() => requestAnimationFrame(arm));
  const timer = setTimeout(arm, 150);
  const sweep = () => {
    for (const el of els) if (el.hasAttribute("data-pending") && el.getBoundingClientRect().top < innerHeight) show(/** @type {HTMLElement} */ (el));
  };
  addEventListener("scroll", sweep, { passive: true });
  return () => {
    clearTimeout(timer);
    io.disconnect();
    removeEventListener("scroll", sweep);
  };
}
