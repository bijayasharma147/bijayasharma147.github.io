const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  menuButton.textContent = "☰";
}

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});
document.querySelectorAll(".nav-links a").forEach((l) => l.addEventListener("click", closeMenu));

document.getElementById("year").textContent = new Date().getFullYear();

// scroll progress bar
const bar = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
}, { passive: true });

// typing effect
const words = ["business knowledge into insight.", "data into decisions.", "ideas into practical solutions."];
const typed = document.getElementById("typed");
let w = 0, c = 0, del = false;
(function tick() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!del && c < word.length) { c++; setTimeout(tick, 55); }
  else if (!del) { del = true; setTimeout(tick, 1500); }
  else if (c > 0) { c--; setTimeout(tick, 28); }
  else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
})();

// reveal on scroll + counters
function count(el) {
  const target = +el.dataset.count, start = performance.now(), dur = 1400;
  (function step(t) {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("show");
    const n = e.target.querySelector("[data-count]");
    if (n) count(n);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  io.observe(el);
});
