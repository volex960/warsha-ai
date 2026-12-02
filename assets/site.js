/* ورشة AI — سلايدر + أنيميشن الظهور والتكبير (بدون مكتبات) */
(function () {
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===== أنيميشن الظهور عند النزول ===== */
  var autoSelectors = [".card", ".article-head h1", ".article-head .lede", "article.body h2", "article.body figure", "article.body blockquote", ".takeaways", ".author-box", ".section-title", ".page-body h1", ".page-body h2"];
  var els = [];
  autoSelectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { els.push(el); });
  });
  if (!reduced && "IntersectionObserver" in window) {
    els.forEach(function (el, i) {
      el.classList.add("reveal");
      if (el.tagName === "FIGURE" || el.querySelector && el.querySelector("img")) el.classList.add("reveal-zoom");
      el.style.transitionDelay = Math.min((i % 6) * 60, 300) + "ms";
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ===== السلايدر ===== */
  var slider = document.querySelector(".slider");
  if (!slider) return;
  var trackEl = slider.querySelector(".slider-track");
  var slides = Array.prototype.slice.call(slider.querySelectorAll(".slide"));
  var prev = slider.querySelector(".slider-prev");
  var next = slider.querySelector(".slider-next");
  var dotsBox = slider.querySelector(".slider-dots");
  var idx = 0, timer = null;

  slides.forEach(function (_, i) {
    var d = document.createElement("button");
    d.className = "slider-dot";
    d.type = "button";
    d.setAttribute("aria-label", "شريحة " + (i + 1));
    d.addEventListener("click", function () { go(i); restart(); });
    dotsBox.appendChild(d);
  });
  var dots = Array.prototype.slice.call(dotsBox.children);

  function go(i) {
    idx = (i + slides.length) % slides.length;
    trackEl.style.transform = "translateX(" + idx * 100 + "%)"; /* RTL: نتحرك لليمين */
    dots.forEach(function (d, j) { d.classList.toggle("active", j === idx); });
  }
  function restart() {
    if (timer) clearInterval(timer);
    if (!reduced) timer = setInterval(function () { go(idx + 1); }, 5000);
  }
  if (prev) prev.addEventListener("click", function () { go(idx - 1); restart(); });
  if (next) next.addEventListener("click", function () { go(idx + 1); restart(); });
  slider.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
  slider.addEventListener("mouseleave", restart);

  /* سحب باللمس */
  var startX = null;
  trackEl.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  trackEl.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) go(dx > 0 ? idx + 1 : idx - 1); /* RTL */
    startX = null;
    restart();
  }, { passive: true });

  go(0);
  restart();
})();
