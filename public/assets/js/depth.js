/* AutoFlowGP — profondeur de l'accueil (≈1 ko, sans dépendance).
   - [data-tilt]  : carte qui s'incline sous la souris (pas sur écran tactile)
   - [data-depth] : parallaxe au défilement (valeur = intensité, négative = sens inverse)
   - [data-stack] : pile 3D du hero, qui suit la souris et s'écarte au défilement
   Rien ne bouge si l'appareil demande moins d'animations. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const stack = document.querySelector("[data-stack]");
  const depth = [...document.querySelectorAll("[data-depth]")];

  if (fine) {
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add("is-tilting");
        el.style.setProperty("--tx", (x * 7).toFixed(2) + "deg");
        el.style.setProperty("--ty", (-y * 7).toFixed(2) + "deg");
        el.style.setProperty("--gx", ((x + 0.5) * 100).toFixed(1) + "%");
        el.style.setProperty("--gy", ((y + 0.5) * 100).toFixed(1) + "%");
      });
      el.addEventListener("pointerleave", () => {
        el.classList.remove("is-tilting");
        el.style.removeProperty("--tx");
        el.style.removeProperty("--ty");
      });
    });
    if (stack) {
      addEventListener("pointermove", (e) => {
        stack.style.setProperty("--mx", ((e.clientX / innerWidth - 0.5) * 12).toFixed(2) + "deg");
        stack.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * -10).toFixed(2) + "deg");
      }, { passive: true });
    }
  }

  let queued = false;
  const frame = () => {
    queued = false;
    const vh = innerHeight;
    for (const el of depth) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > 2 * vh) continue;
      const offset = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1 autour du centre de l'écran
      el.style.setProperty("--py", (offset * parseFloat(el.dataset.depth) * -100).toFixed(1) + "px");
    }
    if (stack) {
      const p = Math.min(1, Math.max(0, scrollY / (vh * 0.7)));
      stack.style.setProperty("--spread", p.toFixed(3));
    }
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener("resize", frame, { passive: true });
  frame();
})();
