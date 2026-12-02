// Motion for the poster sheets. Three gestures, each literal to the motif (see DESIGN.md):
// type pastes onto the sheet, stickers get slapped on, stamps land, hazard tape unrolls.
// Every state is set here at runtime, so without JavaScript or under reduced motion the page is already complete.
(function () {
  var g = window.gsap;
  if (!g || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var slap = "back.out(1.4)";
  var land = "power4.out";

  g.set(".hero-copy > *", { opacity: 0, y: 28 });
  g.set(".brand-bear", { opacity: 0, scale: 1.12, rotate: -4 });
  g.set(".mascot-stamp", { opacity: 0, scale: 1.8, rotate: -30 });

  g.timeline({ defaults: { ease: land } })
    .to(".hero-copy > *", { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 })
    .to(".brand-bear", { opacity: 1, scale: 1, rotate: 0, duration: 0.45, ease: slap }, "-=0.35")
    .to(".mascot-stamp", { opacity: 1, scale: 1, rotate: -8, duration: 0.3 }, "-=0.05");

  // Each sheet below the fold reveals once, when it enters the viewport. Nothing loops.
  var reveals = [
    { sel: ".manifesto h2, .work-heading h2, .agent-copy h2", from: { opacity: 0, y: 36 }, to: { opacity: 1, y: 0, duration: 0.55 } },
    { sel: ".project-row", from: { opacity: 0, x: -24 }, to: { opacity: 1, x: 0, duration: 0.4 }, stagger: 0.08 },
    { sel: ".rule-line", from: { scaleX: 0, transformOrigin: "0 50%" }, to: { scaleX: 1, duration: 0.8 } },
    { sel: ".agent-stamp", from: { opacity: 0, scale: 1.8, rotate: -30 }, to: { opacity: 1, scale: 1, rotate: -5, duration: 0.35 } }
  ];

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      g.to(el, Object.assign({ ease: land, delay: el._motionDelay || 0 }, el._motionTo));
      io.unobserve(el);
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

  // Hover: the orange sheet gets pasted onto the row under the cursor (scaleX from the left) and peeled off the rest.
  // overwrite "auto" only kills competing --sheet tweens, so a row's entry reveal still finishes.
  var list = document.querySelector(".project-list");
  if (list && matchMedia("(hover: hover)").matches) {
    var rows = list.querySelectorAll(".project-row");
    var home = list.querySelector(".project-foundation");
    var paste = function (target) {
      rows.forEach(function (row) {
        var on = row === target;
        g.to(row, { "--sheet": on ? 1 : 0, duration: on ? 0.35 : 0.2, ease: land, overwrite: "auto" });
      });
    };
    rows.forEach(function (row) {
      row.addEventListener("pointerenter", function () { paste(row); });
    });
    list.addEventListener("pointerleave", function () { paste(home); });
  }

  // Hover on the agent stamp: the words drop off, the bot sticker gets slapped on full size and the stamp straightens.
  // The bot's lift to the stamp's centre is measured at rest, so it holds when the layout changes size.
  var stamp = document.querySelector(".agent-stamp");
  var bot = stamp && stamp.querySelector(".agent-stamp-bot");
  if (bot && matchMedia("(hover: hover)").matches) {
    var lift = function () {
      var s = stamp.getBoundingClientRect(), b = bot.getBoundingClientRect();
      return (s.top + s.height / 2) - (b.top + b.height / 2);
    };
    var flip = g.timeline({ paused: true, defaults: { ease: land } })
      .to(stamp.querySelectorAll("span"), { opacity: 0, y: 14, duration: 0.18, stagger: 0.03 }, 0)
      .to(bot, { y: lift, scale: 3.2, duration: 0.4, ease: slap }, 0.06)
      .to(stamp, { rotate: 0, duration: 0.3 }, 0);
    stamp.addEventListener("pointerenter", function () {
      if (flip.progress() === 0) flip.invalidate();
      flip.play();
    });
    stamp.addEventListener("pointerleave", function () { flip.reverse(); });
  }

  // Hover on the bear: one slow "sup" nod (dip, then tilt back up) while the GUTER CODE sticker spins once.
  // A nod plays to the end before another can start, so sweeping the cursor across does not stutter.
  var poster = document.querySelector(".mascot-poster");
  if (poster && matchMedia("(hover: hover)").matches) {
    var nod = g.timeline({ paused: true })
      .to(".brand-bear", { y: 12, rotate: 4, duration: 0.28, ease: "power2.out" })
      .to(".brand-bear", { y: 0, rotate: 0, duration: 0.6, ease: slap })
      .to(".mascot-stamp", { rotate: "+=360", duration: 0.55, ease: land }, 0.1);
    poster.addEventListener("pointerenter", function () {
      if (!nod.isActive()) nod.restart();
    });
  }

  reveals.forEach(function (r) {
    var els = document.querySelectorAll(r.sel);
    g.set(els, r.from);
    els.forEach(function (el, i) {
      el._motionTo = r.to;
      el._motionDelay = (r.stagger || 0) * i;
      io.observe(el);
    });
  });
})();
