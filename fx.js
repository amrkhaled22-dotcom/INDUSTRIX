(() => {
  const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
  // scroll progress
  const sp = document.body.appendChild(Object.assign(document.createElement("div"), { id: "sp" }));
  const onScroll = () => { const h = document.documentElement; sp.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // title letters
  const h1 = document.querySelector(".hero h1");
  if (h1) { h1.setAttribute("aria-label", h1.textContent); h1.innerHTML = [...h1.textContent].map((c, i) => `<span class="l" style="--i:${i}" aria-hidden="true">${c}</span>`).join(""); }
  // conveyor belt with bottles
  const hero = document.querySelector(".hero");
  if (hero) { const b = document.createElement("div"); b.className = "belt"; b.setAttribute("aria-hidden", "true");
    b.innerHTML = [0, 1, 2, 3, 4].map(i => `<div class="bt" style="--i:${i}"><i></i><b></b></div>`).join(""); hero.appendChild(b); }
  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  window.fxReveal = el => { el.classList.add("rv"); io.observe(el); };
  const steps = document.getElementById("steps");
  const arm = () => {
    steps.querySelectorAll(".step:not([data-fx])").forEach(s => { s.dataset.fx = 1; io.observe(s);
      s.querySelectorAll(".card").forEach((c, i) => { c.classList.add("rv"); c.style.setProperty("--d", i % 6); io.observe(c); }); });
  };
  if (steps) new MutationObserver(arm).observe(steps, { childList: true });
  // 3D tilt + glow following the cursor
  if (!RM && matchMedia("(hover:hover)").matches) {
    steps.addEventListener("pointermove", e => {
      const c = e.target.closest(".card"); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
      if (c.classList.contains("in")) c.style.transform = `perspective(800px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 9}deg) translateY(-4px)`;
    });
    steps.addEventListener("pointerout", e => { const c = e.target.closest(".card"); if (c) c.style.transform = ""; });
  }
  // count-up for the percentage
  const stat = document.getElementById("stat");
  if (stat && !RM) { let busy = false;
    new MutationObserver(() => {
      const m = !busy && stat.textContent.match(/^(\d+)%(.*)$/); if (!m) return;
      busy = true; const to = +m[1], rest = m[2], t0 = performance.now();
      const tick = t => { const k = Math.min(1, (t - t0) / 1500), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
        stat.textContent = v + "%" + rest; if (k < 1) requestAnimationFrame(tick); else setTimeout(() => busy = false, 50); };
      requestAnimationFrame(tick);
    }).observe(stat, { childList: true });
  }
})();
