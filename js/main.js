// nav state
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
document.getElementById('burger').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('ul a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// active link
const links = [...nav.querySelectorAll('ul a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => s && spy.observe(s));

// reveal + counters
const count = el => {
  const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(count);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// hero parallax
const photo = document.querySelector('.hero-photo img');
addEventListener('scroll', () => { if (scrollY < innerHeight) photo.style.transform = `translateY(${scrollY * .18}px) scale(${1 + scrollY / 4000})`; }, { passive: true });

// lightbox
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
document.querySelectorAll('[data-full]').forEach(b => b.addEventListener('click', () => {
  lbImg.src = b.dataset.full; lbImg.alt = b.querySelector('img')?.alt || ''; lb.classList.add('open');
}));
lb.addEventListener('click', e => { if (e.target !== lbImg) lb.classList.remove('open'); });
addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

// pause other videos
const vids = [...document.querySelectorAll('video')];
vids.forEach(v => v.addEventListener("play", () => vids.forEach(o => o !== v && !o.muted && o.pause())));

// autoplay the phone reel (muted) only while visible
const auto = document.querySelectorAll('video[data-autoplay]');
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; if (!v.dataset.userPaused) v.play().catch(() => {}); } else v.pause();
}), { threshold: .35 });
auto.forEach(v => vio.observe(v));

// floating "Hire me" after the hero, hidden near the contact section
const fab = document.querySelector('.fab'), contactSec = document.getElementById('contact');
if (fab) addEventListener('scroll', () => {
  const nearContact = contactSec.getBoundingClientRect().top < innerHeight * .8;
  fab.classList.toggle('show', scrollY > innerHeight * .7 && !nearContact);
}, { passive: true });

// pause / play the background showreel
const bgv = document.querySelector('.bgvid'), bgBtn = document.getElementById('bgToggle');
if (bgv && bgBtn) {
  bgBtn.addEventListener('click', () => { if (bgv.paused) { bgv.play(); } else { bgv.pause(); bgv.dataset.userPaused = '1'; } });
  bgv.addEventListener('play', () => { bgBtn.textContent = '❚❚ Pause'; delete bgv.dataset.userPaused; });
  bgv.addEventListener('pause', () => { bgBtn.textContent = '▶ Play'; });
}
