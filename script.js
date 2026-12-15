const detail = document.querySelector(".project-detail");
const gallery = detail.querySelector(".project-detail-gallery");
const detailTitle = detail.querySelector(".project-detail-title");
const detailDescription = detail.querySelector(".project-detail-description");
const detailVideo = detail.querySelector(".project-detail-video");
const closeButton = detail.querySelector(".project-detail-close");
const projects = document.querySelectorAll("[data-project]");
const toolFilter = document.querySelector("#tools");
const detailTools = detail.querySelector(".project-detail-tools");
const imageViewer = document.querySelector(".image-viewer");
const viewerImage = imageViewer.querySelector("img");
imageViewer.querySelector("button").addEventListener("click", () => imageViewer.close());
let lastProject;
let videoResetTimer;

function closeDetail() {
  detail.classList.remove("is-open");
  detail.setAttribute("aria-hidden", "true");
  document.body.classList.remove("detail-open");
  clearTimeout(videoResetTimer);
  videoResetTimer = setTimeout(() => { detailVideo.src = ""; }, 350);
  if (lastProject) lastProject.focus();
}

// Add comma-separated data-tools values to project cards as their tools are known.
const tools = new Set();
projects.forEach((project) => {
  (project.dataset.tools || "").split(",").map((tool) => tool.trim()).filter(Boolean).forEach((tool) => tools.add(tool));
});
[...tools].sort((a, b) => a.localeCompare(b)).forEach((tool) => {
  toolFilter.add(new Option(tool, tool));
});
toolFilter.addEventListener("change", () => {
  projects.forEach((project) => {
    const projectTools = (project.dataset.tools || "").split(",").map((tool) => tool.trim());
    project.hidden = Boolean(toolFilter.value) && !projectTools.includes(toolFilter.value);
  });
  if (detail.classList.contains("is-open")) closeDetail();
});

projects.forEach((project) => {
  project.addEventListener("click", () => {
    clearTimeout(videoResetTimer);
    lastProject = project;
    detail.scrollTop = 0;
    const image = project.querySelector("img");
    const videoUrl = project.dataset.video;
    detailVideo.hidden = !videoUrl;
    detailVideo.src = videoUrl || "";
    gallery.replaceChildren();
    // data-images can contain additional comma-separated image paths.
    const images = (project.dataset.images || image.getAttribute("src")).split(",").map((src) => src.trim()).filter(Boolean);
    images.forEach((src, imageIndex) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Placeholder image ${imageIndex + 1} for ${project.dataset.title}`;
      img.style.setProperty("--reveal-order", imageIndex + 1);
      const imageButton = document.createElement("button");
      imageButton.type = "button";
      imageButton.className = "gallery-image-button";
      imageButton.setAttribute("aria-label", `View full size: ${img.alt}`);
      imageButton.addEventListener("click", () => {
        viewerImage.src = img.src;
        viewerImage.alt = img.alt;
        imageViewer.showModal();
      });
      imageButton.append(img);
      gallery.append(imageButton);
    });
    gallery.hidden = false;
    detailTitle.textContent = project.dataset.title;
    detailDescription.textContent = project.dataset.description;
    detailTools.textContent = `Tools used: ${project.dataset.tools || "To be added"}`;
    detail.classList.remove("reveal-content");
    void detail.offsetWidth;
    detail.classList.add("is-open", "reveal-content");
    detail.setAttribute("aria-hidden", "false");
    detail.scrollTop = 0;
    if (window.matchMedia("(max-width: 768px)").matches) document.body.classList.add("detail-open");
  });
});

closeButton.addEventListener("click", closeDetail);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !imageViewer.open && detail.classList.contains("is-open")) closeDetail();
});
