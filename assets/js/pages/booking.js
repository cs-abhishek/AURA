import { SITE } from "../site-data.js";

const contactActions = document.querySelector("[data-booking-actions]");
if (contactActions) {
  contactActions.innerHTML = `
    <a class="btn btn-gold" href="${SITE.whatsappHref}" target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
    <a class="btn btn-outline" href="${SITE.phoneHref}">Call Now</a>
    <a class="btn btn-outline" href="contact.html">Use Contact Form</a>
  `;
}
