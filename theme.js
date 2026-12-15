// Apply the saved preference before the page is painted.
(() => {
  let light = false;
  try { light = localStorage.getItem("portfolio-theme") === "light"; } catch (_) {}
  if (light) document.documentElement.dataset.theme = "light";

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;
    const updateButton = () => {
      toggle.textContent = light ? "Dark mode" : "Light mode";
      toggle.setAttribute("aria-pressed", String(light));
    };
    updateButton();
    toggle.addEventListener("click", () => {
      light = !light;
      if (light) document.documentElement.dataset.theme = "light";
      else delete document.documentElement.dataset.theme;
      try { localStorage.setItem("portfolio-theme", light ? "light" : "dark"); } catch (_) {}
      updateButton();
    });
  });
})();
