// LION LIMO — shared site behavior

document.addEventListener("DOMContentLoaded", function () {
  // Header background on scroll
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav drawer.
  // Opening it locks the page behind it, and Escape / tapping a link / resizing
  // back up to desktop all close it again.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    var setNav = function (isOpen) {
      nav.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("nav-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      toggle.textContent = isOpen ? "✕" : "☰";
    };

    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setNav(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setNav(false);
    });

    // Rotating to landscape or widening past the breakpoint shouldn't leave
    // an orphaned drawer open over the desktop layout.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && nav.classList.contains("is-open")) setNav(false);
    }, { passive: true });
  }

  // Tap-to-call button in the phone header.
  // Built here so it lands on every page without editing four HTML files —
  // delete this block if you'd rather hard-code it into the markup.
  (function buildCallButton() {
    var bar = document.querySelector(".site-header .container");
    if (!bar || bar.querySelector(".nav-call")) return;

    var call = document.createElement("a");
    call.className = "nav-call";
    call.href = "tel:+19704457939";
    call.setAttribute("aria-label", "Call Lion Limo at (970) 445-7939");
    call.title = "Call (970) 445-7939";
    call.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.7a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>' +
      "</svg>";

    bar.insertBefore(call, toggle || null);
  })();

  // Scroll reveal.
  // .reveal  = the whole block fades in as one unit
  // .stagger = each child fades in one after another; we number them here so
  //            you can add or remove items in the HTML without touching this.
  document.querySelectorAll(".stagger").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.setProperty("--i", i);
    });
  });

  var revealEls = document.querySelectorAll(".reveal, .stagger");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Road gallery — scroll-snap filmstrip with arrows and a slide counter.
  // Add or remove <figure class="gallery-slide"> blocks in the HTML;
  // the counter and arrow states pick up the new count automatically.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
    var track = gallery.querySelector("[data-gallery-track]");
    if (!track) return;

    var slides = Array.prototype.slice.call(track.children);
    if (!slides.length) return;

    var prev = gallery.querySelector("[data-gallery-prev]");
    var next = gallery.querySelector("[data-gallery-next]");
    var count = gallery.querySelector("[data-gallery-count]");

    function pad(n) { return n < 10 ? "0" + n : String(n); }

    function padLeft() {
      return parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
    }

    // Distance from the start of the scrollable content to this slide.
    function slideStart(slide) {
      var trackLeft = track.getBoundingClientRect().left;
      var slideLeft = slide.getBoundingClientRect().left;
      return slideLeft - trackLeft + track.scrollLeft - padLeft();
    }

    function currentIndex() {
      var pos = track.scrollLeft;
      var best = 0;
      var bestDist = Infinity;
      slides.forEach(function (slide, i) {
        var dist = Math.abs(slideStart(slide) - pos);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }

    function update() {
      if (count) {
        count.innerHTML = "<strong>" + pad(currentIndex() + 1) + "</strong> / " + pad(slides.length);
      }
      var maxScroll = track.scrollWidth - track.clientWidth;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= maxScroll - 2;
    }

    function go(direction) {
      var i = Math.min(slides.length - 1, Math.max(0, currentIndex() + direction));
      track.scrollTo({
        left: slideStart(slides[i]),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });

    var settle;
    track.addEventListener("scroll", function () {
      clearTimeout(settle);
      settle = setTimeout(update, 80);
    }, { passive: true });

    window.addEventListener("resize", update, { passive: true });

    // Images load lazily, so widths change after first paint
    window.addEventListener("load", update);
    update();
  });

  // Contact / quote form — no backend on a static host, so this opens
  // a pre-filled email as a reliable fallback. Swap for Formspree /
  // Netlify Forms / your booking software when you're ready — see
  // README.md in this project for exactly where.
  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || "").toString().trim(); };

      var lines = [
        "New quote request from lionlimovail.com",
        "",
        "Name: " + get("name"),
        "Phone: " + get("phone"),
        "Email: " + get("email"),
        "Service: " + get("service"),
        "Pickup date: " + get("date"),
        "Passengers: " + get("passengers"),
        "Pickup location: " + get("pickup"),
        "Drop-off location: " + get("dropoff"),
        "",
        "Notes:",
        get("notes")
      ];

      var subject = encodeURIComponent("Quote request — " + (get("service") || "Lion Limo"));
      var body = encodeURIComponent(lines.join("\n"));
      var mailto = "mailto:lionlimo.vail@gmail.com?subject=" + subject + "&body=" + body;

      var status = form.querySelector(".form-status");
      window.location.href = mailto;
      if (status) {
        status.textContent = "Opening your email app to send this request.";
        status.classList.add("is-visible", "ok");
      }
    });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
