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

  const tabs = document.querySelectorAll(".feature-tab");
  const panels = document.querySelectorAll("[data-panel]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const id = tab.getAttribute("data-tab");
      tabs.forEach(function (item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      panels.forEach(function (panel) {
        panel.classList.toggle("is-hidden", panel.getAttribute("data-panel") !== id);
      });
    });
  });

  function startAurora(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let raf = 0;

    const blobs = [
      { x: 0.18, y: 0.28, r: 0.42, c: [88, 28, 135], s: 0.00045 },
      { x: 0.78, y: 0.22, r: 0.38, c: [14, 165, 233], s: 0.00038 },
      { x: 0.62, y: 0.78, r: 0.46, c: [37, 99, 235], s: 0.0005 },
      { x: 0.35, y: 0.72, r: 0.34, c: [168, 85, 247], s: 0.00042 },
      { x: 0.9, y: 0.7, r: 0.3, c: [45, 212, 191], s: 0.00033 },
    ];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time) {
      ctx.fillStyle = "#050508";
      ctx.fillRect(0, 0, width, height);
      blobs.forEach(function (blob, index) {
        const drift = reduce ? 0 : time * blob.s;
        const x = (blob.x + Math.sin(drift + index) * 0.08) * width;
        const y = (blob.y + Math.cos(drift * 1.2 + index) * 0.1) * height;
        const radius = blob.r * Math.max(width, height);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, "rgba(" + blob.c.join(",") + ",0.85)");
        gradient.addColorStop(0.45, "rgba(" + blob.c.join(",") + ",0.28)");
        gradient.addColorStop(1, "rgba(" + blob.c.join(",") + ",0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "rgba(5,5,8,0.28)";
      ctx.fillRect(0, 0, width, height);
    }

    function loop(time) {
      frame = time;
      draw(time);
      if (!reduce) raf = requestAnimationFrame(loop);
    }

    resize();
    draw(0);
    if (!reduce) raf = requestAnimationFrame(loop);
    window.addEventListener("resize", function () {
      resize();
      draw(frame);
    });
  }

  startAurora(document.getElementById("hero-canvas"));
  startAurora(document.getElementById("cta-canvas"));
})();
