(function () {
  const site = window.SITE || {};
  const number = String(site.whatsapp || "").replace(/\D/g, "");

  function whatsappUrl(message) {
    const text = encodeURIComponent(message || site.defaultMessage || "");
    if (number) {
      return "https://wa.me/" + number + "?text=" + text;
    }
    return "https://wa.me/?text=" + text;
  }

  function openWhatsApp(message) {
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", whatsappUrl(el.getAttribute("data-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const word = document.getElementById("hero-word");
  const words = ["Ondernemers.", "Websites.", "Software.", "Verder.", "Sterker."];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (word && !reduce) {
    let index = 0;
    window.setInterval(function () {
      index = (index + 1) % words.length;
      word.textContent = words[index];
    }, 2200);
  }

  const track = document.getElementById("solution-track");
  const prev = document.getElementById("solution-prev");
  const next = document.getElementById("solution-next");
  function scrollTrack(direction) {
    if (!track) return;
    const slide = track.querySelector("figure");
    const amount = slide ? slide.getBoundingClientRect().width + 18 : 280;
    track.scrollBy({ left: direction * amount, behavior: reduce ? "auto" : "smooth" });
  }
  if (prev) prev.addEventListener("click", function () { scrollTrack(-1); });
  if (next) next.addEventListener("click", function () { scrollTrack(1); });

  function bindForm(formId, buildMessage) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      openWhatsApp(buildMessage(form));
    });
  }

  bindForm("contact-form", function (form) {
    const name = form.name.value.trim();
    const message = form.message.value.trim();
    const who = name ? "Hoi Jordi, ik ben " + name + ". " : "Hoi Jordi, ";
    return who + (message || site.defaultMessage || "ik wil graag een website of software laten maken.");
  });

  bindForm("footer-form", function (form) {
    const message = form.message.value.trim();
    return message || site.defaultMessage || "Hoi Jordi, ik heb een vraag.";
  });

  const toTop = document.getElementById("to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("is-visible", window.scrollY > 500);
    });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  const links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  const sections = links
    .map(function (link) {
      const id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateCurrent() {
    const fromTop = window.scrollY + 120;
    let current = sections[0];
    sections.forEach(function (section) {
      if (section.offsetTop <= fromTop) current = section;
    });
    links.forEach(function (link) {
      const match = current && link.getAttribute("href") === "#" + current.id;
      link.classList.toggle("is-current", Boolean(match));
    });
  }

  window.addEventListener("scroll", updateCurrent, { passive: true });
  updateCurrent();
})();
