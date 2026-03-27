import { GALLERY_IMAGES } from "../site-data.js";

const root = document.querySelector("[data-gallery-grid]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const lightboxClose = document.querySelector("[data-lightbox-close]");

if (root) {
  root.innerHTML = GALLERY_IMAGES.map(
    (img, index) => `
      <figure class="gallery-item reveal" tabindex="0" role="button" aria-label="Open image ${index + 1}">
        <img src="${img.src}" alt="${img.alt}" loading="lazy" decoding="async" />
        <figcaption class="caption">${img.caption}</figcaption>
      </figure>
    `
  ).join("");

  root.querySelectorAll(".gallery-item").forEach((item, index) => {
    const open = () => {
      const image = GALLERY_IMAGES[index];
      if (!lightbox || !lightboxImage || !lightboxCaption) {
        return;
      }
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = image.caption;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    };

    item.addEventListener("click", open);
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

if (lightbox && lightboxClose) {
  const close = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  lightboxClose.addEventListener("click", close);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      close();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      close();
    }
  });
}
