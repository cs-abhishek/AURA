import { TESTIMONIALS } from "../site-data.js";
import { renderStars } from "../components.js";

const root = document.querySelector("[data-testimonial-list]");

if (root) {
  root.innerHTML = TESTIMONIALS.map(
    (review) => `
      <article class="card testimonial-card reveal">
        <p class="stars" aria-label="${review.rating} out of 5 stars">${renderStars(review.rating)}</p>
        <p>${review.feedback}</p>
        <p><strong>${review.name}</strong></p>
      </article>
    `
  ).join("");
}
