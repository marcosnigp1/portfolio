// Animate local page navigation while leaving external links and browser shortcuts alone.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download") || reduceMotion.matches) return;
  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname && destination.search === window.location.search || !destination.pathname.endsWith(".html")) return;
  event.preventDefault();
  document.body.classList.add("page-leaving");
  window.setTimeout(() => { window.location.href = destination.href; }, 220);
});
window.addEventListener("pageshow", () => document.body.classList.remove("page-leaving"));
