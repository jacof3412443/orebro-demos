/* Scroll-motorik: mjuk scroll, pinnade sektioner och räknare.
   Ren JS, inga bibliotek. Tål att JS saknas. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var nav = document.querySelector("[data-nav]");
  var hero = document.querySelector("[data-hero]");
  var seq = document.querySelector("[data-seq]");
  var swap = document.querySelector("[data-swap]");
  var rail = document.querySelector("[data-rail]");

  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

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

  /* ---------- Mjuk scroll med tröghet (endast mus/trackpad) ---------- */
  var smooth = fine && !reduce;
  var target = window.scrollY;
  var current = window.scrollY;
  var lastSet = -1;
  var loopId = 0;

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  function smoothStep() {
    var diff = target - current;
    if (Math.abs(diff) < 0.4) {
      current = target;
      lastSet = current;
      window.scrollTo(0, current);
      loopId = 0;
      return;
    }
    current += diff * 0.115;
    lastSet = current;
    window.scrollTo(0, current);
    loopId = window.requestAnimationFrame(smoothStep);
  }
  if (smooth) {
    window.addEventListener(
      "wheel",
      function (e) {
        if (e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        var d = e.deltaY;
        if (e.deltaMode === 1) d *= 18;
        else if (e.deltaMode === 2) d *= window.innerHeight;
        target = clamp(target + d, 0, maxScroll());
        if (!loopId) loopId = window.requestAnimationFrame(smoothStep);
      },
      { passive: false }
    );
    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        if (Math.abs(y - lastSet) <= 2) return;
        target = current = y;
        lastSet = y;
      },
      { passive: true }
    );
    window.addEventListener("resize", function () {
      target = current = window.scrollY;
      lastSet = current;
    });
  }

  /* ---------- Pinnade sektioner ---------- */
  var seqFrames = seq ? Array.prototype.slice.call(seq.querySelectorAll(".seq-frame")) : [];
  var seqSlides = seq ? Array.prototype.slice.call(seq.querySelectorAll(".seq-slide")) : [];
  var seqNum = seq ? seq.querySelector("[data-seq-num]") : null;
  var seqBar = seq ? seq.querySelector("[data-seq-bar]") : null;
  var seqIdx = -1;

  function updateSeq(p) {
    var n = seqFrames.length;
    if (!n) return;
    var pos = p * (n - 1);
    for (var i = 0; i < n; i++) {
      var d = Math.min(1, Math.abs(pos - i));
      var f = seqFrames[i];
      f.style.opacity = (1 - d).toFixed(3);
      f.style.transform =
        "translate3d(" + ((pos - i) * -70).toFixed(1) + "px,0,0) scale(" + (1.07 - 0.07 * (1 - d)).toFixed(3) + ")";
    }
    var idx = Math.round(pos);
    if (idx !== seqIdx) {
      seqIdx = idx;
      seqSlides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === idx);
      });
      if (seqNum) seqNum.textContent = pad(idx + 1);
    }
    if (seqBar) seqBar.style.transform = "scaleX(" + p.toFixed(3) + ")";
  }

  var swapWords = swap ? Array.prototype.slice.call(swap.querySelectorAll(".swap-word")) : [];
  function updateSwap(p) {
    var n = swapWords.length;
    if (!n) return;
    var pos = p * (n - 1);
    for (var i = 0; i < n; i++) {
      var d = Math.min(1, Math.abs(pos - i));
      var w = swapWords[i];
      w.style.opacity = (1 - d).toFixed(3);
      w.style.transform = "translate3d(0," + ((pos - i) * -70).toFixed(1) + "px,0) scale(" + (1 - d * 0.04).toFixed(3) + ")";
      w.classList.toggle("is-active", d < 0.5);
    }
  }

  var railTrack = rail ? rail.querySelector("[data-rail-track]") : null;
  function updateRail(p) {
    if (!railTrack) return;
    var maxX = railTrack.scrollWidth - window.innerWidth;
    if (maxX < 0) maxX = 0;
    railTrack.style.transform = "translate3d(" + (-p * maxX).toFixed(1) + "px,0,0)";
  }

  function update() {
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle("is-solid", y > 30);
    if (reduce) return;

    if (hero) {
      var hr = hero.getBoundingClientRect();
      var hh = hero.offsetHeight - window.innerHeight;
      hero.style.setProperty("--p", (hh > 0 ? clamp(-hr.top / hh, 0, 1) : 0).toFixed(4));
    }
    if (seq && seqFrames.length) {
      var sr = seq.getBoundingClientRect();
      var sh = seq.offsetHeight - window.innerHeight;
      if (sh > 0 && sr.top < window.innerHeight && sr.bottom > 0) updateSeq(clamp(-sr.top / sh, 0, 1));
    }
    if (swap && swapWords.length) {
      var wr = swap.getBoundingClientRect();
      var wh = swap.offsetHeight - window.innerHeight;
      if (wh > 0 && wr.top < window.innerHeight && wr.bottom > 0) updateSwap(clamp(-wr.top / wh, 0, 1));
    }
    if (rail && railTrack) {
      var rr = rail.getBoundingClientRect();
      var rh = rail.offsetHeight - window.innerHeight;
      if (rh > 0 && rr.top < window.innerHeight && rr.bottom > 0) updateRail(clamp(-rr.top / rh, 0, 1));
    }
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      update();
      ticking = false;
    });
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------- Reveal ---------- */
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealItems.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Räknare ---------- */
  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-count"));
    var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
    if (isNaN(to)) return;
    if (reduce) {
      el.textContent = to.toFixed(dec).replace(".", ",");
      return;
    }
    var t0 = null;
    var dur = 1600;
    function frame(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec).replace(".", ",");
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
        { threshold: 0.5 }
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
