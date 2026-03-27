import { NAV_ITEMS, SITE } from "./site-data.js";

export function renderHeader(activePath) {
  const navLinks = NAV_ITEMS.map((item) => {
    const isActive = activePath.endsWith(item.href) || (activePath === "/" && item.href === "index.html");
    return `<li><a href="${item.href}" class="nav-link${isActive ? " is-active" : ""}">${item.label}</a></li>`;
  }).join("");

  return `
    <header class="site-header" id="top">
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="${SITE.brand} Home">
          <span class="brand-mark" aria-hidden="true">AU</span>
          <span class="brand-text">
            <strong>${SITE.brand}</strong>
            <small>${SITE.businessType}</small>
          </span>
        </a>

        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>

        <nav id="primary-nav" class="primary-nav" aria-label="Main navigation">
          <ul>${navLinks}</ul>
          <a class="btn btn-sm btn-gold" href="booking.html">Book Appointment</a>
        </nav>
      </div>
    </header>
  `;
}

export function renderFooter() {
  const hours = SITE.hours
    .map((item) => `<li><span>${item.day}</span><span>${item.time}</span></li>`)
    .join("");

  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <section class="footer-brand">
          <a class="footer-logo" href="index.html" aria-label="${SITE.brand} Home">
            <span class="footer-logo-mark" aria-hidden="true">AU</span>
            <span>
              <strong>${SITE.brand}</strong>
              <small>${SITE.businessType}</small>
            </span>
          </a>
          <p>${SITE.description}</p>
          <p class="muted">Designed for confident care, calm rituals, and refined results.</p>
        </section>
        <section>
          <h2>Visit & Contact</h2>
          <ul class="footer-list">
            <li><a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a></li>
            <li><a href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer">${SITE.whatsappDisplay}</a></li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li>${SITE.addressLine1}</li>
            <li>${SITE.addressLine2}</li>
          </ul>
        </section>
        <section>
          <h2>Lounge Hours</h2>
          <ul class="footer-hours">${hours}</ul>
        </section>
        <section>
          <h2>Explore</h2>
          <ul class="footer-list">
            <li><a href="services.html">All Services</a></li>
            <li><a href="pricing.html">Packages & Pricing</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms</a></li>
          </ul>
        </section>
      </div>
      <div class="container footer-bottom">
        <p>© <span id="year"></span> ${SITE.brand} Lounge. All rights reserved.</p>
        <div class="social-links">
          <a href="${SITE.social.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="${SITE.social.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer">Google Maps</a>
        </div>
      </div>
    </footer>
  `;
}

export function renderPageHero({ eyebrow, title, subtitle, ctaPrimary, ctaSecondary }) {
  return `
    <section class="page-hero reveal">
      <div class="container narrow">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${title}</h1>
        <p class="lead">${subtitle}</p>
        <div class="button-group">
          <a class="btn btn-gold" href="${ctaPrimary.href}">${ctaPrimary.label}</a>
          <a class="btn btn-outline" href="${ctaSecondary.href}">${ctaSecondary.label}</a>
        </div>
      </div>
    </section>
  `;
}

export function renderStars(rating) {
  return "★".repeat(rating) + "☆".repeat(Math.max(0, 5 - rating));
}
