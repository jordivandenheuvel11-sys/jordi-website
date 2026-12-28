(function () {
  const site = window.SITE || {};
  const number = String(site.whatsapp || "").replace(/\D/g, "");

  function whatsappUrl(message) {
    const text = encodeURIComponent(message || site.defaultMessage || "");
    if (number) return "https://wa.me/" + number + "?text=" + text;
    return "https://wa.me/?text=" + text;
  }

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", whatsappUrl(el.getAttribute("data-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const banner = document.getElementById("banner");
  const bannerClose = document.querySelector(".banner-close");
  if (banner && bannerClose) {
    bannerClose.addEventListener("click", function () {
      banner.hidden = true;
      document.body.classList.add("banner-hidden");
    });
  }

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      const open = menu.classList.toggle("is-open");
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || menu.hidden) return;
      menu.classList.remove("is-open");
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    });
  }

  const tabs = document.querySelectorAll(".tab");
  const cards = document.querySelectorAll(".card");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const filter = tab.getAttribute("data-filter");
      tabs.forEach(function (item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      cards.forEach(function (card) {
        const show = filter === "all" || card.getAttribute("data-kind") === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const list = Array.prototype.slice.call(tabs);
      const index = list.indexOf(tab);
      const next = event.key === "ArrowRight"
        ? list[(index + 1) % list.length]
        : list[(index - 1 + list.length) % list.length];
      next.focus();
      next.click();
    });
  });
})();
