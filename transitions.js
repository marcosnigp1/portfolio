// Fade between local pages; keep ordinary link behavior for modified clicks and external links.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let navigating = false;
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download") || reduceMotion.matches || navigating) return;
  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin || (destination.pathname === window.location.pathname && destination.search === window.location.search) || !destination.pathname.endsWith(".html")) return;
  event.preventDefault();
  navigating = true;
  document.body.classList.add("page-leaving");
  let navigated = false;
  const navigate = () => {
    if (navigated) return;
    navigated = true;
    window.location.assign(destination.href);
  };
  document.body.addEventListener("animationend", (animationEvent) => {
    if (animationEvent.target === document.body && animationEvent.animationName === "page-exit") navigate();
  }, { once: true });
  window.setTimeout(navigate, 400);
});
window.addEventListener("pageshow", () => {
  navigating = false;
  document.body.classList.remove("page-leaving");
});
