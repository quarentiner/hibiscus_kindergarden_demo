// Navigation, contact links, and enquiry form behavior for the static site.
(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const header = document.querySelector("[data-header]");
  const year = document.querySelector("#year");
  const form = document.querySelector("#admission-form");
  const status = document.querySelector("#form-status");

  // Footer year: keeps the copyright current without editing HTML.
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile menu: toggles the compact navigation and closes it after a link click.
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  // Anchor scrolling: accounts for the sticky header height on in-page links.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target || !header) {
        return;
      }

      event.preventDefault();
      const headerHeight = header.getBoundingClientRect().height;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight + 2;

      window.scrollTo({
        top: targetTop,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    });
  });

  // Admission enquiry: validates fields, then opens a pre-filled WhatsApp message.
  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.classList.add("was-validated");
      status.textContent = "";

      if (!form.checkValidity()) {
        status.textContent = "Please complete all fields before sending the enquiry.";
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const parentName = String(data.get("parentName") || "").trim();
      const phoneNumber = String(data.get("phoneNumber") || "").trim();
      const childAge = String(data.get("childAge") || "").trim();
      const message = String(data.get("message") || "").trim();
      const whatsappPhone = form.dataset.whatsappPhone || "919379150198";

      const enquiryText = [
        "Admission Enquiry - HIBISCUS PRE SCHOOL & DAY CARE",
        "",
        "Parent Name: " + parentName,
        "Phone Number: " + phoneNumber,
        "Child Age: " + childAge,
        "Message: " + message,
      ].join("\n");

      const whatsappUrl = "https://wa.me/" + whatsappPhone + "?text=" + encodeURIComponent(enquiryText);
      const opened = window.open(whatsappUrl, "_blank", "noopener");

      if (opened) {
        status.textContent = "Opening WhatsApp with your enquiry details.";
        form.reset();
        form.classList.remove("was-validated");
        return;
      }

      status.innerHTML =
        'Your enquiry is ready. <a href="' +
        whatsappUrl +
        '" target="_blank" rel="noopener">Open WhatsApp</a>';
    });
  }
})();
