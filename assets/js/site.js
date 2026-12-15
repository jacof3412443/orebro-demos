/* Scroll-motorik för demosidorna. Ingen extern kod, inga bibliotek. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = document.querySelector("[data-nav]");
  var hero = document.querySelector("[data-hero]");
  var showcase = document.querySelector("[data-showcase]");
  var shots = showcase ? Array.prototype.slice.call(showcase.querySelectorAll(".shot")) : [];
  var shotIndex = document.querySelector("[data-shot-index]");
  var shotCap = document.querySelector("[data-shot-cap]");
  var currentShot = 0;

  /* ---------- Meny ---------- */
  var burger = document.querySelector("[data-burger]");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
      document.body.classList.toggle("nav-open", open);
    });
    nav.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* ---------- Scroll-driven rörelse ---------- */
  var ticking = false;

  function updateHero() {
    if (!hero || reduce) return;
    var y = window.scrollY || window.pageYOffset;
    var h = hero.offsetHeight || 1;
    if (y > h * 1.3) return;
    hero.style.setProperty("--sy", y.toFixed(1) + "px");
    hero.style.setProperty("--p", Math.min(1, y / h).toFixed(3));
  }

  function updateShowcase() {
    if (!showcase || reduce || !shots.length) return;
    var rect = showcase.getBoundingClientRect();
    var total = showcase.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    var p = Math.min(1, Math.max(0, -rect.top / total));
    var i = Math.min(shots.length - 1, Math.floor(p * shots.length));
    if (i === currentShot) return;
    shots[currentShot].classList.remove("is-active");
    shots[i].classList.add("is-active");
    currentShot = i;
    if (shotIndex) shotIndex.textContent = String(i + 1).padStart(2, "0");
    if (shotCap) shotCap.textContent = shots[i].getAttribute("data-cap") || "";
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (nav) nav.classList.toggle("is-solid", (window.scrollY || 0) > 24);
      updateHero();
      updateShowcase();
      ticking = false;
    });
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------- Reveal vid scroll ---------- */
  var revealItems = document.querySelectorAll(".rise");
  if (reduce || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );
    revealItems.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Siffror som räknas upp ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    if (isNaN(target)) return;
    if (reduce) {
      el.textContent = target.toFixed(dec).replace(".", ",");
      return;
    }
    var start = 0;
    var dur = 1500;
    var t0 = null;
    function frame(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = (start + (target - start) * eased).toFixed(dec).replace(".", ",");
      if (k < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(countUp);
    } else {
      var cio = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              countUp(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach(function (el) {
        cio.observe(el);
      });
    }
  }

  /* ---------- Dagens öppettider ---------- */
  var rows = document.querySelectorAll(".hours tr[data-days]");
  var pillText = document.querySelector("[data-open-text]");
  if (rows.length) {
    var today = new Date().getDay();
    var now = new Date().getHours() * 60 + new Date().getMinutes();
    var todayRow = null;

    rows.forEach(function (row) {
      var days = (row.getAttribute("data-days") || "").split(",").map(Number);
      if (days.indexOf(today) !== -1) {
        todayRow = row;
        row.classList.add("is-today");
        var label = row.querySelector("td");
        if (label && !label.querySelector(".today-tag")) {
          var tag = document.createElement("span");
          tag.className = "today-tag";
          tag.textContent = "Idag";
          label.appendChild(tag);
        }
      }
    });

    if (pillText) {
      if (!todayRow) {
        pillText.textContent = "Se öppettider";
      } else if (todayRow.hasAttribute("data-closed")) {
        pillText.textContent = "Stängt idag";
      } else {
        var time = (todayRow.getAttribute("data-time") || "").replace(/\s/g, "");
        var parts = time.split(/[–-]/);
        var toMin = function (p) {
          if (!p) return null;
          var bits = p.split(":");
          return parseInt(bits[0], 10) * 60 + (bits[1] ? parseInt(bits[1], 10) : 0);
        };
        var s = toMin(parts[0]);
        var e = toMin(parts[1]);
        if (s !== null && e !== null && now >= s && now < e) {
          pillText.textContent = "Öppet nu · till " + parts[1];
        } else if (s !== null && e !== null) {
          pillText.textContent = "Stängt nu · öppnar " + parts[0];
        } else {
          pillText.textContent = "Öppet idag " + time;
        }
      }
    }
  }
})();
