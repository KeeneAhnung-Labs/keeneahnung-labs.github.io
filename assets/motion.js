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
