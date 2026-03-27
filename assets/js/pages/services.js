import { SERVICE_CATEGORIES } from "../site-data.js";

const root = document.querySelector("[data-service-categories]");

if (root) {
  root.innerHTML = SERVICE_CATEGORIES.map(
    (category) => `
      <section class="card reveal" id="${category.id}">
        <img src="${category.image}" alt="${category.title} services at AURA" loading="lazy" decoding="async" />
        <h2>${category.title}</h2>
        <p class="muted">${category.intro}</p>
        <div class="card-grid">
          ${category.items
            .map(
              (item) => `
                <article class="card">
                  <h3>${item.name}</h3>
                  <p><strong>Duration:</strong> ${item.duration}</p>
                  <p><strong>Price:</strong> ${item.price}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    `
  ).join("");
}
