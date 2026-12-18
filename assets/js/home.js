(function () {
  "use strict";

  const root = document.documentElement;

  // Theme toggle (shares the "theme" localStorage key with the rest of al-folio)
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  // Navbar: shadow on scroll, active link, back-to-top
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll('.navbar-link[href^="#"]'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    navbar && navbar.classList.toggle("scrolled", y > 20);
    backToTop && backToTop.classList.toggle("show", y > 300);

    let current = null;
    sections.forEach((s) => {
      if (s.getBoundingClientRect().top <= 120) current = s.id;
    });
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menu = document.getElementById("navbarMenu");
  const toggle = document.getElementById("navbarToggle");
  const closeBtn = document.getElementById("navbarClose");
  const overlay = document.getElementById("navbarOverlay");

  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("show", open);
    overlay && overlay.classList.toggle("show", open);
    toggle && toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle && toggle.addEventListener("click", () => setMenu(true));
  closeBtn && closeBtn.addEventListener("click", () => setMenu(false));
  overlay && overlay.addEventListener("click", () => setMenu(false));
  menu && menu.querySelectorAll(".navbar-link").forEach((l) => l.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) setMenu(false);
  });

  // News show more / less
  const newsToggle = document.getElementById("newsToggle");
  const newsList = document.getElementById("newsList");
  if (newsToggle && newsList) {
    newsToggle.addEventListener("click", () => {
      const expanded = newsList.classList.toggle("expanded");
      newsToggle.setAttribute("aria-expanded", String(expanded));
      newsToggle.querySelector("i").className = expanded ? "fas fa-chevron-up" : "fas fa-chevron-down";
      newsToggle.querySelector("span").textContent = expanded ? "Show Less" : "Show More";
    });
  }

  // Idea tooltips (tap / keyboard support)
  const tooltips = document.querySelectorAll(".idea-tooltip");
  tooltips.forEach((t) => {
    t.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !t.classList.contains("open");
      tooltips.forEach((o) => o.classList.remove("open"));
      t.classList.toggle("open", open);
    });
    t.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        t.click();
      }
    });
  });
  document.addEventListener("click", () => tooltips.forEach((o) => o.classList.remove("open")));

  // Figure lightbox
  const figDialog = document.getElementById("figureDialog");
  if (figDialog) {
    const figImg = document.getElementById("figureImg");
    const figCaption = document.getElementById("figureCaption");
    document.querySelectorAll("button.pub-figure").forEach((btn) => {
      btn.addEventListener("click", () => {
        figImg.src = btn.dataset.src;
        figImg.alt = btn.querySelector("img").alt;
        figCaption.textContent = btn.dataset.caption;
        figDialog.showModal();
      });
    });
    document.getElementById("figureClose").addEventListener("click", () => figDialog.close());
    figDialog.addEventListener("click", (e) => {
      if (e.target === figDialog) figDialog.close();
    });
  }

  // Project videos: pause while off screen to save CPU
  const videos = document.querySelectorAll(".project-video");
  if (videos.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.play().catch(() => {});
          else entry.target.pause();
        });
      },
      { threshold: 0.4 }
    );
    videos.forEach((v) => io.observe(v));
  }
})();
