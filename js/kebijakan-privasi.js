// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.section-block').forEach(el => observer.observe(el));

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
  const btn = document.getElementById('back-top');
  if (window.scrollY > 400) btn.classList.add('show');
  else btn.classList.remove('show');
});

// ===== ACTIVE TOC HIGHLIGHTING =====
const sections = document.querySelectorAll('section[id]');
const tocLinks = document.querySelectorAll('#toc-nav .toc-link');

const tocObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) link.classList.add('active');
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => tocObserver.observe(s));

// ===== CLOSE TOC DRAWER ON OUTSIDE CLICK =====
document.addEventListener('click', (e) => {
  const drawer = document.getElementById('toc-drawer');
  if (drawer.classList.contains('open') && !drawer.contains(e.target) && !e.target.closest('button[onclick]')) {
    drawer.classList.remove('open');
  }
});
