/* ==========================================================================
   UrbanVibe — Smooth scroll (Lenis) + animasi judul per kata (GSAP + ScrollTrigger)
   Judul hero muncul saat halaman dibuka; judul section muncul kata demi kata
   mengikuti scroll. Dinonaktifkan otomatis jika pengguna memilih "reduced motion".
   Untuk mengubah target, edit TITLE_SELECTOR. Matikan total dengan menghapus
   tag <script src="animations.js"> dari halaman.
   ========================================================================== */
(function () {
  "use strict";
  var TITLE_SELECTOR = ".hero-title, .section h1, .section h2, .newsletter h2";

  function splitWords(el) {
    if (el.children.length > 0 || el.dataset.split === "done") return null;
    var text = el.textContent.trim();
    if (!text) return null;
    el.setAttribute("aria-label", text);
    el.dataset.split = "done";
    el.innerHTML = text.split(/\s+/).map(function (w) {
      return '<span class="w" aria-hidden="true"><span class="wi">' + w + "</span></span>";
    }).join(" ");
    return el.querySelectorAll(".wi");
  }

  var lenis = null;

  // Smooth scroll: Lenis disinkronkan dengan ticker GSAP agar ScrollTrigger tetap akurat
  function initSmoothScroll() {
    if (!window.Lenis) return;
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });

    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }

    // Panel yang punya scroll sendiri tidak ikut di-smooth
    document.querySelectorAll(".cart-drawer-body, .size-guide-panel, .lightbox, .mobile-menu")
      .forEach(function (el) { el.setAttribute("data-lenis-prevent", ""); });

    // Hentikan scroll halaman saat drawer/modal terbuka
    var overlays = document.querySelectorAll(".cart-drawer, .modal, .size-guide-modal, .mobile-menu");
    var sync = function () {
      var open = Array.prototype.some.call(overlays, function (el) { return el.classList.contains("open"); });
      open ? lenis.stop() : lenis.start();
    };
    var mo = new MutationObserver(sync);
    overlays.forEach(function (el) { mo.observe(el, { attributes: true, attributeFilter: ["class"] }); });
  }

  function init() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    initSmoothScroll();
    if (!window.gsap || !window.ScrollTrigger) return;

    document.querySelectorAll(TITLE_SELECTOR).forEach(function (el) {
      var words = splitWords(el);
      if (!words) return;
      var from = { yPercent: 115, opacity: 0, rotate: 3 };
      var to = { yPercent: 0, opacity: 1, rotate: 0, ease: "power3.out", stagger: 0.12 };

      if (el.classList.contains("hero-title")) {
        // Hero: diputar sekali saat halaman dibuka
        gsap.fromTo(words, from, Object.assign({ duration: 0.9, delay: 0.15 }, to));
      } else {
        // Section: kata muncul satu per satu mengikuti posisi scroll
        gsap.fromTo(words, from, Object.assign(to, {
          duration: 1,
          scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: 0.6 }
        }));
      }
    });
    ScrollTrigger.refresh();
  }

  document.addEventListener("DOMContentLoaded", function () { requestAnimationFrame(init); });
  // Hitung ulang posisi setelah gambar selesai dimuat
  window.addEventListener("load", function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
})();
