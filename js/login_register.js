// ===== LOGIN & REGISTER =====
const SESSION_KEY = 'wlibra_active_session';

function saveActiveSession() {
  if (typeof currentUser === 'undefined' || !currentUser) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, currentUser.email);
}

function restoreActiveSession() {
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return false;
  const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
  const found = accounts.find(a => a.email === email);
  if (!found) {
    localStorage.removeItem(SESSION_KEY);
    return false;
  }
  const userData = JSON.parse(localStorage.getItem(`userdata_${found.email}`) || 'null');
  currentUser = {
    nama: found.nama,
    email: found.email,
    riwayat: userData ? (userData.riwayat || []) : [],
    aktivitas: userData ? (userData.aktivitas || []) : [],
    jamBaca: userData ? (userData.jamBaca || 0) : 0
  };
  favorites = userData ? (userData.favorites || []) : [];
  updateNavbar();
  if (typeof updateDashboardUser === 'function') updateDashboardUser();
  return true;
}

// ===== MODAL =====
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  document.querySelectorAll('.auth-page.open').forEach(m => { if (m.id !== id) m.classList.remove('open','flip'); });
  el.classList.add('open');
  el.classList.remove('flip');
  if (el.classList.contains('auth-page')) {
    document.body.style.overflow = 'hidden';
    const err = el.querySelector('.auth-error'); if (err) err.textContent = '';
    const first = el.querySelector('input'); if (first) setTimeout(() => first.focus({preventScroll:true}), 60);
  }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open','flip');
  if (!document.querySelector('.auth-page.open')) document.body.style.overflow = '';
}
function switchModal(from, to) {
  const fromEl = document.getElementById(from);
  const toEl = document.getElementById(to);
  if (fromEl) fromEl.classList.remove('open','flip');
  if (toEl) {
    toEl.classList.add('open','flip');
    document.body.style.overflow = 'hidden';
    const err = toEl.querySelector('.auth-error'); if (err) err.textContent = '';
    const first = toEl.querySelector('input'); if (first) setTimeout(() => first.focus({preventScroll:true}), 80);
  }
}
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  const icon = btn.querySelector('.material-symbols-outlined');
  if (icon) icon.textContent = show ? 'visibility' : 'visibility_off';
  btn.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
}
function showAuthError(id, msg, inputId) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
  if (inputId) {
    const inp = document.getElementById(inputId);
    if (inp) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); inp.focus({preventScroll:true}); }
  }
}
function clearAuthError(id){ const el=document.getElementById(id); if(el) el.textContent=''; }
function handleLogin() {
  const emailEl = document.getElementById('login-email');
  const passEl = document.getElementById('login-password');
  const email = emailEl ? emailEl.value.trim() : '';
  const pass = passEl ? passEl.value : '';
  clearAuthError('login-error');
  if (!email || !email.includes('@')) { showAuthError('login-error','Masukkan email yang valid.','login-email'); showToast('Masukkan email yang valid', 'warning'); return; }
  if (!pass) { showAuthError('login-error','Masukkan kata sandi.','login-password'); showToast('Masukkan kata sandi', 'warning'); return; }

  const registeredAccounts = JSON.parse(localStorage.getItem('accounts') || '[]');
  const found = registeredAccounts.find(a => a.email === email);
  if (!found) {
    showAuthError('login-error','Email belum terdaftar. Silakan daftar terlebih dahulu.','login-email');
    showToast('Akun tidak ditemukan. Silakan daftar terlebih dahulu', 'person_off'); return;
  }
  if (found.password !== pass) {
    showAuthError('login-error','Kata sandi salah. Coba lagi.','login-password');
    showToast('Kata sandi salah', 'lock'); return;
  }

  const userData = JSON.parse(localStorage.getItem(`userdata_${found.email}`) || 'null');
  currentUser = {
    nama: found.nama,
    email: found.email,
    riwayat: userData ? userData.riwayat : [],
    aktivitas: userData ? userData.aktivitas : [],
    jamBaca: userData ? userData.jamBaca : 0
  };
  favorites = userData ? (userData.favorites || []) : [];
  saveActiveSession();
  if (emailEl) emailEl.value = '';
  if (passEl) passEl.value = '';
  closeModal('login-modal');
  updateNavbar();
  goTo('dashboard');
  showToast(`Selamat datang, ${currentUser.nama.split(' ')[0]}!`, 'check_circle');
}

function handleRegister() {
  const namaEl = document.getElementById('register-name');
  const emailEl = document.getElementById('register-email');
  const passEl = document.getElementById('register-password');
  const nama = namaEl ? namaEl.value.trim() : '';
  const email = emailEl ? emailEl.value.trim() : '';
  const pass = passEl ? passEl.value : '';
  clearAuthError('register-error');
  if (!nama) { showAuthError('register-error','Nama lengkap tidak boleh kosong.','register-name'); showToast('Nama tidak boleh kosong', 'warning'); return; }
  if (!email || !email.includes('@')) { showAuthError('register-error','Masukkan email yang valid.','register-email'); showToast('Email tidak valid', 'warning'); return; }
  if (pass.length < 8) { showAuthError('register-error','Kata sandi minimal 8 karakter.','register-password'); showToast('Kata sandi minimal 8 karakter', 'warning'); return; }

  const registeredAccounts = JSON.parse(localStorage.getItem('accounts') || '[]');
  if (registeredAccounts.find(a => a.email === email)) {
    showAuthError('register-error','Email sudah terdaftar. Silakan masuk.','register-email');
    showToast('Email sudah terdaftar. Silakan masuk', 'error'); return;
  }
  registeredAccounts.push({ nama, email, password: pass });
  localStorage.setItem('accounts', JSON.stringify(registeredAccounts));

  currentUser = { nama, email, riwayat: [], aktivitas: [], jamBaca: 0 };
  favorites = [];
  saveActiveSession();
  if (namaEl) namaEl.value = '';
  if (emailEl) emailEl.value = '';
  if (passEl) passEl.value = '';
  closeModal('register-modal');
  updateNavbar();
  goTo('dashboard');
  showToast(`Akun berhasil dibuat! Selamat datang, ${nama.split(' ')[0]}`, 'check_circle');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', restoreActiveSession);
} else {
  restoreActiveSession();
}
