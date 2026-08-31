/* ============================================================
   POLYTROPOS LAB — site.js
   Hand-written. No frameworks, no analytics, no requests.
   Everything here degrades gracefully: with JS off, every page
   is fully readable and navigable.
   ============================================================ */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Star-map intro (index only — element #sky-intro).
        Stars appear, a constellation connects into the meander
        emblem, dawn breaks. Runs once per visit; any click,
        key or scroll skips it.
     --------------------------------------------------------- */

  var sky = document.getElementById("sky-intro");
  if (sky) {
    var seen = false;
    try { seen = sessionStorage.getItem("polytropos-sky") === "1"; } catch (e) { /* storage unavailable — play anyway */ }

    if (reducedMotion || seen) {
      sky.remove();
    } else {
      try { sessionStorage.setItem("polytropos-sky", "1"); } catch (e) {}

      var svg = sky.querySelector("svg");
      var NS = "http://www.w3.org/2000/svg";

      // The meander path of the lab emblem (same geometry as the mark).
      var MEANDER = "M 30 122 L 30 28 L 122 28 L 122 122 L 58 122 L 58 56 L 94 56 L 94 94 L 76 94";

      // Constellation anchor points: the corners of the meander.
      var anchors = [
        [30, 122], [30, 28], [122, 28], [122, 122],
        [58, 122], [58, 56], [94, 56], [94, 94], [76, 94]
      ];

      // Background stars — scattered, small, staggered in.
      for (var i = 0; i < 70; i++) {
        var s = document.createElementNS(NS, "circle");
        s.setAttribute("class", "star");
        s.setAttribute("cx", (Math.random() * 220 - 35).toFixed(1));
        s.setAttribute("cy", (Math.random() * 220 - 35).toFixed(1));
        s.setAttribute("r", (Math.random() * 1.1 + 0.4).toFixed(2));
        s.style.animationDelay = (Math.random() * 700).toFixed(0) + "ms";
        if (Math.random() < 0.3) {
          s.style.animation = "star-in 700ms ease-out " + (Math.random() * 700).toFixed(0) +
            "ms forwards, star-twinkle 2.2s ease-in-out 1s infinite";
        }
        svg.appendChild(s);
      }

      // Anchor stars — brighter, they are the constellation.
      anchors.forEach(function (pt, idx) {
        var a = document.createElementNS(NS, "circle");
        a.setAttribute("class", "star");
        a.setAttribute("cx", pt[0]);
        a.setAttribute("cy", pt[1]);
        a.setAttribute("r", 2.6);
        a.style.animationDelay = (idx * 70).toFixed(0) + "ms";
        svg.appendChild(a);
      });

      // The line that joins them: the emblem, drawn like a constellation.
      var path = document.createElementNS(NS, "path");
      path.setAttribute("class", "constellation-line");
      path.setAttribute("d", MEANDER);
      svg.appendChild(path);

      var len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.style.transition = "stroke-dashoffset 1400ms ease-in-out 650ms";

      // Kick the draw on the next frame so the transition applies.
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          path.style.strokeDashoffset = "0";
        });
      });

      var finished = false;
      function dawn() {
        if (finished) return;
        finished = true;
        sky.classList.add("fading");
        window.setTimeout(function () { sky.remove(); }, 950);
      }

      window.setTimeout(dawn, 2600);                    // natural end
      sky.addEventListener("click", dawn);              // …or skip
      window.addEventListener("keydown", dawn, { once: true });
      window.addEventListener("wheel", dawn, { once: true, passive: true });
      window.addEventListener("touchmove", dawn, { once: true, passive: true });
    }
  }

  /* ---------------------------------------------------------
     2. Meander scroll progress (long pages — element
        .meander-progress). Functional wayfinding, not motion.
     --------------------------------------------------------- */

  var progress = document.querySelector(".meander-progress");
  if (progress) {
    var ticking = false;
    function paint() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      progress.style.width = pct.toFixed(2) + "%";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    }, { passive: true });
    paint();
  }

  /* ---------------------------------------------------------
     3. The night link (footer). Visible only between midnight
        and five in the morning, visitor's local time.
     --------------------------------------------------------- */

  var night = document.querySelector(".night-link");
  if (night) {
    var hour = new Date().getHours();
    if (hour >= 0 && hour < 5) night.classList.add("visible");
  }

  /* ---------------------------------------------------------
     4. Cyclops hero eye (cyclops.html — element #cyclops-eye).
        The pupil follows the pointer: one eye, watching the
        page. Interruptible — animates from the current value
        toward the target every frame. Static under
        prefers-reduced-motion.
     --------------------------------------------------------- */

  var eyeSvg = document.getElementById("cyclops-eye");
  if (eyeSvg && !reducedMotion) {
    var iris = eyeSvg.querySelector(".eye-iris-group");
    var lid = eyeSvg.querySelector(".eye-lid");
    var cur = { x: 0, y: 0 };
    var target = { x: 0, y: 0 };
    var raf = null;
    var MAXR = 7; // px of pupil travel inside the sclera

    function step() {
      // spring-ish lerp from the *presentation* value — grabbable mid-flight
      cur.x += (target.x - cur.x) * 0.14;
      cur.y += (target.y - cur.y) * 0.14;
      iris.setAttribute("transform", "translate(" + cur.x.toFixed(2) + " " + cur.y.toFixed(2) + ")");
      if (Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.05) {
        raf = requestAnimationFrame(step);
      } else {
        raf = null;
      }
    }

    window.addEventListener("pointermove", function (ev) {
      var r = eyeSvg.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;
      var dx = ev.clientX - cx;
      var dy = ev.clientY - cy;
      var d = Math.hypot(dx, dy) || 1;
      var k = Math.min(1, d / 240);
      target.x = (dx / d) * MAXR * k;
      target.y = (dy / d) * MAXR * k * 0.7;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });

    // One blink on load — the page's single orchestrated moment.
    if (lid) {
      window.setTimeout(function () {
        lid.style.transition = "transform 130ms ease-in";
        lid.style.transform = "scaleY(1)";
        window.setTimeout(function () {
          lid.style.transition = "transform 190ms ease-out";
          lid.style.transform = "scaleY(0)";
        }, 150);
      }, 900);
    }
  }

  /* ---------------------------------------------------------
     5. The workshop film (index — element #workshop-film).
        A local poster until pressed; only then is the YouTube
        player loaded (privacy-cookieless domain). With JS off,
        the poster is a plain link to the video on YouTube.
     --------------------------------------------------------- */

  var film = document.getElementById("workshop-film");
  if (film) {
    var posterLink = film.querySelector(".film-poster");
    posterLink.addEventListener("click", function (ev) {
      ev.preventDefault();
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/Ny-RTdt4Lo0?autoplay=1&rel=0";
      frame.title = "The workshop film — Polytropos Lab";
      frame.allow = "autoplay; encrypted-media; picture-in-picture";
      frame.setAttribute("allowfullscreen", "");
      film.appendChild(frame);
      posterLink.remove();
    });
  }
})();
