import { FEATURED_SERVICES, GALLERY_IMAGES, PACKAGES, SITE, TESTIMONIALS } from "../site-data.js";
import { renderStars } from "../components.js";

const trustRoot = document.querySelector("[data-trust-badges]");
if (trustRoot) {
  trustRoot.innerHTML = SITE.trustHighlights.map((item) => `<li>${item}</li>`).join("");
}

const featuredRoot = document.querySelector("[data-featured-services]");
if (featuredRoot) {
  const featuredImages = [
    "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
  ];

  featuredRoot.innerHTML = FEATURED_SERVICES.map(
    (service, index) => `
      <article class="card reveal">
        <img src="${featuredImages[index] || featuredImages[0]}" alt="${service.name} at AURA" loading="lazy" decoding="async" />
        <h3>${service.name}</h3>
        <p class="muted">${service.description}</p>
        <p class="price-pill">${service.price}</p>
      </article>
    `
  ).join("");
}

const galleryPreviewRoot = document.querySelector("[data-gallery-preview]");
if (galleryPreviewRoot) {
  galleryPreviewRoot.innerHTML = GALLERY_IMAGES.slice(0, 4)
    .map(
      (img) => `
        <figure class="gallery-item reveal">
          <img src="${img.src}" alt="${img.alt}" loading="lazy" decoding="async" />
          <figcaption class="caption">${img.caption}</figcaption>
        </figure>
      `
    )
    .join("");
}

const reviewsRoot = document.querySelector("[data-home-testimonials]");
if (reviewsRoot) {
  const reviewImages = [
    "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80"
  ];

  reviewsRoot.innerHTML = TESTIMONIALS.slice(0, 2)
    .map(
      (review, index) => `
      <article class="card testimonial-card reveal">
        <img src="${reviewImages[index] || reviewImages[0]}" alt="Client experience at AURA" loading="lazy" decoding="async" />
        <p class="stars" aria-label="${review.rating} out of 5 stars">${renderStars(review.rating)}</p>
        <p>${review.feedback}</p>
        <p><strong>${review.name}</strong></p>
      </article>
    `
    )
    .join("");
}

const pricingPreviewRoot = document.querySelector("[data-pricing-teaser]");
if (pricingPreviewRoot) {
  const packageImages = [
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
  ];

  pricingPreviewRoot.innerHTML = PACKAGES.map(
    (pack, index) => `
      <article class="card reveal">
        <img src="${packageImages[index] || packageImages[0]}" alt="${pack.name} package at AURA" loading="lazy" decoding="async" />
        <h3>${pack.name}</h3>
        <p class="muted">${pack.includes}</p>
        <p><strong>Ideal for:</strong> ${pack.idealFor}</p>
        <p class="price-pill">${pack.price}</p>
      </article>
    `
  ).join("");
}
