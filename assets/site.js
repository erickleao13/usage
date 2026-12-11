// Entrada em cascata e brilho que segue o cursor nos cartões. Respeita "reduzir movimento".
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    // O topo aparece já na abertura; o resto entra ao rolar.
    document.querySelectorAll(".hero .reveal").forEach((el) => requestAnimationFrame(() => el.classList.add("in")));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
    items.forEach((el) => { if (!el.closest(".hero")) io.observe(el); });
  }
  if (reduce) return;
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (ev) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      card.style.setProperty("--my", `${ev.clientY - r.top}px`);
    });
  });
})();
