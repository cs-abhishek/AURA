import { PACKAGES, SERVICE_CATEGORIES } from "../site-data.js";

const packageRoot = document.querySelector("[data-packages]");
const ratesRoot = document.querySelector("[data-rate-highlights]");

if (packageRoot) {
  packageRoot.innerHTML = PACKAGES.map(
    (pack) => `
      <article class="card reveal">
        <h2>${pack.name}</h2>
        <p>${pack.includes}</p>
        <p><strong>Ideal for:</strong> ${pack.idealFor}</p>
        <p class="price-pill">${pack.price}</p>
        <a class="btn btn-outline" href="booking.html">Book this package</a>
      </article>
    `
  ).join("");
}

if (ratesRoot) {
  const rateRows = SERVICE_CATEGORIES.flatMap((category) =>
    category.items.slice(0, 2).map((item) => ({ category: category.title, ...item }))
  );

  ratesRoot.innerHTML = rateRows
    .map(
      (item) => `
        <article class="card reveal">
          <p class="eyebrow">${item.category}</p>
          <h3>${item.name}</h3>
          <p><strong>Duration:</strong> ${item.duration}</p>
          <p class="price-pill">${item.price}</p>
        </article>
      `
    )
    .join("");
}
