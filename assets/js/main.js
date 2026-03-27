import { renderFooter, renderHeader } from "./components.js";

function initLayout() {
  const headerRoot = document.querySelector("[data-header]");
  const footerRoot = document.querySelector("[data-footer]");

  if (headerRoot) {
    headerRoot.innerHTML = renderHeader(window.location.pathname);
  }

  if (footerRoot) {
    footerRoot.innerHTML = renderFooter();
  }

  const yearNode = document.getElementById("year");
  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
}

function initNavigation() {
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");

  if (!menuBtn || !nav) {
    return;
  }

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });

  if (!header) {
    return;
  }

  let lastY = window.scrollY;
  let ticking = false;

  const updateHeaderState = () => {
    const currentY = window.scrollY;
    const delta = currentY - lastY;

    header.classList.toggle("is-scrolled", currentY > 12);

    if (Math.abs(delta) > 8) {
      const isMenuOpen = nav.classList.contains("is-open");
      if (delta > 0 && currentY > 120 && !isMenuOpen) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
      lastY = currentY;
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderState);
        ticking = true;
      }
    },
    { passive: true }
  );
}

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((item) => observer.observe(item));
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = [...form.querySelectorAll("input[required], textarea[required]")];
    let hasError = false;

    fields.forEach((field) => {
      const errorNode = form.querySelector(`[data-error-for="${field.name}"]`);
      if (!field.value.trim()) {
        hasError = true;
        field.setAttribute("aria-invalid", "true");
        if (errorNode) {
          errorNode.textContent = "This field is required.";
        }
        return;
      }

      if (field.type === "email") {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        if (!emailOk) {
          hasError = true;
          field.setAttribute("aria-invalid", "true");
          if (errorNode) {
            errorNode.textContent = "Enter a valid email address.";
          }
          return;
        }
      }

      field.removeAttribute("aria-invalid");
      if (errorNode) {
        errorNode.textContent = "";
      }
    });

    const status = form.querySelector("[data-form-status]");
    if (hasError) {
      if (status) {
        status.textContent = "Please fix highlighted fields and try again.";
      }
      return;
    }

    if (status) {
      status.textContent =
        "Thanks for contacting AURA. Your inquiry has been received successfully. A live response integration can be connected in the next deployment step.";
    }

    form.reset();
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        return;
      }
      const target = document.querySelector(href);
      if (!target) {
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

initLayout();
initNavigation();
initRevealAnimations();
initSmoothScroll();
initContactForm();
