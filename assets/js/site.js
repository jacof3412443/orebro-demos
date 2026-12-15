/* Mikrointeraktioner för demosidorna. Liten, beroendefri och tål att JS saknas. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Sticky header: kompakt läge när sidan scrollats */
  var header = document.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobilmeny */
  var toggle = document.querySelector("[data-nav-toggle]");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
    });
    document.querySelectorAll("#site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Öppna meny");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* Scroll-reveal */
  var revealItems = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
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

  /* Dagens öppettider: markera rad och sätt status i hero */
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
        var start = parts[0] ? parts[0].split(":") : null;
        var end = parts[1] ? parts[1].split(":") : null;
        var toMin = function (p) {
          return p ? parseInt(p[0], 10) * 60 + (p[1] ? parseInt(p[1], 10) : 0) : null;
        };
        var s = toMin(start);
        var e = toMin(end);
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

  /* Spotlight-effekt på kort (pekarens position i CSS-variabler) */
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".spot").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });
  }
})();
