// ── DATA: semua FAQ ──
const allFaqs = document.querySelectorAll('.faq-item');
const allGroups = document.querySelectorAll('.faq-group');

// ── Scroll progress + back-to-top ──
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
  document.getElementById('scroll-bar').style.width = (p * 100) + '%';
  const btt = document.getElementById('btt');
  btt.classList.toggle('show', window.scrollY > 400);
});

// ── Reveal on scroll ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.07 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── FAQ toggle ──
function toggleFaq(btn) {
  const body = btn.nextElementSibling;
  const isOpen = body.classList.contains('open');
  // Close all in same container
  btn.closest('.bg-white, [style*="background:white"]')?.querySelectorAll('.faq-body').forEach(b => {
    b.classList.remove('open');
    b.previousElementSibling.classList.remove('open');
  });
  if (!isOpen) { body.classList.add('open'); btn.classList.add('open'); }
}

// ── Category filter ──
function filterByCategory(cat) {
  // Update pills
  document.querySelectorAll('.cat-pill').forEach(p => {
    const active = p.dataset.cat === cat;
    p.classList.toggle('active', active);
    // Update background card
    p.style.background = active ? '#353232' : 'white';

    const icon = p.querySelector('.cat-icon');
    if (icon) {
      icon.style.background = active ? 'rgba(255,255,255,.15)' : '#F6F6F6';
      icon.querySelector('span').style.color = active ? 'white' : '#353232';
    }
    const heading = p.querySelector('h3');
    if (heading) heading.style.color = active ? 'white' : '#353232';
    const para = p.querySelector('p');
    if (para) para.style.color = active ? 'rgba(255,255,255,.6)' : '#797979';
  });

  // Show/hide groups
  allGroups.forEach(g => {
    const show = cat === 'semua' || g.dataset.group === cat;
    g.style.display = show ? '' : 'none';
  });

  // Update heading
  const labels = {
    semua: 'Pertanyaan yang Sering Diajukan',
    akun: 'Akun & Profil',
    membaca: 'Membaca & Reader',
    koleksi: 'Koleksi & Favorit',
    teknis: 'Masalah Teknis',
    privasi: 'Privasi & Keamanan'
  };
  document.getElementById('faq-heading').textContent = labels[cat] || 'Pertanyaan';

  clearSearch();
  document.getElementById('faq-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Search ──
let searchTimeout;
function handleSearch(val) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => doSearch(val), 200);
  document.getElementById('clear-btn').style.display = val ? '' : 'none';
}

function doSearch(val) {
  const q = val.trim().toLowerCase();
  let visibleCount = 0;

  // Reset all groups visible
  allGroups.forEach(g => g.style.display = '');

  if (!q) {
    allFaqs.forEach(f => f.style.display = '');
    // Restore question text (remove marks)
    allFaqs.forEach(f => {
      const btn = f.querySelector('.faq-btn span:first-child');
      btn.innerHTML = btn.textContent;
    });
    document.getElementById('no-results').style.display = 'none';
    document.getElementById('faq-count').textContent = 'Menampilkan semua';
    return;
  }

  allFaqs.forEach(f => {
    const tags = f.dataset.tags || '';
    const btnSpan = f.querySelector('.faq-btn span:first-child');
    const text = btnSpan.textContent.toLowerCase();
    const bodyText = f.querySelector('.faq-body')?.textContent.toLowerCase() || '';
    const match = text.includes(q) || tags.includes(q) || bodyText.includes(q);

    f.style.display = match ? '' : 'none';
    if (match) {
      visibleCount++;
      // Highlight
      const raw = btnSpan.textContent;
      const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
      btnSpan.innerHTML = raw.replace(re, '<mark>$1</mark>');
    } else {
      btnSpan.innerHTML = btnSpan.textContent;
    }
  });

  // Hide empty groups
  allGroups.forEach(g => {
    const hasVisible = [...g.querySelectorAll('.faq-item')].some(f => f.style.display !== 'none');
    g.style.display = hasVisible ? '' : 'none';
  });

  document.getElementById('no-results').style.display = visibleCount === 0 ? 'block' : 'none';
  document.getElementById('faq-count').textContent = visibleCount + ' hasil ditemukan';

  // Scroll to FAQ section
  if (visibleCount > 0) {
    document.getElementById('faq-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function clearSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('clear-btn').style.display = 'none';
  doSearch('');
}

function setSearch(val) {
  document.getElementById('search-input').value = val;
  document.getElementById('clear-btn').style.display = 'none';
  doSearch(val);
  document.getElementById('faq-section').scrollIntoView({ behavior: 'smooth' });
}

// ── Report modal ──
function openReportForm() {
  const m = document.getElementById('report-modal');
  m.style.display = 'flex';
  setTimeout(() => m.style.display = 'flex', 10);
}
function closeReportForm() {
  document.getElementById('report-modal').style.display = 'none';
}
function submitReport() {
  const type = document.getElementById('report-type').value;
  const email = document.getElementById('report-email').value.trim();
  const desc = document.getElementById('report-desc').value.trim();
  if (!type) { showToast('Pilih jenis laporan terlebih dahulu', 'warning'); return; }
  if (!email || !email.includes('@')) { showToast('Masukkan email yang valid', 'warning'); return; }
  if (!desc) { showToast('Deskripsikan masalah Anda', 'warning'); return; }
  closeReportForm();
  showToast('Laporan terkirim! Kami akan merespons segera.', 'check_circle');
  // Reset
  document.getElementById('report-type').value = '';
  document.getElementById('report-email').value = '';
  document.getElementById('report-desc').value = '';
}
// Close modal on backdrop click
document.getElementById('report-modal').addEventListener('click', function(e) {
  if (e.target === this) closeReportForm();
});

// ── Toast ──
let toastTimer;
function showToast(msg, icon='check_circle') {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  document.getElementById('toast-icon').textContent = icon;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}
