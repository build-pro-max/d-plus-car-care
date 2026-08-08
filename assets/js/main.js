/* D-plus Car Care — site behaviour. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var WA = "919659788888";
  document.documentElement.classList.remove("no-js");

  /* ---------------------------------------------------- mobile nav drawer */
  var drawer = document.getElementById("drawer");
  var openBtn = document.querySelector("[data-nav-open]");
  var closeBtn = document.querySelector("[data-nav-close]");

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setDrawer(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1080) setDrawer(false);
  });

  /* ------------------------------------------------- scroll progress bar */
  var bar = document.getElementById("progress-bar");
  if (bar) {
    var target = 0, current = 0, raf = null;
    function tick() {
      current += (target - current) * 0.14;
      bar.style.width = current.toFixed(2) + "%";
      if (Math.abs(target - current) > 0.05) { raf = requestAnimationFrame(tick); }
      else { bar.style.width = target.toFixed(2) + "%"; raf = null; }
    }
    function onScroll() {
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      target = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      if (!raf) raf = requestAnimationFrame(tick);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------- reveal on scroll */
  var reveals = document.querySelectorAll(".rv");
  if (reveals.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
    } else {
      Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-in"); });
    }
  }

  /* ------------------------------------------------------ counting stats */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    var run = function () {
      var t0 = performance.now(), dur = 1500;
      function frame(t) {
        var p = Math.min(1, (t - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        Array.prototype.forEach.call(counters, function (el) {
          var to = parseFloat(el.getAttribute("data-count"));
          var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
          var suffix = el.getAttribute("data-suffix") || "";
          el.textContent = (to * eased).toFixed(dec) + suffix;
        });
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };
    var host = counters[0].closest("[data-stats]") || counters[0];
    if ("IntersectionObserver" in window) {
      var so = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { run(); so.disconnect(); }
      }, { threshold: 0.25 });
      so.observe(host);
    } else { run(); }
  }

  /* ------------------------------------------------ before / after slider */
  var baRange = document.getElementById("ba-range");
  var baBox = document.getElementById("ba");
  if (baRange && baBox) {
    var sync = function () { baBox.style.setProperty("--ba", baRange.value + "%"); };
    baRange.addEventListener("input", sync);
    sync();
  }

  /* --------------------------------------------- forms → WhatsApp message */
  function waLink(text) {
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  }
  function val(form, name) {
    var el = form.elements[name];
    return el && el.value ? el.value.trim() : "";
  }

  var booking = document.querySelectorAll("[data-form=booking]");
  Array.prototype.forEach.call(booking, function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg =
        "Hi D-plus, I would like to book a slot.\n\n" +
        "Name: " + val(form, "name") + "\n" +
        "Phone: " + val(form, "phone") + "\n" +
        "Car: " + val(form, "car") + "\n" +
        "Service: " + val(form, "service") + "\n" +
        "Preferred date: " + (val(form, "date") || "Any") + "\n" +
        "Message: " + (val(form, "message") || "-");
      window.open(waLink(msg), "_blank", "noopener");
      var status = form.querySelector(".form__status");
      if (status) status.textContent = "Opening WhatsApp with your details…";
    });
  });

  var franchise = document.querySelectorAll("[data-form=franchise]");
  Array.prototype.forEach.call(franchise, function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg =
        "Hi D-plus, I am interested in a franchise.\n\n" +
        "Name: " + val(form, "name") + "\n" +
        "Phone: " + val(form, "phone") + "\n" +
        "City: " + val(form, "city") + "\n" +
        "Investment: " + val(form, "investment") + "\n" +
        "Site: " + val(form, "site") + "\n" +
        "Experience: " + val(form, "experience") + "\n" +
        "Message: " + (val(form, "message") || "-");
      window.open(waLink(msg), "_blank", "noopener");
      var status = form.querySelector(".form__status");
      if (status) status.textContent = "Opening WhatsApp with your enquiry…";
    });
  });

  /* ------------------------------------------------------------ footer year */
  var year = document.querySelectorAll("[data-year]");
  Array.prototype.forEach.call(year, function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
