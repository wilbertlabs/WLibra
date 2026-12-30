// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
  const el = document.getElementById('scroll-progress');
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  el.style.width = (window.scrollY / docH * 100) + '%';

  // Back to top
  const btn = document.getElementById('back-to-top');
  if (window.scrollY > 400) btn.classList.add('show');
  else btn.classList.remove('show');
});

// ===== SECTION REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.section-reveal').forEach(el => observer.observe(el));

// ===== STICKY TOC HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const tocLinks = document.querySelectorAll('#toc .toc-link');
const tocObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      tocLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`#toc [href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });
sections.forEach(s => tocObserver.observe(s));

// ===== MOBILE TOC TOGGLE =====
function toggleMobileTOC(btn) {
  const content = document.getElementById('mobile-toc');
  const isOpen = content.classList.contains('open');
  content.classList.toggle('open');
  btn.classList.toggle('accordion-open');
}
function closeMobileTOC() {
  const content = document.getElementById('mobile-toc');
  const btn = content.previousElementSibling;
  content.classList.remove('open');
  btn.classList.remove('accordion-open');
}
