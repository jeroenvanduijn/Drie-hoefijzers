/* Kookstudio de Drie Hoefijzers — interactions */
(function () {
  "use strict";

  /* ---- Mobile navigation ---- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---- Reveal on scroll ---- */
  var revealTargets = document.querySelectorAll(
    ".feature, .split__body, .split__media, .step, .quote, .gallery__item, .section__head, .band__inner, .form-card"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Current year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Reservation form (AJAX submit to Formspree-style endpoint) ---- */
  var form = document.getElementById("reserveForm");
  var note = document.getElementById("formNote");

  function showNote(message, ok) {
    if (!note) return;
    note.hidden = false;
    note.textContent = message;
    note.className = "form__note " + (ok ? "is-ok" : "is-err");
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action") || "";

      // If the endpoint hasn't been configured yet, fall back to a mailto so
      // no aanvraag gets lost. Replace the action in index.html — see README.
      if (action.indexOf("your-form-id") !== -1 || action === "") {
        e.preventDefault();
        var data = new FormData(form);
        var body =
          "Naam: " + (data.get("naam") || "") + "%0D%0A" +
          "E-mail: " + (data.get("email") || "") + "%0D%0A" +
          "Telefoon: " + (data.get("telefoon") || "") + "%0D%0A" +
          "Interesse: " + (data.get("onderwerp") || "") + "%0D%0A" +
          "Aantal personen: " + (data.get("aantal") || "") + "%0D%0A%0D%0A" +
          (data.get("bericht") || "");
        window.location.href =
          "mailto:driehoefijzers@zeelandnet.nl?subject=" +
          encodeURIComponent("Aanvraag via website") + "&body=" + body;
        showNote("Je e-mailprogramma opent met je aanvraag. Verstuur de mail om af te ronden.", true);
        return;
      }

      // Configured endpoint: submit via fetch for a smooth, no-reload experience.
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      var original = btn ? btn.textContent : "";
      if (btn) { btn.textContent = "Versturen…"; btn.disabled = true; }

      fetch(action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            showNote("Bedankt! Je aanvraag is verstuurd. We nemen snel contact met je op.", true);
          } else {
            showNote("Er ging iets mis. Bel of mail ons gerust rechtstreeks.", false);
          }
        })
        .catch(function () {
          showNote("Er ging iets mis. Bel of mail ons gerust rechtstreeks.", false);
        })
        .finally(function () {
          if (btn) { btn.textContent = original; btn.disabled = false; }
        });
    });
  }
})();
