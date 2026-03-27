import { FAQS } from "../site-data.js";

const root = document.querySelector("[data-faq-list]");

if (root) {
  root.innerHTML = FAQS.map(
    (faq) => `
      <article class="faq-item reveal">
        <details>
          <summary>${faq.question}</summary>
          <p class="muted">${faq.answer}</p>
        </details>
      </article>
    `
  ).join("");
}
