// ===== Preloader =====
document.body.classList.add("loading");
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
    startTyping();
  }, 1300);
});

document.getElementById("year").textContent = new Date().getFullYear();

// ===== Split hero name into animated letters =====
document.querySelectorAll(".hero-name .split").forEach((el, w) => {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((ch, i) => {
    const s = document.createElement("span");
    s.className = "char";
    s.textContent = ch;
    s.style.setProperty("--i", i + w * 6);
    el.appendChild(s);
  });
});

// ===== Typing effect =====
const roles = [
  "Développeur Web Full Stack",
  "Élève Ingénieur en Génie Informatique",
  "Big Data & Intelligence Artificielle",
  "React · Laravel · Node.js",
  "À la recherche d'un stage PFA",
];
function startTyping() {
  const el = document.getElementById("typed");
  let r = 0, i = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; setTimeout(tick, 65); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1800); }
    else if (i > 0) { i--; setTimeout(tick, 30); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 350); }
  })();
}

// ===== Custom cursor =====
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
});
(function loop() {
  rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
  ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
  requestAnimationFrame(loop);
})();
document.querySelectorAll("a, button, .tilt").forEach((el) => {
  el.addEventListener("mouseenter", () => ring.classList.add("hover"));
  el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
});

// ===== Nav: scrolled state, hide on scroll down, progress bar, active link =====
const nav = document.querySelector(".nav");
const progress = document.querySelector(".scroll-progress");
const links = document.querySelectorAll(".nav-links a");
const sections = [...document.querySelectorAll("section[id]")];
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 40);
  nav.classList.toggle("hidden", y > lastY && y > 400 && !navMenu.classList.contains("open"));
  lastY = y;
  progress.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - innerHeight)})`;
  const current = sections.findLast((s) => s.offsetTop - 200 <= y);
  links.forEach((a) => a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
}, { passive: true });

// Mobile menu
const burger = document.querySelector(".burger");
const navMenu = document.querySelector(".nav nav");
burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  navMenu.classList.toggle("open");
});
links.forEach((a) => a.addEventListener("click", () => {
  burger.classList.remove("open");
  navMenu.classList.remove("open");
}));

// ===== Reveal on scroll + counters + skill bars =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");
    el.querySelectorAll(".track i").forEach((b) => (b.style.width = b.dataset.w + "%"));
    const num = el.querySelector("[data-count]");
    if (num) countUp(num);
    io.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  // stagger siblings inside grids
  const parent = el.parentElement;
  const idx = [...parent.children].filter((c) => c.classList.contains("reveal")).indexOf(el);
  el.style.transitionDelay = `${Math.min(idx, 5) * 90}ms`;
  io.observe(el);
});

function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || "";
  const dur = 1400, start = performance.now();
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

// ===== 3D tilt + spotlight =====
const canHover = matchMedia("(hover: hover)").matches;
if (canHover) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // Magnetic buttons
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });
}

// ===== Tabs (Expériences / Formation) =====
const tabs = document.querySelectorAll(".tab");
const indicator = document.querySelector(".tab-indicator");
function moveIndicator(t) {
  indicator.style.left = t.offsetLeft + "px";
  indicator.style.width = t.offsetWidth + "px";
}
tabs.forEach((t) => t.addEventListener("click", () => {
  tabs.forEach((x) => x.classList.remove("active"));
  t.classList.add("active");
  moveIndicator(t);
  document.querySelectorAll(".timeline").forEach((tl) => tl.classList.toggle("active", tl.id === t.dataset.tab));
}));
addEventListener("load", () => moveIndicator(document.querySelector(".tab.active")));
addEventListener("resize", () => moveIndicator(document.querySelector(".tab.active")));

// ===== Project filters =====
document.querySelectorAll(".filter").forEach((f) => f.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach((x) => x.classList.remove("active"));
  f.classList.add("active");
  const cat = f.dataset.filter;
  document.querySelectorAll("[data-cat]").forEach((p) => {
    const show = cat === "all" || p.dataset.cat.split(" ").includes(cat);
    p.classList.toggle("is-hidden", !show);
    if (show) { p.classList.add("visible"); }
  });
}));

// ===== Project screenshot slideshow =====
document.querySelectorAll("[data-slider]").forEach((slider) => {
  const imgs = [...slider.querySelectorAll(".slides img")];
  const dots = slider.querySelector(".slide-dots");
  const path = slider.querySelector(".url-path");
  let cur = 0, timer;
  imgs.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Capture " + (i + 1));
    b.addEventListener("click", () => { show(i); restart(); });
    dots.appendChild(b);
  });
  function show(i) {
    const old = imgs[cur];
    imgs.forEach((im) => im.classList.remove("prev"));
    old.classList.remove("active");
    old.classList.add("prev");               // keep old slide opaque underneath while the new one fades in
    setTimeout(() => old.classList.remove("prev"), 950);
    dots.children[cur].classList.remove("active");
    cur = (i + imgs.length) % imgs.length;
    imgs[cur].classList.add("active");
    dots.children[cur].classList.add("active");
    path.textContent = imgs[cur].dataset.path;
  }
  function restart() { clearInterval(timer); timer = setInterval(() => show(cur + 1), 3500); }
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", restart);
  show(0); restart();
});

// ===== Particle network background =====
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let W, H, particles = [];
const mouse = { x: -999, y: -999 };
function resize() {
  W = canvas.width = innerWidth * devicePixelRatio;
  H = canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  const count = Math.min(80, Math.floor((innerWidth * innerHeight) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
    vy: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
    r: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
  }));
}
addEventListener("resize", resize);
addEventListener("mousemove", (e) => { mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio; });
resize();

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
(function draw() {
  ctx.clearRect(0, 0, W, H);
  const maxD = 130 * devicePixelRatio;
  for (const p of particles) {
    if (!reduced) { p.x += p.vx; p.y += p.vy; }
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
    // gentle repel from mouse
    const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
    if (d < 120 * devicePixelRatio) { p.x += dx / d; p.y += dy / d; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.fill();
  }
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < maxD) {
        ctx.strokeStyle = `rgba(200, 200, 200, ${0.18 * (1 - d / maxD)})`;
        ctx.lineWidth = devicePixelRatio * 0.8;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
})();
