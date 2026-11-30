(() => {
  "use strict";

  const config = window.TRAVEL_SITE;
  const defaultMessage =
    `Hello ${config.businessName}, I would like to enquire about a chauffeur-driven family trip. ${config.tagline}`;

  function getWhatsAppNumber(value) {
    const raw = String(value || "").trim();
    const placeholder = raw.replace(/[\s+()-]/g, "");
    const digits = raw.replace(/\D/g, "");

    if (/X/i.test(placeholder) && /^[\dX]+$/i.test(placeholder)) {
      return placeholder;
    }

    return digits.length >= 8 && digits.length <= 15 ? digits : "";
  }

  function createWhatsAppUrl(message) {
    const number = getWhatsAppNumber(config.whatsappNumber);
    const recipient = number ? `/${number}` : "";
    return `https://wa.me${recipient}?text=${encodeURIComponent(message)}`;
  }

  function getWhatsAppMessage(link) {
    if (link.dataset.vehicle) {
      return `Hello ${config.businessName}, please share availability and a quotation for the ${link.dataset.vehicle}.`;
    }

    const messages = {
      default: defaultMessage,
      family: defaultMessage,
      question: `Hello ${config.businessName}, I have a question about planning a trip.`,
      choose: `Hello ${config.businessName}, please help me choose a vehicle for my journey.`,
      recommendation: `Hello ${config.businessName}, I need a vehicle recommendation. My group size is __, luggage is __, and our destination is __.`
    };

    return messages[link.dataset.whatsapp] || defaultMessage;
  }

  function initializeWhatsAppLinks() {
    document.querySelectorAll("[data-whatsapp]").forEach(link => {
      link.href = createWhatsAppUrl(getWhatsAppMessage(link));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function closeMenu(toggle, navigation) {
    if (!toggle || !navigation) return;

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("site-nav--open");
    document.body.classList.remove("menu-open");
  }

  function initializeNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".site-nav");

    if (!toggle || !navigation) return;

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation menu" : "Close navigation menu");
      navigation.classList.toggle("site-nav--open", !open);
      document.body.classList.toggle("menu-open", !open);
    });

    navigation.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu(toggle, navigation);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu(toggle, navigation);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 767) closeMenu(toggle, navigation);
    }, { passive: true });
  }

  function initializeDateField() {
    const field = document.getElementById("travel-date");
    if (!field) return;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    field.min = `${year}-${month}-${day}`;
  }

  function prefillDestination() {
    const requested = new URLSearchParams(window.location.search).get("destination");
    const field = document.getElementById("destination");
    if (requested && field) field.value = requested;
  }

  function buildBookingMessage(values) {
    return [
      `Hello ${config.businessName}, I would like to enquire about a trip.`,
      `Pickup: ${String(values.pickup).trim()}`,
      `Destination: ${String(values.destination).trim()}`,
      `Travel date: ${values.date}`,
      `Passengers: ${values.passengers}`,
      `Preferred vehicle: ${values.vehicle || "Please recommend one"}`,
      `Trip type: ${values.tripType}`,
      "",
      "Please share availability and a quotation. I understand this is an enquiry, not a confirmed booking."
    ].join("\n");
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form).entries());
    const message = buildBookingMessage(values);
    const status = document.getElementById("booking-status");
    status.textContent =
      "Your WhatsApp enquiry is ready. Review and send it in WhatsApp to request availability.";
    window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  function initializeBookingForm() {
    const form = document.getElementById("booking-form");
    if (form) form.addEventListener("submit", handleBookingSubmit);
  }

  function initializeStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle("site-header--scrolled", window.scrollY > 8);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  initializeWhatsAppLinks();
  initializeNavigation();
  initializeDateField();
  prefillDestination();
  initializeBookingForm();
  initializeStickyHeader();

  window.YoungMoonTravels = Object.freeze({
    createWhatsAppUrl,
    buildBookingMessage
  });
})();
