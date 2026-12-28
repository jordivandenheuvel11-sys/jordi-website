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

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.setAttribute("href", whatsappUrl(el.getAttribute("data-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const menu = document.getElementById("hoofdmenu");
  if (menu && window.bootstrap) {
    const collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        const href = link.getAttribute("href") || "";
        if (!menu.classList.contains("show") || href.charAt(0) !== "#") {
          return;
        }
        event.preventDefault();
        collapse.hide();
        menu.addEventListener(
          "hidden.bs.collapse",
          function onHidden() {
            menu.removeEventListener("hidden.bs.collapse", onHidden);
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView();
            }
            history.replaceState(null, "", href);
          },
          { once: true }
        );
      });
    });
  }
})();
