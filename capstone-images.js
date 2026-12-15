const imageViewer = document.querySelector(".image-viewer");
const viewerImage = imageViewer.querySelector("img");
imageViewer.querySelector("button").addEventListener("click", () => imageViewer.close());

document.querySelectorAll(".section-placeholder").forEach((image) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gallery-image-button section-image-button";
  button.setAttribute("aria-label", `View full size: ${image.alt}`);
  image.before(button);
  button.append(image);
  button.addEventListener("click", () => {
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;
    imageViewer.showModal();
  });
});
