// ===== RESPONSIVE HELPER FUNCTIONS =====
function toggleMobileMenu(id) {
  const menu = document.getElementById(id || 'mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}
function closeMobileMenu(id) {
  const menu = document.getElementById(id || 'mobile-menu');
  if (menu) menu.classList.add('hidden');
}
function toggleKatalogFilter() {
  const drawer = document.getElementById('katalog-filter-drawer');
  if (drawer) drawer.classList.toggle('hidden');
}

// ===== DATA =====
const books = [
  { id:'lentera',    title:'Lentera di Ujung Malam',       author:'Wilbert', genre:'Fiksi',      rating:4.9, reviews:12400, tahun:2023, bahasa:'Indonesia', halaman:312, desc:'Kisah seorang pemuda yang menemukan cahaya di tengah kegelapan kota asing. Perjalanan yang menyentuh hati tentang harapan, keberanian, dan arti sebuah rumah.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%2306101F%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g1%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2240%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FFF3C4%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%2240%25%22%20stop-color%3D%22%23F0A500%22%20stop-opacity%3D%220.4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2306101F%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22url%28%23g1%29%22%2F%3E%3Ccircle%20cx%3D%2240%22%20cy%3D%2255%22%20r%3D%221.5%22%20fill%3D%22white%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%2285%22%20cy%3D%2228%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22195%22%20cy%3D%2248%22%20r%3D%222%22%20fill%3D%22white%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%2275%22%20r%3D%221.5%22%20fill%3D%22white%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2218%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22125%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%22118%22%20r%3D%221.5%22%20fill%3D%22white%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22168%22%20cy%3D%2238%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22285%22%20cy%3D%2255%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2293%22%20x2%3D%22150%22%20y2%3D%22141%22%20stroke%3D%22%23CCBBAA%22%20stroke-width%3D%221.5%22%2F%3E%3Crect%20x%3D%22135%22%20y%3D%22141%22%20width%3D%2230%22%20height%3D%2238%22%20rx%3D%223%22%20fill%3D%22%23D4A020%22%20stroke%3D%22%23CCBBAA%22%20stroke-width%3D%221%22%2F%3E%3Crect%20x%3D%22137%22%20y%3D%22144%22%20width%3D%2226%22%20height%3D%2229%22%20rx%3D%222%22%20fill%3D%22%23FFF3C4%22%20opacity%3D%220.75%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22153%22%20r%3D%2210%22%20fill%3D%22%23F0A500%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%22179%22%20width%3D%2220%22%20height%3D%228%22%20rx%3D%223%22%20fill%3D%22%23B8881A%22%2F%3E%3Cellipse%20cx%3D%2282%22%20cy%3D%22318%22%20rx%3D%2242%22%20ry%3D%2220%22%20fill%3D%22%230A1820%22%20opacity%3D%220.7%22%2F%3E%3Cellipse%20cx%3D%22212%22%20cy%3D%22338%22%20rx%3D%2258%22%20ry%3D%2224%22%20fill%3D%22%230A1820%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23060E1A%22%2F%3E%3Cline%20x1%3D%2228%22%20y1%3D%22306%22%20x2%3D%22272%22%20y2%3D%22306%22%20stroke%3D%22%234A3A18%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22338%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFF3C4%22%3ELentera%20di%20Ujung%20Malam%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23F0A500%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%236A5820%22%20font-style%3D%22italic%22%3Efiksi%20-%20sastra%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'garis',      title:'Garis Waktu Peradaban',         author:'Wilbert', genre:'Sejarah',    rating:4.9, reviews:9100,  tahun:2022, bahasa:'Indonesia', halaman:480, desc:'Eksplorasi mendalam perjalanan peradaban manusia dari masa ke masa, ditelusuri dengan narasi yang menawan dan analisis yang tajam.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A0A2E%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%2275%22%20x2%3D%22300%22%20y2%3D%2275%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22135%22%20x2%3D%22300%22%20y2%3D%22135%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22195%22%20x2%3D%22300%22%20y2%3D%22195%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22255%22%20x2%3D%22300%22%20y2%3D%22255%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%2275%22%20r%3D%229%22%20fill%3D%22%239A6AC0%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%22145%22%20cy%3D%22135%22%20r%3D%227%22%20fill%3D%22%237A4AB0%22%20opacity%3D%220.75%22%2F%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%2275%22%20r%3D%2211%22%20fill%3D%22%23BA8AD0%22%20opacity%3D%220.65%22%2F%3E%3Ccircle%20cx%3D%2295%22%20cy%3D%22195%22%20r%3D%228%22%20fill%3D%22%238A5AB0%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%22205%22%20cy%3D%22195%22%20r%3D%2210%22%20fill%3D%22%23AA7AC0%22%20opacity%3D%220.75%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%22255%22%20r%3D%226%22%20fill%3D%22%236A3A90%22%20opacity%3D%220.65%22%2F%3E%3Ccircle%20cx%3D%22255%22%20cy%3D%22255%22%20r%3D%229%22%20fill%3D%22%239A6AC0%22%20opacity%3D%220.8%22%2F%3E%3Cline%20x1%3D%2255%22%20y1%3D%2275%22%20x2%3D%22145%22%20y2%3D%22135%22%20stroke%3D%22%237A5AA0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22145%22%20y1%3D%22135%22%20x2%3D%2295%22%20y2%3D%22195%22%20stroke%3D%22%237A5AA0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%2295%22%20y1%3D%22195%22%20x2%3D%22205%22%20y2%3D%22195%22%20stroke%3D%22%239A6AC0%22%20stroke-width%3D%221.5%22%2F%3E%3Cline%20x1%3D%22205%22%20y1%3D%22195%22%20x2%3D%22255%22%20y2%3D%22255%22%20stroke%3D%22%237A5AA0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22225%22%20y1%3D%2275%22%20x2%3D%22205%22%20y2%3D%22195%22%20stroke%3D%22%236A4A90%22%20stroke-width%3D%220.9%22%20stroke-dasharray%3D%224%2C3%22%2F%3E%3Cline%20x1%3D%22145%22%20y1%3D%22135%22%20x2%3D%22225%22%20y2%3D%2275%22%20stroke%3D%22%235A3A80%22%20stroke-width%3D%220.7%22%20stroke-dasharray%3D%223%2C4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230E0618%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0A0E0%22%3EGaris%20Waktu%20Peradaban%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%237A5AA0%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22380%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%234A2A60%22%20font-style%3D%22italic%22%3Esejarah%20peradaban%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'tenang',     title:'Ketenangan di Era Bising',      author:'Wilbert', genre:'Psikologi',  rating:4.7, reviews:5200,  tahun:2023, bahasa:'Indonesia', halaman:256, desc:'Panduan menemukan kedamaian jiwa di tengah modernitas yang serba cepat. Teknik-teknik praktis berbasis riset untuk mengelola pikiran dan emosi.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23E8F4F0%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22300%22%20height%3D%22205%22%20fill%3D%22%23C5E8DE%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22212%22%20rx%3D%22145%22%20ry%3D%2258%22%20fill%3D%22%23A8D8CB%22%20opacity%3D%220.5%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22206%22%20rx%3D%22115%22%20ry%3D%2240%22%20fill%3D%22%237EC8B5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22204%22%20x2%3D%22300%22%20y2%3D%22204%22%20stroke%3D%22%235BB5A0%22%20stroke-width%3D%221.5%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22216%22%20x2%3D%22300%22%20y2%3D%22216%22%20stroke%3D%22%235BB5A0%22%20stroke-width%3D%221%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%2272%22%20cy%3D%22128%22%20rx%3D%2220%22%20ry%3D%2258%22%20fill%3D%22%23B8DDCF%22%20opacity%3D%220.5%22%2F%3E%3Cellipse%20cx%3D%22228%22%20cy%3D%22148%22%20rx%3D%2216%22%20ry%3D%2248%22%20fill%3D%22%23B8DDCF%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22118%22%20r%3D%2240%22%20fill%3D%22white%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22118%22%20r%3D%2228%22%20fill%3D%22white%22%20opacity%3D%220.4%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22126%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2224%22%20fill%3D%22%231D6B5A%22%3E%26%2324687%3B%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23F0FAF7%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%237EC8B5%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22335%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%230D4A3A%22%3EKetenangan%20di%20Era%20Bising%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22356%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%232D8A74%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%233A9A80%22%20font-style%3D%22italic%22%3Emindfulness%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'logika',     title:'Logika & Paradoks',             author:'Wilbert', genre:'Filsafat',   rating:4.6, reviews:3800,  tahun:2021, bahasa:'Indonesia', halaman:344, desc:'Eksplorasi paradoks intelektual yang menantang batas nalar. Perjalanan filosofis yang membuka perspektif baru tentang cara berpikir dan bernalar.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A1A2E%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2232%22%20x2%3D%22150%22%20y2%3D%22272%22%20stroke%3D%22%234A4A8A%22%20stroke-width%3D%220.5%22%20stroke-dasharray%3D%224%2C4%22%2F%3E%3Cline%20x1%3D%2232%22%20y1%3D%22152%22%20x2%3D%22268%22%20y2%3D%22152%22%20stroke%3D%22%234A4A8A%22%20stroke-width%3D%220.5%22%20stroke-dasharray%3D%224%2C4%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2285%22%20fill%3D%22none%22%20stroke%3D%22%236060B0%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2258%22%20fill%3D%22none%22%20stroke%3D%22%235050A0%22%20stroke-width%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%23404080%22%20stroke-width%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%229%22%20fill%3D%22%236060B0%22%2F%3E%3Cpath%20d%3D%22M150%2067%20L232%20207%20L68%20207%20Z%22%20fill%3D%22none%22%20stroke%3D%22%239090D0%22%20stroke-width%3D%221.3%22%2F%3E%3Cpath%20d%3D%22M150%20237%20L68%2097%20L232%2097%20Z%22%20fill%3D%22none%22%20stroke%3D%22%237070C0%22%20stroke-width%3D%220.8%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%2292%22%20text-anchor%3D%22middle%22%20font-family%3D%22monospace%22%20font-size%3D%2212%22%20fill%3D%22%239090D0%22%3E%26%238704%3Bx%20%26%238707%3By%3C%2Ftext%3E%3Ctext%20x%3D%22232%22%20y%3D%22162%22%20text-anchor%3D%22start%22%20font-family%3D%22monospace%22%20font-size%3D%2210%22%20fill%3D%22%237070B0%22%3E%26%23172%3BP%26%238594%3BQ%3C%2Ftext%3E%3Ctext%20x%3D%2245%22%20y%3D%22215%22%20text-anchor%3D%22start%22%20font-family%3D%22monospace%22%20font-size%3D%2210%22%20fill%3D%22%237070B0%22%3EP%26%238743%3BQ%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22254%22%20text-anchor%3D%22middle%22%20font-family%3D%22monospace%22%20font-size%3D%2218%22%20fill%3D%22%239090D0%22%3E%26%238734%3B%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%2312122A%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%235050A0%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22335%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0C0FF%22%3ELogika%20%26amp%3B%20Paradoks%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%237070B0%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22380%22%20text-anchor%3D%22middle%22%20font-family%3D%22monospace%22%20font-size%3D%229%22%20fill%3D%22%235050A0%22%3E%26%238756%3B%20%26%238757%3B%20%26%238853%3B%20%26%238855%3B%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'arsitektur', title:'Arsitektur Informasi Digital',  author:'Wilbert', genre:'Teknologi',  rating:4.8, reviews:2400,  tahun:2024, bahasa:'Indonesia', halaman:398, desc:'Panduan komprehensif tentang bagaimana informasi digital dirancang dan diorganisasi. Buku wajib bagi para profesional teknologi dan desain informasi.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23EEF2F8%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%2245%22%20width%3D%22250%22%20height%3D%2226%22%20rx%3D%224%22%20fill%3D%22%23D0DBF0%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%2278%22%20width%3D%22190%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%23E0E8F5%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%22102%22%20width%3D%22220%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%23E0E8F5%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%22126%22%20width%3D%22160%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%23E0E8F5%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%22154%22%20width%3D%22210%22%20height%3D%2222%22%20rx%3D%223%22%20fill%3D%22%23C8D8F0%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%22182%22%20width%3D%2285%22%20height%3D%2215%22%20rx%3D%222%22%20fill%3D%22%23D8E5F5%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%22182%22%20width%3D%2285%22%20height%3D%2215%22%20rx%3D%222%22%20fill%3D%22%23D8E5F5%22%2F%3E%3Crect%20x%3D%2275%22%20y%3D%22204%22%20width%3D%2265%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23E5EEFA%22%2F%3E%3Crect%20x%3D%2275%22%20y%3D%22223%22%20width%3D%2265%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23E5EEFA%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%22204%22%20width%3D%2265%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23E5EEFA%22%2F%3E%3Cline%20x1%3D%22107%22%20y1%3D%22197%22%20x2%3D%22107%22%20y2%3D%22204%22%20stroke%3D%22%239AAED0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22200%22%20y1%3D%22197%22%20x2%3D%22200%22%20y2%3D%22204%22%20stroke%3D%22%239AAED0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22107%22%20y1%3D%22215%22%20x2%3D%22107%22%20y2%3D%22223%22%20stroke%3D%22%239AAED0%22%20stroke-width%3D%221.2%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%22248%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%233B5BA5%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%2293%22%20y%3D%22248%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%234A7AC5%22%20opacity%3D%220.75%22%2F%3E%3Crect%20x%3D%22161%22%20y%3D%22248%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%235A9AE5%22%20opacity%3D%220.65%22%2F%3E%3Crect%20x%3D%22229%22%20y%3D%22248%22%20width%3D%2246%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%237ABAF5%22%20opacity%3D%220.55%22%2F%3E%3Ctext%20x%3D%2255%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3ENav%3C%2Ftext%3E%3Ctext%20x%3D%22123%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3EContent%3C%2Ftext%3E%3Ctext%20x%3D%22191%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3ESearch%3C%2Ftext%3E%3Ctext%20x%3D%22252%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3EMeta%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231E3A7A%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%233A5A9A%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22333%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0D0F0%22%3EArsitektur%20Informasi%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22352%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0D0F0%22%3EDigital%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%237090C0%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'bayang',     title:'Bayang Terakhir',               author:'Wilbert', genre:'Fiksi',      rating:4.5, reviews:2900,  tahun:2022, bahasa:'Indonesia', halaman:288, desc:'Thriller psikologis yang menegangkan tentang seorang detektif yang mengejar bayangan masa lalunya sendiri. Penuh kejutan dan alur yang tak mudah ditebak.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231C1410%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22148%22%20height%3D%22400%22%20fill%3D%22%23111010%22%2F%3E%3Cellipse%20cx%3D%22165%22%20cy%3D%22178%22%20rx%3D%2294%22%20ry%3D%22124%22%20fill%3D%22%232A1F15%22%20opacity%3D%220.7%22%2F%3E%3Cellipse%20cx%3D%22158%22%20cy%3D%22172%22%20rx%3D%2264%22%20ry%3D%2288%22%20fill%3D%22%233A2A1A%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%22105%22%20y%3D%2286%22%20width%3D%2266%22%20height%3D%228%22%20rx%3D%223%22%20fill%3D%22%231A1410%22%2F%3E%3Crect%20x%3D%22115%22%20y%3D%2288%22%20width%3D%2246%22%20height%3D%2290%22%20rx%3D%222%22%20fill%3D%22%231A1410%22%2F%3E%3Cellipse%20cx%3D%22138%22%20cy%3D%2297%22%20rx%3D%2221%22%20ry%3D%2225%22%20fill%3D%22%231A1410%22%2F%3E%3Cellipse%20cx%3D%22138%22%20cy%3D%2291%22%20rx%3D%2216%22%20ry%3D%2218%22%20fill%3D%22%23232018%22%2F%3E%3Cellipse%20cx%3D%22131%22%20cy%3D%2289%22%20rx%3D%225%22%20ry%3D%227%22%20fill%3D%22%234A3A2A%22%20opacity%3D%220.8%22%2F%3E%3Cellipse%20cx%3D%22145%22%20cy%3D%2289%22%20rx%3D%225%22%20ry%3D%227%22%20fill%3D%22%234A3A2A%22%20opacity%3D%220.8%22%2F%3E%3Cellipse%20cx%3D%22131%22%20cy%3D%2289%22%20rx%3D%222.5%22%20ry%3D%223.5%22%20fill%3D%22%231A1410%22%2F%3E%3Cellipse%20cx%3D%22145%22%20cy%3D%2289%22%20rx%3D%222.5%22%20ry%3D%223.5%22%20fill%3D%22%231A1410%22%2F%3E%3Cpath%20d%3D%22M42%20148%20Q78%20161%20102%20153%20Q124%20146%20134%20157%22%20fill%3D%22none%22%20stroke%3D%22%232A2018%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M42%20167%20Q78%20180%20102%20172%20Q124%20165%20134%20176%22%20fill%3D%22none%22%20stroke%3D%22%23241E14%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23100C08%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%236A4A28%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22337%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%23D4B896%22%3EBayang%20Terakhir%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238A6A50%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%235A3A20%22%20font-style%3D%22italic%22%3Ethriller%20psikologis%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'terang',     title:'Melihat Terang',                author:'Wilbert', genre:'Filsafat',   rating:4.7, reviews:1800,  tahun:2023, bahasa:'Indonesia', halaman:210, desc:'Refleksi mendalam tentang pencarian cahaya dalam kegelapan filosofis. Sebuah perjalanan berpikir yang jernih, penuh kebijaksanaan dan kejernihan jiwa.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23FFFBF0%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2272%22%20fill%3D%22%23FFF5D0%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2250%22%20fill%3D%22%23FFE88A%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2232%22%20fill%3D%22%23FFD740%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2216%22%20fill%3D%22%23FFC000%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2252%22%20x2%3D%22150%22%20y2%3D%2270%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22230%22%20x2%3D%22150%22%20y2%3D%22248%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2252%22%20y1%3D%22150%22%20x2%3D%2270%22%20y2%3D%22150%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22230%22%20y1%3D%22150%22%20x2%3D%22248%22%20y2%3D%22150%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%2278%22%20x2%3D%2292%22%20y2%3D%2290%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22208%22%20y1%3D%22208%22%20x2%3D%22220%22%20y2%3D%22220%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22220%22%20y1%3D%2278%22%20x2%3D%22208%22%20y2%3D%2290%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22220%22%20x2%3D%2292%22%20y2%3D%22208%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A1200%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%236A5010%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22337%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2220%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFD740%22%3EMelihat%20Terang%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238A7030%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%235A4010%22%20font-style%3D%22italic%22%3Efilsafat%20%26amp%3B%20kebijaksanaan%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'arsip',      title:'Arsip Nusantara',               author:'Wilbert', genre:'Sejarah',    rating:4.6, reviews:1200,  tahun:2020, bahasa:'Indonesia', halaman:520, desc:'Kompilasi arsip sejarah Nusantara yang langka dan berharga. Dokumen-dokumen bersejarah dihadirkan dengan analisis yang mendalam dan terperinci.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%232C1E05%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22155%22%20rx%3D%22108%22%20ry%3D%22108%22%20fill%3D%22%235C3D0A%22%20opacity%3D%220.28%22%2F%3E%3Cpath%20d%3D%22M55%20116%20Q78%2072%20150%2065%20Q222%2072%20245%20116%20L245%20284%20Q202%20305%20150%20310%20Q98%20305%2055%20284%20Z%22%20fill%3D%22%238B6520%22%20opacity%3D%220.28%22%2F%3E%3Cpath%20d%3D%22M75%20126%20Q150%2090%20225%20126%20L225%20275%20Q150%20290%2075%20275%20Z%22%20fill%3D%22%23A07830%22%20opacity%3D%220.22%22%2F%3E%3Cpath%20d%3D%22M75%20198%20Q88%20191%20101%20198%20Q114%20205%20127%20198%20Q140%20191%20153%20198%20Q166%20205%20179%20198%20Q192%20191%20205%20198%20Q218%20205%20225%20198%22%20fill%3D%22none%22%20stroke%3D%22%23A07830%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M75%20218%20Q88%20211%20101%20218%20Q114%20225%20127%20218%20Q140%20211%20153%20218%20Q166%20225%20179%20218%20Q192%20211%20205%20218%20Q218%20225%20225%20218%22%20fill%3D%22none%22%20stroke%3D%22%23A07830%22%20stroke-width%3D%220.9%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M75%20238%20Q88%20231%20101%20238%20Q114%20245%20127%20238%20Q140%20231%20153%20238%20Q166%20245%20179%20238%20Q192%20231%20205%20238%20Q218%20245%20225%20238%22%20fill%3D%22none%22%20stroke%3D%22%23A07830%22%20stroke-width%3D%220.7%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%22250%22%20r%3D%225%22%20fill%3D%22%23C89840%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22255%22%20r%3D%226%22%20fill%3D%22%23C89840%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%22250%22%20r%3D%225%22%20fill%3D%22%23C89840%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A0E00%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238B6520%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22337%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%23C89840%22%3EArsip%20Nusantara%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238B6520%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%236A4810%22%20font-style%3D%22italic%22%3Esejarah%20%26amp%3B%20warisan%20budaya%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'ruang',      title:'Ruang di Antara Kata',          author:'Wilbert', genre:'Fiksi',      rating:4.8, reviews:4100,  tahun:2024, bahasa:'Indonesia', halaman:276, desc:'Novel puitis tentang seorang penyair yang kehilangan kata-kata dan harus belajar berbicara kembali melalui keheningan. Kisah tentang cinta, kehilangan, dan kreativitas.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A2830%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22150%22%20rx%3D%2280%22%20ry%3D%2280%22%20fill%3D%22%232A4050%22%20opacity%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22165%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2270%22%20fill%3D%22%235A8AAA%22%20opacity%3D%220.4%22%3E%26%238220%3B%26%238221%3B%3C%2Ftext%3E%3Cline%20x1%3D%2260%22%20y1%3D%22195%22%20x2%3D%22240%22%20y2%3D%22195%22%20stroke%3D%22%234A7A90%22%20stroke-width%3D%220.8%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22210%22%20x2%3D%22220%22%20y2%3D%22210%22%20stroke%3D%22%234A7A90%22%20stroke-width%3D%220.6%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%22100%22%20y1%3D%22222%22%20x2%3D%22200%22%20y2%3D%22222%22%20stroke%3D%22%234A7A90%22%20stroke-width%3D%220.5%22%20opacity%3D%220.3%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A2830%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238ABCCC%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%238ABCCC%22%3ERuang%20di%20Antara%20Kata%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238ABCCC%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'pulang',     title:'Pulang ke Tanah Asing',         author:'Wilbert', genre:'Fiksi',      rating:4.7, reviews:3300,  tahun:2024, bahasa:'Indonesia', halaman:320, desc:'Kisah seorang diaspora yang kembali ke kampung halaman setelah 20 tahun merantau, hanya untuk menemukan bahwa "rumah" bukan lagi tempat yang ia tinggalkan.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A2010%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22150%22%20rx%3D%2290%22%20ry%3D%2290%22%20fill%3D%22%232A4020%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M110%20170%20L150%20110%20L190%20170%20L175%20170%20L175%20200%20L125%20200%20L125%20170%20Z%22%20fill%3D%22%234A7A50%22%20opacity%3D%220.6%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22105%22%20rx%3D%2215%22%20ry%3D%2215%22%20fill%3D%22%233A6A40%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2260%22%20y1%3D%22205%22%20x2%3D%22240%22%20y2%3D%22205%22%20stroke%3D%22%234A7A50%22%20stroke-width%3D%221%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A2010%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238ABC90%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%238ABC90%22%3EPulang%20ke%20Tanah%20Asing%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238ABC90%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'kode',       title:'Kode di Balik Layar',           author:'Wilbert', genre:'Teknologi',  rating:4.8, reviews:5600,  tahun:2024, bahasa:'Indonesia', halaman:430, desc:'Perjalanan seorang programmer otodidak dari kampung yang membangun startup teknologi pertama di desanya. Memoir inspiratif tentang kode, mimpi, dan kegigihan.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230A1020%22%2F%3E%3Crect%20x%3D%2255%22%20y%3D%2265%22%20width%3D%22190%22%20height%3D%22130%22%20rx%3D%226%22%20fill%3D%22%231A2A40%22%20opacity%3D%220.7%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%2275%22%20width%3D%22170%22%20height%3D%22110%22%20rx%3D%224%22%20fill%3D%22%230A1830%22%2F%3E%3Ctext%20x%3D%2280%22%20y%3D%22100%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%2360CC90%22%3Edef%20solve%28n%29%3A%3C%2Ftext%3E%3Ctext%20x%3D%2290%22%20y%3D%22115%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%2388BBFF%22%3E%20%20if%20n%20%3D%3D%200%3A%3C%2Ftext%3E%3Ctext%20x%3D%22100%22%20y%3D%22130%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%23FFCC60%22%3E%20%20%20%20return%201%3C%2Ftext%3E%3Ctext%20x%3D%2290%22%20y%3D%22145%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%2388BBFF%22%3E%20%20return%20n%20%2A%3C%2Ftext%3E%3Ctext%20x%3D%22100%22%20y%3D%22160%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%23FFCC60%22%3E%20%20%20%20solve%28n-1%29%3C%2Ftext%3E%3Crect%20x%3D%2265%22%20y%3D%2275%22%20width%3D%22170%22%20height%3D%228%22%20rx%3D%222%22%20fill%3D%22%231A2A40%22%2F%3E%3Ccircle%20cx%3D%2276%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23FF6060%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%2288%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23FFCC60%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%2360CC60%22%20opacity%3D%220.8%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230A1020%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%2360A0CC%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%2360A0CC%22%3EKode%20di%20Balik%20Layar%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%2360A0CC%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'laut',       title:'Laut yang Tidak Kita Tahu',     author:'Wilbert', genre:'Sains',      rating:4.6, reviews:2100,  tahun:2023, bahasa:'Indonesia', halaman:360, desc:'Eksplorasi ilmiah dan filosofis tentang samudra—ekosistem terbesar di Bumi yang masih menyimpan lebih banyak misteri daripada luar angkasa.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%2305152A%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22lr%22%20cx%3D%2250%25%22%20cy%3D%2260%25%22%20r%3D%2255%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231A6A9A%22%20stop-opacity%3D%220.6%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2305152A%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22300%22%20height%3D%22295%22%20fill%3D%22url%28%23lr%29%22%2F%3E%3Cellipse%20cx%3D%2280%22%20cy%3D%22220%22%20rx%3D%2230%22%20ry%3D%2212%22%20fill%3D%22%232A7AAA%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22180%22%20cy%3D%22240%22%20rx%3D%2240%22%20ry%3D%2215%22%20fill%3D%22%232A7AAA%22%20opacity%3D%220.25%22%2F%3E%3Cellipse%20cx%3D%22130%22%20cy%3D%22180%22%20rx%3D%2250%22%20ry%3D%2218%22%20fill%3D%22%233A8ABB%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M50%20100%20Q75%2060%20100%2080%20Q130%2095%20150%2070%20Q170%2050%20195%2075%20Q215%2095%20240%2085%20Q255%2078%20270%2090%22%20fill%3D%22none%22%20stroke%3D%22%235AB0D0%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%2305152A%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%235AB0D0%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%235AB0D0%22%3ELaut%20yang%20Tidak%20Kita%20Tahu%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%235AB0D0%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'gelap',      title:'Di Mana Gelap Berhenti',        author:'Wilbert', genre:'Psikologi',  rating:4.9, reviews:7800,  tahun:2025, bahasa:'Indonesia', halaman:298, desc:'Memoar tentang perjalanan melewati depresi dan kembali menemukan alasan untuk hidup. Jujur, berani, dan penuh kasih—buku yang mengubah cara kita memandang kesehatan mental.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23100808%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%2260%22%20width%3D%224%22%20height%3D%22160%22%20rx%3D%222%22%20fill%3D%22%238A5050%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%22125%22%20y%3D%2280%22%20width%3D%224%22%20height%3D%22140%22%20rx%3D%222%22%20fill%3D%22%237A4040%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%2275%22%20width%3D%224%22%20height%3D%22150%22%20rx%3D%222%22%20fill%3D%22%237A4040%22%20opacity%3D%220.4%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22gr%22%20cx%3D%2250%25%22%20cy%3D%2270%25%22%20r%3D%2250%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23D0A080%22%20stop-opacity%3D%220.4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23100808%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22300%22%20height%3D%22295%22%20fill%3D%22url%28%23gr%29%22%2F%3E%3Ccircle%20cx%3D%22142%22%20cy%3D%22218%22%20r%3D%2218%22%20fill%3D%22%23C08888%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22142%22%20cy%3D%22218%22%20r%3D%2210%22%20fill%3D%22%23C08888%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23100808%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23C08888%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23C08888%22%3EDi%20Mana%20Gelap%20Berhenti%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23C08888%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'peta',       title:'Peta yang Tidak Ada',           author:'Wilbert', genre:'Fiksi',      rating:4.7, reviews:3500,  tahun:2025, bahasa:'Indonesia', halaman:340, desc:'Novel petualangan tentang seorang kartografer yang mendapat tugas memetakan wilayah yang secara resmi tidak pernah ada. Antara fiksi, sejarah, dan konspirasi.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A1408%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2255%22%20width%3D%22210%22%20height%3D%22175%22%20rx%3D%223%22%20fill%3D%22%232A2010%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%2245%22%20y1%3D%2295%22%20x2%3D%22255%22%20y2%3D%2295%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2245%22%20y1%3D%22135%22%20x2%3D%22255%22%20y2%3D%22135%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2245%22%20y1%3D%22175%22%20x2%3D%22255%22%20y2%3D%22175%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22105%22%20y1%3D%2255%22%20x2%3D%22105%22%20y2%3D%22230%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22165%22%20y1%3D%2255%22%20x2%3D%22165%22%20y2%3D%22230%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22225%22%20y1%3D%2255%22%20x2%3D%22225%22%20y2%3D%22230%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22128%22%20cy%3D%22115%22%20r%3D%226%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22192%22%20cy%3D%22158%22%20r%3D%228%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%22128%22%20y1%3D%22115%22%20x2%3D%22192%22%20y2%3D%22158%22%20stroke%3D%22%23C8A060%22%20stroke-width%3D%221%22%20stroke-dasharray%3D%224%2C3%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2282%22%20r%3D%225%22%20fill%3D%22none%22%20stroke%3D%22%23C8A060%22%20stroke-width%3D%221.2%22%20opacity%3D%220.6%22%2F%3E%3Ctext%20x%3D%2275%22%20y%3D%2286%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%226%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.8%22%3E%3F%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A1408%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23C8A060%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23C8A060%22%3EPeta%20yang%20Tidak%20Ada%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'detik',      title:'Satu Detik Sebelum Subuh',      author:'Wilbert', genre:'Fiksi',      rating:4.8, reviews:6200,  tahun:2025, bahasa:'Indonesia', halaman:304, desc:'Lima orang yang tidak saling mengenal mengalami momen paling menentukan hidup mereka pada waktu yang sama persis: 04:59 pagi. Novel yang menghubungkan takdir-takdir manusia.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230D1520%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22222%22%20width%3D%22300%22%20height%3D%22178%22%20fill%3D%22%23080F18%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%22240%22%20width%3D%228%22%20height%3D%2260%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2234%22%20y%3D%22255%22%20width%3D%228%22%20height%3D%2245%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2252%22%20y%3D%22235%22%20width%3D%228%22%20height%3D%2265%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2270%22%20y%3D%22248%22%20width%3D%228%22%20height%3D%2252%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22230%22%20width%3D%228%22%20height%3D%2270%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22106%22%20y%3D%22260%22%20width%3D%228%22%20height%3D%2240%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22124%22%20y%3D%22242%22%20width%3D%228%22%20height%3D%2258%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22160%22%20y%3D%22245%22%20width%3D%228%22%20height%3D%2255%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22178%22%20y%3D%22235%22%20width%3D%228%22%20height%3D%2265%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22196%22%20y%3D%22252%22%20width%3D%228%22%20height%3D%2248%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22214%22%20y%3D%22238%22%20width%3D%228%22%20height%3D%2262%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22232%22%20y%3D%22248%22%20width%3D%228%22%20height%3D%2252%22%20fill%3D%22%231A2A3A%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22dw2%22%20cx%3D%2250%25%22%20cy%3D%22100%25%22%20r%3D%2272%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FF6B20%22%20stop-opacity%3D%220.48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230D1520%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%22122%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22url%28%23dw2%29%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22165%22%20text-anchor%3D%22middle%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23E8E0D0%22%20opacity%3D%220.85%22%3E04%3A59%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22190%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238090A0%22%20letter-spacing%3D%223%22%3ESatu%20Detik%20Sebelum%20Subuh%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23060C14%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%231E3050%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22335%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23C8D8F0%22%3ESatu%20Detik%20Sebelum%20Subuh%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%234A6080%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22380%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%233A5070%22%20font-style%3D%22italic%22%3Efiksi%20-%20drama%3C%2Ftext%3E%3C%2Fsvg%3E' },
{ id:'pulau-ingatan', title:'Pulau Ingatan', author:'Wilbert', genre:'Fiksi', rating:4.8, reviews:6700, tahun:2024, bahasa:'Indonesia', halaman:334, penerbit:'Wilbertlabs', desc:'Seorang wanita terdampar di pulau misterius yang dipenuhi kenangan orang-orang yang sudah lupa siapa diri mereka. Kisah tentang identitas, trauma, dan kekuatan untuk melepaskan masa lalu.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230D2137%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2290%22%20r%3D%2248%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.15%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2290%22%20r%3D%2232%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.25%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2290%22%20r%3D%2218%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22162%22%20cy%3D%2282%22%20r%3D%2214%22%20fill%3D%22%230D2137%22%2F%3E%3Cpath%20d%3D%22M0%20220%20Q75%20190%20150%20210%20Q225%20230%20300%20200%20L300%20400%20L0%20400%20Z%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.18%22%2F%3E%3Cpath%20d%3D%22M0%20240%20Q75%20215%20150%20232%20Q225%20250%20300%20225%20L300%20400%20L0%20400%20Z%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.12%22%2F%3E%3Cpath%20d%3D%22M0%20260%20Q75%20238%20150%20255%20Q225%20272%20300%20248%20L300%20400%20L0%20400%20Z%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.08%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22260%22%20rx%3D%2255%22%20ry%3D%2218%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.3%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%22215%22%20width%3D%2220%22%20height%3D%2246%22%20rx%3D%224%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M140%20215%20Q150%20195%20160%20215%20Z%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230D2137%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23E8824A%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFD4A8%22%3EPulau%20Ingatan%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23E8824A%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%23E8824A%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Efiksi%20%C2%B7%20drama%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'nada-sunyi', title:'Nada Sunyi', author:'Wilbert', genre:'Seni', rating:4.7, reviews:3200, tahun:2023, bahasa:'Indonesia', halaman:248, penerbit:'Wilbertlabs', desc:'Seorang pianis tunanetra menemukan cara baru melihat dunia lewat musik. Sebuah roman yang menggetarkan tentang seni, kepekaan, dan keberanian menerima perbedaan.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A1A2E%22%2F%3E%3Crect%20x%3D%2230%22%20y%3D%2260%22%20width%3D%22240%22%20height%3D%22160%22%20rx%3D%228%22%20fill%3D%22%238A6FC8%22%20opacity%3D%220.08%22%2F%3E%3Crect%20x%3D%2238%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%2268%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%2298%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%22128%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%22188%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%22218%22%20y%3D%2268%22%20width%3D%2226%22%20height%3D%22100%22%20rx%3D%223%22%20fill%3D%22white%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%2255%22%20y%3D%2268%22%20width%3D%2218%22%20height%3D%2264%22%20rx%3D%222%22%20fill%3D%22%231A1A2E%22%20opacity%3D%220.9%22%2F%3E%3Crect%20x%3D%2285%22%20y%3D%2268%22%20width%3D%2218%22%20height%3D%2264%22%20rx%3D%222%22%20fill%3D%22%231A1A2E%22%20opacity%3D%220.9%22%2F%3E%3Crect%20x%3D%22145%22%20y%3D%2268%22%20width%3D%2218%22%20height%3D%2264%22%20rx%3D%222%22%20fill%3D%22%231A1A2E%22%20opacity%3D%220.9%22%2F%3E%3Crect%20x%3D%22175%22%20y%3D%2268%22%20width%3D%2218%22%20height%3D%2264%22%20rx%3D%222%22%20fill%3D%22%231A1A2E%22%20opacity%3D%220.9%22%2F%3E%3Crect%20x%3D%22205%22%20y%3D%2268%22%20width%3D%2218%22%20height%3D%2264%22%20rx%3D%222%22%20fill%3D%22%231A1A2E%22%20opacity%3D%220.9%22%2F%3E%3Cpath%20d%3D%22M30%20205%20Q75%20185%20150%20200%20Q225%20215%20270%20195%22%20fill%3D%22none%22%20stroke%3D%22%238A6FC8%22%20stroke-width%3D%222%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M30%20218%20Q75%20200%20150%20214%20Q225%20228%20270%20210%22%20fill%3D%22none%22%20stroke%3D%22%238A6FC8%22%20stroke-width%3D%221.5%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M30%20230%20Q75%20215%20150%20227%20Q225%20239%20270%20224%22%20fill%3D%22none%22%20stroke%3D%22%238A6FC8%22%20stroke-width%3D%221%22%20opacity%3D%220.35%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A1A2E%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238A6FC8%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23D4C0F0%22%3ENada%20Sunyi%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238A6FC8%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%238A6FC8%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Eseni%20%C2%B7%20musik%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'jejak-rempah', title:'Jejak Rempah Dunia', author:'Wilbert', genre:'Sejarah', rating:4.9, reviews:8100, tahun:2022, bahasa:'Indonesia', halaman:456, penerbit:'Wilbertlabs', desc:'Sejarah perdagangan rempah Nusantara yang mengubah peta kekuasaan dunia. Narasi epik tentang bangsa-bangsa yang berlomba menguasai aroma pala, cengkeh, dan lada.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%232C1205%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%22100%22%20fill%3D%22none%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.8%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2275%22%20fill%3D%22none%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.5%22%20opacity%3D%220.25%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2250%22%20fill%3D%22none%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.5%22%20opacity%3D%220.2%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2252%22%20x2%3D%22150%22%20y2%3D%22252%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.6%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%2250%22%20y1%3D%22152%22%20x2%3D%22250%22%20y2%3D%22152%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.6%22%20opacity%3D%220.3%22%2F%3E%3Cline%20x1%3D%2279%22%20y1%3D%2281%22%20x2%3D%22221%22%20y2%3D%22223%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.4%22%20opacity%3D%220.2%22%2F%3E%3Cline%20x1%3D%22221%22%20y1%3D%2281%22%20x2%3D%2279%22%20y2%3D%22223%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.4%22%20opacity%3D%220.2%22%2F%3E%3Cpolygon%20points%3D%22150%2C62%20156%2C148%20150%2C142%20144%2C148%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.9%22%2F%3E%3Cpolygon%20points%3D%22150%2C242%20144%2C156%20150%2C162%20156%2C156%22%20fill%3D%22%232C1205%22%20opacity%3D%220.6%22%2F%3E%3Cpolygon%20points%3D%2260%2C152%20146%2C146%20140%2C152%20146%2C158%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.7%22%2F%3E%3Cpolygon%20points%3D%22240%2C152%20154%2C158%20160%2C152%20154%2C146%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2210%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%225%22%20fill%3D%22%232C1205%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2292%22%20r%3D%223%22%20fill%3D%22%23D4821A%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22152%22%20r%3D%223%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.7%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%2258%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.8%22%3EU%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%232C1205%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23D4821A%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23F5C878%22%3EJejak%20Rempah%20Dunia%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23D4821A%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%23D4821A%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Esejarah%20%C2%B7%20nusantara%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'kota-kabut', title:'Kota di Balik Kabut', author:'Wilbert', genre:'Fiksi', rating:4.6, reviews:4500, tahun:2021, bahasa:'Indonesia', halaman:302, penerbit:'Wilbertlabs', desc:'Di sebuah kota yang selalu diselimuti kabut, hanya mereka yang berani melangkah keluar yang menemukan cahaya sejati. Novel tentang keberanian menghadapi ketidakpastian dan menemukan harapan.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23141E2C%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22120%22%20width%3D%22300%22%20height%3D%22175%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.04%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22150%22%20width%3D%22300%22%20height%3D%22145%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.04%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22180%22%20width%3D%22300%22%20height%3D%22115%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.04%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%22185%22%20width%3D%2230%22%20height%3D%22110%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.25%22%2F%3E%3Crect%20x%3D%2218%22%20y%3D%22170%22%20width%3D%2214%22%20height%3D%2216%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.2%22%2F%3E%3Crect%20x%3D%2250%22%20y%3D%22160%22%20width%3D%2240%22%20height%3D%22135%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.2%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%22148%22%20width%3D%2212%22%20height%3D%2214%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.18%22%2F%3E%3Crect%20x%3D%22100%22%20y%3D%22145%22%20width%3D%2235%22%20height%3D%22150%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.3%22%2F%3E%3Crect%20x%3D%22110%22%20y%3D%22130%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.25%22%2F%3E%3Crect%20x%3D%22145%22%20y%3D%22175%22%20width%3D%2228%22%20height%3D%22120%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.2%22%2F%3E%3Crect%20x%3D%22183%22%20y%3D%22155%22%20width%3D%2245%22%20height%3D%22140%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.28%22%2F%3E%3Crect%20x%3D%22195%22%20y%3D%22140%22%20width%3D%2218%22%20height%3D%2216%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.22%22%2F%3E%3Crect%20x%3D%22238%22%20y%3D%22170%22%20width%3D%2232%22%20height%3D%22125%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.22%22%2F%3E%3Crect%20x%3D%22275%22%20y%3D%22185%22%20width%3D%2225%22%20height%3D%22110%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.2%22%2F%3E%3Crect%20x%3D%2255%22%20y%3D%22192%22%20width%3D%226%22%20height%3D%226%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%2267%22%20y%3D%22180%22%20width%3D%225%22%20height%3D%225%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%22105%22%20y%3D%22165%22%20width%3D%226%22%20height%3D%226%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%22188%22%20y%3D%22175%22%20width%3D%225%22%20height%3D%225%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.45%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%22162%22%20width%3D%225%22%20height%3D%225%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23141E2C%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%2378B8D8%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23C8E8F4%22%3EKota%20di%20Balik%20Kabut%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%2378B8D8%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%2378B8D8%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Efiksi%20%C2%B7%20misteri%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'data-jiwa', title:'Data & Jiwa', author:'Wilbert', genre:'Teknologi', rating:4.8, reviews:5600, tahun:2024, bahasa:'Indonesia', halaman:368, penerbit:'Wilbertlabs', desc:'Eksplorasi filosofis tentang kemanusiaan di era kecerdasan buatan. Apakah data bisa mendefinisikan jiwa? Pertanyaan mendalam tentang privasi, identitas, dan apa yang membuat kita manusia.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23050E1A%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2270%22%20r%3D%228%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22130%22%20r%3D%226%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22130%22%20r%3D%226%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22200%22%20r%3D%225%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22200%22%20r%3D%227%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22200%22%20r%3D%225%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22260%22%20r%3D%226%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%22260%22%20r%3D%226%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2270%22%20x2%3D%2290%22%20y2%3D%22130%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2270%22%20x2%3D%22210%22%20y2%3D%22130%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2290%22%20y1%3D%22130%22%20x2%3D%2260%22%20y2%3D%22200%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%2290%22%20y1%3D%22130%22%20x2%3D%22150%22%20y2%3D%22200%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%22210%22%20y1%3D%22130%22%20x2%3D%22150%22%20y2%3D%22200%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%22210%22%20y1%3D%22130%22%20x2%3D%22240%22%20y2%3D%22200%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%2260%22%20y1%3D%22200%22%20x2%3D%2290%22%20y2%3D%22260%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.35%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22200%22%20x2%3D%2290%22%20y2%3D%22260%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.35%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22200%22%20x2%3D%22210%22%20y2%3D%22260%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.35%22%2F%3E%3Cline%20x1%3D%22240%22%20y1%3D%22200%22%20x2%3D%22210%22%20y2%3D%22260%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%221%22%20opacity%3D%220.35%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2270%22%20r%3D%224%22%20fill%3D%22%23050E1A%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22200%22%20r%3D%223%22%20fill%3D%22%23050E1A%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23050E1A%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%2300C8A8%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%2380EED8%22%3EData%20%26amp%3B%20Jiwa%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%2300C8A8%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%2300C8A8%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Eteknologi%20%C2%B7%20filsafat%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'merah-langit', title:'Merah di Langit Timur', author:'Wilbert', genre:'Sejarah', rating:4.7, reviews:3900, tahun:2020, bahasa:'Indonesia', halaman:512, penerbit:'Wilbertlabs', desc:'Kisah para pejuang kemerdekaan yang terlupakan sejarah. Novel sejarah yang menghadirkan suara-suara yang diam dari masa revolusi, penuh pengorbanan dan kepahlawanan tanpa nama.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A0806%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22sun_ml%22%20cx%3D%2250%25%22%20cy%3D%2260%25%22%20r%3D%2250%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23E84020%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%2250%25%22%20stop-color%3D%22%23E84020%22%20stop-opacity%3D%220.3%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231A0806%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22url%28%23sun_ml%29%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22175%22%20r%3D%2255%22%20fill%3D%22%23E84020%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22175%22%20r%3D%2238%22%20fill%3D%22%23E84020%22%20opacity%3D%220.9%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2260%22%20x2%3D%22150%22%20y2%3D%2295%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22255%22%20x2%3D%22150%22%20y2%3D%22290%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%2235%22%20y1%3D%22175%22%20x2%3D%2270%22%20y2%3D%22175%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%22230%22%20y1%3D%22175%22%20x2%3D%22265%22%20y2%3D%22175%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%2276%22%20y1%3D%22101%22%20x2%3D%22101%22%20y2%3D%22126%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%22199%22%20y1%3D%22224%22%20x2%3D%22224%22%20y2%3D%22249%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%22224%22%20y1%3D%22101%22%20x2%3D%22199%22%20y2%3D%22126%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%2276%22%20y1%3D%22249%22%20x2%3D%22101%22%20y2%3D%22224%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A0806%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23E84020%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFA080%22%3EMerah%20di%20Langit%20Timur%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23E84020%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%23E84020%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Esejarah%20%C2%B7%20revolusi%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'rumus-bahagia', title:'Rumus Kebahagiaan', author:'Wilbert', genre:'Psikologi', rating:4.5, reviews:7200, tahun:2023, bahasa:'Indonesia', halaman:228, penerbit:'Wilbertlabs', desc:'Panduan ilmiah menemukan kebahagiaan sejati berbasis penelitian psikologi positif terkini. Ditulis dengan hangat dan mudah dipahami, buku ini menjadi teman perjalanan menuju kehidupan bermakna.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230A1A08%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22270%22%20x2%3D%22150%22%20y2%3D%2280%22%20stroke%3D%22%2360C840%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.8%22%2F%3E%3Cpath%20d%3D%22M150%20180%20Q110%20155%20100%20120%20Q140%20110%20160%20150%20Z%22%20fill%3D%22%2360C840%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M150%20210%20Q190%20185%20210%20148%20Q170%20138%20148%20178%20Z%22%20fill%3D%22%2360C840%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M150%20145%20Q115%20128%20108%20100%20Q145%2095%20158%20130%20Z%22%20fill%3D%22%2360C840%22%20opacity%3D%220.5%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22272%22%20rx%3D%2255%22%20ry%3D%2212%22%20fill%3D%22%2360C840%22%20opacity%3D%220.2%22%2F%3E%3Ccircle%20cx%3D%2280%22%20cy%3D%2280%22%20r%3D%222%22%20fill%3D%22%2360C840%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22220%22%20cy%3D%22100%22%20r%3D%221.5%22%20fill%3D%22%2360C840%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%22140%22%20r%3D%221.5%22%20fill%3D%22%2360C840%22%20opacity%3D%220.35%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22160%22%20r%3D%222%22%20fill%3D%22%2360C840%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%22240%22%20r%3D%221.5%22%20fill%3D%22%2360C840%22%20opacity%3D%220.25%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230A1A08%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%2360C840%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23B8F0A0%22%3ERumus%20Kebahagiaan%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%2360C840%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%2360C840%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Epsikologi%20%C2%B7%20self-help%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'labirin-angka', title:'Labirin Angka', author:'Wilbert', genre:'Sains', rating:4.6, reviews:2800, tahun:2022, bahasa:'Indonesia', halaman:316, penerbit:'Wilbertlabs', desc:'Matematika bukan sekadar angka — ia adalah bahasa alam semesta. Wilbert mengajak pembaca menjelajahi keindahan tersembunyi di balik bilangan, geometri, dan pola yang membentuk realita.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230A0A1E%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%22220%22%20height%3D%22220%22%20fill%3D%22none%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%220.6%22%20opacity%3D%220.3%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%22136%22%20height%3D%22136%22%20fill%3D%22none%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%220.5%22%20opacity%3D%220.25%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%2284%22%20height%3D%2284%22%20fill%3D%22none%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%220.4%22%20opacity%3D%220.2%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%2252%22%20height%3D%2252%22%20fill%3D%22none%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%220.4%22%20opacity%3D%220.18%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%2232%22%20height%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%220.3%22%20opacity%3D%220.15%22%2F%3E%3Cpath%20d%3D%22M260%20260%20Q260%20150%20176%20150%20Q176%2040%20124%2040%20Q124%2092%2092%2092%20Q92%2040%2072%2040%20Q72%2056%2060%2056%22%20fill%3D%22none%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.85%22%2F%3E%3Ctext%20x%3D%2268%22%20y%3D%22280%22%20text-anchor%3D%22start%22%20font-family%3D%22monospace%22%20font-size%3D%2211%22%20fill%3D%22%23FECA28%22%20opacity%3D%220.5%22%3E1%2C%201%2C%202%2C%203%2C%205%2C%208%2C%2013...%3C%2Ftext%3E%3Ctext%20x%3D%2268%22%20y%3D%22265%22%20text-anchor%3D%22start%22%20font-family%3D%22monospace%22%20font-size%3D%229%22%20fill%3D%22%23FECA28%22%20opacity%3D%220.35%22%3E%CF%86%20%3D%201.618...%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230A0A1E%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23FECA28%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFF0A8%22%3ELabirin%20Angka%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23FECA28%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%23FECA28%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Esains%20%C2%B7%20matematika%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'bumi-luka', title:'Bumi yang Terluka', author:'Wilbert', genre:'Sains', rating:4.9, reviews:9800, tahun:2024, bahasa:'Indonesia', halaman:404, penerbit:'Wilbertlabs', desc:'Laporan mendalam tentang krisis iklim dari perspektif sains dan kemanusiaan. Buku yang menggerakkan hati dan menggugah kesadaran tentang tanggung jawab kita terhadap planet ini.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23061408%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2295%22%20fill%3D%22%232AB850%22%20opacity%3D%220.1%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2280%22%20fill%3D%22%232AB850%22%20opacity%3D%220.12%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2262%22%20fill%3D%22%232AB850%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M105%20100%20Q130%2088%20155%20102%20Q175%20112%20190%20100%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%221.5%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M90%20130%20Q100%20118%20112%20128%20Q122%20138%20138%20125%20Q152%20114%20165%20128%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%221.5%22%20opacity%3D%220.55%22%2F%3E%3Cpath%20d%3D%22M100%20162%20Q120%20150%20140%20162%20Q155%20170%20172%20158%20Q185%20148%20200%20158%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%221.5%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M110%20190%20Q130%20180%20148%20190%20Q162%20198%20178%20188%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%221.2%22%20opacity%3D%220.45%22%2F%3E%3Cpath%20d%3D%22M145%20100%20L140%20130%20L155%20148%20L148%20175%20L160%20195%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.7%22%2F%3E%3Cpath%20d%3D%22M175%20118%20L168%20145%20L180%20162%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2262%22%20fill%3D%22none%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%221.5%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23061408%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%232AB850%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%23A8E8B8%22%3EBumi%20yang%20Terluka%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%232AB850%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%232AB850%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Esains%20%C2%B7%20lingkungan%3C%2Ftext%3E%3C%2Fsvg%3E' },
  { id:'surat-tanpa-nama', title:'Surat Tanpa Nama', author:'Wilbert', genre:'Fiksi', rating:4.8, reviews:5300, tahun:2025, bahasa:'Indonesia', halaman:260, penerbit:'Wilbertlabs', desc:'Serangkaian surat misterius membawa seorang perempuan muda menelusuri kisah cinta neneknya di masa penjajahan. Roman lintas generasi yang menyentuh tentang ingatan, cinta, dan keberanian bersuara.', img:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231C1408%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2295%22%20width%3D%22210%22%20height%3D%22155%22%20rx%3D%226%22%20fill%3D%22%23C89850%22%20opacity%3D%220.15%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.8%22%20stroke-opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M45%2095%20L150%20170%20L255%2095%22%20fill%3D%22none%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M45%20250%20L110%20180%22%20fill%3D%22none%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.8%22%20opacity%3D%220.35%22%2F%3E%3Cpath%20d%3D%22M255%20250%20L190%20180%22%20fill%3D%22none%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.8%22%20opacity%3D%220.35%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22208%22%20r%3D%2220%22%20fill%3D%22%23C89850%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22208%22%20r%3D%2214%22%20fill%3D%22%231C1408%22%20opacity%3D%220.6%22%2F%3E%3Cpath%20d%3D%22M142%20205%20Q150%20198%20158%20205%20Q155%20214%20150%20218%20Q145%20214%20142%20205%20Z%22%20fill%3D%22%23C89850%22%20opacity%3D%220.8%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22125%22%20x2%3D%22220%22%20y2%3D%22125%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.6%22%20opacity%3D%220.3%22%20stroke-dasharray%3D%224%2C3%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22138%22%20x2%3D%22200%22%20y2%3D%22138%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.5%22%20opacity%3D%220.25%22%20stroke-dasharray%3D%224%2C3%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22150%22%20x2%3D%22185%22%20y2%3D%22150%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.4%22%20opacity%3D%220.2%22%20stroke-dasharray%3D%224%2C3%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231C1408%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23C89850%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22332%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23F0D898%22%3ESurat%20Tanpa%20Nama%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23C89850%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%23C89850%22%20opacity%3D%220.6%22%20font-style%3D%22italic%22%3Efiksi%20%C2%B7%20roman%20sejarah%3C%2Ftext%3E%3C%2Fsvg%3E' }
];

let currentRating = 0;
let favorites = [];
let currentPage = 1;
const BOOKS_PER_PAGE = 8;
let filteredBooks = [...books];
let currentBookId = null;

// ===== AUTH STATE =====
let currentUser = null; // null = belum login

// ===== NAVIGATION =====
function goTo(page) {
  const validPages = ['beranda','katalog','dashboard','detail','tentang'];
  if (['koleksi','riwayat','favorit','pengaturan'].includes(page)) { goTo('dashboard'); setTimeout(() => { setDashNav(null, 'dash-' + page); }, 100); return; }
  if (!validPages.includes(page)) page = 'beranda';

  // Guard: dashboard butuh login
  if (page === 'dashboard' && !currentUser) {
    showToast('Silakan masuk terlebih dahulu untuk mengakses Dashboard', 'lock');
    openModal('login-modal');
    return;
  }

  // Tutup mobile menu
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) mobileMenu.classList.add('hidden');

  const current = document.querySelector('[data-page].active');
  const target = document.querySelector(`[data-page="${page}"]`);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const switchPage = () => {
    document.querySelectorAll('[data-page]').forEach(el => el.classList.remove('active','page-leave'));
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    if (target) { target.classList.add('active','page-enter'); }
    if (page === 'dashboard' && currentUser) {
      updateDashboardUser();
      setTimeout(() => {
        setDashNav(null, 'dash-beranda');
        const firstLink = document.querySelector('.sidebar-link');
        if (firstLink) firstLink.classList.add('active-nav');
        updateDashFavorit();
      }, 0);
    }
    if (typeof updateBottomNav === 'function') updateBottomNav(page);
    const bnMap = { beranda: 'bn-beranda', katalog: 'bn-katalog', dashboard: 'bn-dashboard', koleksi: 'bn-dashboard', riwayat: 'bn-dashboard', favorit: 'bn-dashboard', pengaturan: 'bn-dashboard' };
    const activeBn = bnMap[page] || null;
    ['bn-beranda','bn-katalog','bn-dashboard'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === activeBn) el.classList.add('bn-active'); else el.classList.remove('bn-active');
    });
    if (window.wlibraObserveReveal) window.wlibraObserveReveal(target);
  };
  if (current && current !== target && !reduced) {
    current.classList.add('page-leave');
    setTimeout(switchPage, 220);
  } else {
    switchPage();
  }
}

function goToDetail(id) {
  const book = books.find(b => b.id === id) || books[0];
  currentBookId = book.id;
  // Update detail page content dynamically
  const detailImg = document.getElementById('detail-img');
  const detailTitle = document.getElementById('detail-title');
  const detailAuthor = document.getElementById('detail-author');
  const detailDesc = document.getElementById('detail-desc');
  const detailHalaman = document.getElementById('detail-halaman');
  const detailTahun = document.getElementById('detail-tahun');
  const detailBreadcrumb = document.getElementById('detail-breadcrumb');
  if (detailImg) detailImg.src = book.img;
  if (detailTitle) detailTitle.textContent = book.title;
  if (detailAuthor) detailAuthor.innerHTML = `Karya <span class="text-primary font-bold">${book.author}</span>`;
  if (detailDesc) detailDesc.textContent = book.desc || '';
  if (detailHalaman) detailHalaman.textContent = book.halaman || '—';
  if (detailTahun) detailTahun.textContent = book.tahun || '—';
  if (detailBreadcrumb) detailBreadcrumb.textContent = book.title;
  // Render similar books (same genre, exclude current)
  const similar = books.filter(b => b.genre === book.genre && b.id !== book.id).slice(0, 5);
  const serupaContainer = document.getElementById('tab-serupa-grid');
  if (serupaContainer) {
    serupaContainer.innerHTML = similar.length ? similar.map(b => `
      <div onclick="goToDetail('${b.id}')" class="group cursor-pointer">
        <div class="relative mb-4 overflow-hidden rounded-lg shadow-sm group-hover:shadow-xl transition-all duration-500">
          <img class="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-110" src="${b.img}" alt="${b.title}"/>
        </div>
        <h4 class="font-serif text-sm font-bold group-hover:text-[#EB6F2D] transition-colors line-clamp-2">${b.title}</h4>
        <p class="text-xs text-on-surface-variant mt-1">${b.author}</p>
      </div>
    `).join('') : '<p class="text-on-surface-variant text-sm col-span-full">Tidak ada buku serupa ditemukan.</p>';
  }
  // Reset fav button state
  const favBtn = document.getElementById('detail-fav-btn');
  if (favBtn) {
    const isFav = favorites.includes(book.title);
    const icon = favBtn.querySelector('.material-symbols-outlined');
    const label = favBtn.querySelector('.fav-label');
    favBtn.dataset.fav = isFav ? '1' : '0';
    if (isFav) {
      icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24";
      icon.style.color = '#e24b4b';
      if (label) label.textContent = 'Tersimpan di Favorit';
    } else {
      icon.style.fontVariationSettings = "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24";
      icon.style.color = '';
      if (label) label.textContent = 'Tambah ke Favorit';
    }
  }
  goTo('detail');
}

function goToKatalogKategori(kategori) {
  goTo('katalog');
  const genreMap = { 'Fiksi':'Fiksi', 'Non-Fiksi':'Non-Fiksi', 'Sains':'Teknologi', 'Sejarah':'Sejarah', 'Bisnis':'Bisnis', 'Seni':'Seni' };
  const mapped = genreMap[kategori] || kategori;
  filteredBooks = books.filter(b => b.genre === mapped);
  if (filteredBooks.length === 0) filteredBooks = [...books];
  currentPage = 1;
  document.getElementById('result-label').textContent = `dalam kategori "${kategori}"`;
  renderBooks(filteredBooks);
}

// ===== BOOK RENDERING WITH PAGINATION =====
function renderBooks(list) {
  const grid = document.getElementById('book-grid');
  if (!grid) return;
  const total = list.length;
  document.getElementById('result-count').textContent = total;
  const totalPages = Math.max(1, Math.ceil(total / BOOKS_PER_PAGE));
  if (currentPage > totalPages) currentPage = 1;
  const start = (currentPage - 1) * BOOKS_PER_PAGE;
  const pageItems = list.slice(start, start + BOOKS_PER_PAGE);
  grid.innerHTML = pageItems.length ? pageItems.map((b,i) => `
    <div onclick="goToDetail('${b.id}')" class="book-card group relative bg-white rounded-[24px] p-4 border border-[#E6E6E6] transition-all duration-300 hover:-translate-y-1 hover:border-[#EB6F2D]/30 cursor-pointer reveal" style="transition-delay:${Math.min(i,8)*35}ms">
      <div class="book-cover aspect-[3/4] mb-4 bg-surface-container-high">
        <img class="w-full h-full object-cover" src="${b.img}" alt="${b.title}"/>
      </div>
      <div class="space-y-1">
        <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EB6F2D]">${b.genre}</span>
        <h3 class="font-headline text-lg font-medium leading-tight text-[#353232] group-hover:text-[#EB6F2D] transition-colors">${b.title}</h3>
        <p class="text-sm text-[#797979]">${b.author}</p>
        <div class="flex items-center gap-1 mt-2">
          <span class="material-symbols-outlined text-[#EB6F2D] text-sm" style="font-variation-settings:'FILL' 1;">star</span>
          <span class="text-xs font-semibold text-[#353232]">${b.rating}</span>
          <span class="text-[10px] text-[#797979] ml-2">(${(b.reviews/1000).toFixed(1)}k ulasan)</span>
        </div>
      </div>
    </div>
  `).join('') : '<p class="text-[#797979] col-span-full text-center py-16">Tidak ada buku yang ditemukan.</p>';
  if (window.wlibraObserveReveal) window.wlibraObserveReveal(grid);
  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const container = document.getElementById('pagination-container');
  if (!container) return;
  if (totalPages <= 1) { container.innerHTML = ''; return; }
  let html = `<button onclick="changePage(-1)" class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-low transition-colors ${currentPage===1?'opacity-40 pointer-events-none':''}">
    <span class="material-symbols-outlined text-sm">chevron_left</span></button>`;
  // Build set of pages to show: always first, last, current ±2
  const show = new Set([1, totalPages]);
  for (let d = -2; d <= 2; d++) {
    const p = currentPage + d;
    if (p >= 1 && p <= totalPages) show.add(p);
  }
  const pages = Array.from(show).sort((a, b) => a - b);
  let prev = 0;
  for (const p of pages) {
    if (p - prev > 1) html += `<span class="w-6 text-center text-on-surface-variant font-bold text-sm">…</span>`;
    if (p === currentPage) {
      html += `<button class="w-10 h-10 rounded-full bg-primary text-white font-bold text-sm">${p}</button>`;
    } else {
      html += `<button onclick="jumpPage(${p})" class="w-10 h-10 rounded-full border border-outline-variant font-bold text-sm hover:bg-surface-container-low transition-colors">${p}</button>`;
    }
    prev = p;
  }
  html += `<button onclick="changePage(1)" class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-low transition-colors ${currentPage===totalPages?'opacity-40 pointer-events-none':''}">
    <span class="material-symbols-outlined text-sm">chevron_right</span></button>`;
  container.innerHTML = html;
}

function changePage(dir) {
  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
  const newPage = currentPage + dir;
  if (newPage < 1 || newPage > totalPages) return;
  currentPage = newPage;
  renderBooks(filteredBooks);
  window.scrollTo(0, 0);
}

function jumpPage(n) {
  currentPage = n;
  renderBooks(filteredBooks);
  window.scrollTo(0, 0);
}

// ===== SEARCH =====
let activeSearchQuery = '';
let searchDebounceTimer = null;

function handleSearch(e, context) {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    doSearch(q);
  }
}

function liveSearch(val) {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    doSearch(val.trim());
  }, 300);
}

function doSearch(q) {
  activeSearchQuery = q;
  if (!q) {
    filteredBooks = [...books];
    activeSearchQuery = '';
    const labelEl = document.getElementById('result-label');
    if (labelEl) labelEl.textContent = 'dalam koleksi kami';
    const heading = document.querySelector('[data-page="katalog"] h1');
    if (heading) heading.textContent = 'Semua Koleksi';
  } else {
    filteredBooks = books.filter(b =>
      b.title.toLowerCase().includes(q.toLowerCase()) ||
      b.author.toLowerCase().includes(q.toLowerCase()) ||
      b.genre.toLowerCase().includes(q.toLowerCase())
    );
    const labelEl = document.getElementById('result-label');
    if (labelEl) labelEl.textContent = `untuk "${q}"`;
    const heading = document.querySelector('[data-page="katalog"] h1');
    if (heading) heading.textContent = 'Hasil Pencarian';
  }
  currentPage = 1;
  goTo('katalog');
  renderBooks(filteredBooks);

  // Sync semua input search
  ['nav-search-home', 'nav-search-dash', 'katalog-search'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = q;
  });
}

// ===== FILTERS =====
function applyFilters() {
  const checkedGenres = Array.from(document.querySelectorAll('#genre-filters input[type="checkbox"]:checked, #katalog-filter-drawer input[data-filter-genre]:checked')).map(cb => cb.closest('label').querySelector('span').textContent.trim());
  const tahun = ['filter-tahun', 'filter-tahun-mobile'].map(id => document.getElementById(id)?.value).find(v => v && v !== 'Semua Tahun') || 'Semua Tahun';
  const tersedia = document.getElementById('filter-tersedia') ? document.getElementById('filter-tersedia').checked : false;
  const activeLangs = Array.from(document.querySelectorAll('#lang-filters span.bg-secondary-container')).map(el => el.textContent.trim());
  
  const genreMap = { 'Sastra Klasik':'Fiksi', 'Teknologi & Digital':'Teknologi', 'Filsafat':'Filsafat', 'Sains Populer':'Sains', 'Sejarah Dunia':'Sejarah' };
  
  filteredBooks = books.filter(b => {
    if (checkedGenres.length > 0) {
      const mappedGenres = checkedGenres.map(g => genreMap[g] || g);
      if (!mappedGenres.includes(b.genre)) return false;
    }
    if (tahun && tahun !== 'Semua Tahun') {
      if (tahun === '2020 - 2024' && !(b.tahun >= 2020 && b.tahun <= 2024)) return false;
      if (tahun === '2015 - 2019' && !(b.tahun >= 2015 && b.tahun <= 2019)) return false;
      if (tahun === '2010 - 2014' && !(b.tahun >= 2010 && b.tahun <= 2014)) return false;
      if (tahun === 'Sebelum 2010' && !(b.tahun < 2010)) return false;
    }
    if (activeLangs.length > 0 && !activeLangs.includes(b.bahasa || 'Indonesia')) return false;
    return true;
  });
  currentPage = 1;
  document.getElementById('result-label').textContent = checkedGenres.length > 0 ? `dengan filter yang dipilih` : 'dalam koleksi kami';
  renderBooks(filteredBooks);
  showToast(`Filter diterapkan — ${filteredBooks.length} buku`, 'filter_alt');
}

function resetFilters() {
  document.querySelectorAll('#genre-filters input[type="checkbox"], #katalog-filter-drawer input[data-filter-genre]').forEach(cb => cb.checked = false);
  ['filter-tahun', 'filter-tahun-mobile'].forEach(id => {
    const ft = document.getElementById(id);
    if (ft) ft.value = 'Semua Tahun';
  });
  const fters = document.getElementById('filter-tersedia');
  if (fters) fters.checked = false;
  document.querySelectorAll('#lang-filters span').forEach(el => {
    el.classList.remove('bg-secondary-container','text-on-secondary-container');
    el.classList.add('bg-surface-container-high','text-on-surface-variant');
  });
  activeSearchQuery = '';
  ['nav-search-home', 'nav-search-dash', 'katalog-search'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  filteredBooks = [...books];
  currentPage = 1;
  renderBooks(filteredBooks);
  const heading = document.querySelector('[data-page="katalog"] h1');
  if (heading) heading.textContent = 'Semua Koleksi';
  document.getElementById('result-label').textContent = 'dalam koleksi kami';
  showToast('Filter direset', 'refresh');
}

function toggleLangFilter(el) {
  const active = el.classList.contains('bg-secondary-container');
  if (active) {
    el.classList.remove('bg-secondary-container','text-on-secondary-container');
    el.classList.add('bg-surface-container-high','text-on-surface-variant');
  } else {
    el.classList.add('bg-secondary-container','text-on-secondary-container');
    el.classList.remove('bg-surface-container-high','text-on-surface-variant');
  }
  applyFilters();
}

function sortBooks() {
  const sort = document.getElementById('sort-select').value;
  let sorted = [...filteredBooks];
  if (sort === 'Rating Tertinggi') sorted.sort((a,b) => b.rating - a.rating);
  else if (sort === 'Populer') sorted.sort((a,b) => b.reviews - a.reviews);
  else if (sort === 'Terbaru') sorted.sort((a,b) => (b.tahun||0) - (a.tahun||0));
  filteredBooks = sorted;
  currentPage = 1;
  renderBooks(filteredBooks);
  showToast(`Diurutkan: ${sort}`, 'sort');
}

// ===== TABS (Detail page) =====
function switchTab(btn, tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('border-primary','font-bold');
    b.classList.add('text-on-surface-variant','border-transparent');
  });
  btn.classList.add('border-primary','font-bold');
  btn.classList.remove('text-on-surface-variant','border-transparent');
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  const tab = document.getElementById(tabId);
  if (tab) tab.classList.add('active');
}

// ===== STAR RATING (review form) =====
function setRating(n) {
  currentRating = n;
  const stars = document.querySelectorAll('#star-rating span');
  stars.forEach((s, i) => {
    if (i < n) {
      s.style.fontVariationSettings = "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24";
      s.classList.add('text-tertiary');
      s.classList.remove('text-outline');
    } else {
      s.style.fontVariationSettings = "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24";
      s.classList.remove('text-tertiary');
      s.classList.add('text-outline');
    }
  });
}

function submitReview() {
  const text = document.getElementById('review-text').value.trim();
  if (!text || currentRating === 0) { showToast('Berikan rating dan tulis ulasan', 'warning'); return; }
  const list = document.getElementById('reviews-list');
  const initials = 'AN';
  const stars = Array.from({length:5}, (_,i) => `<span class="material-symbols-outlined text-sm" style="font-variation-settings:'FILL' ${i<currentRating?1:0}">star</span>`).join('');
  const div = document.createElement('div');
  div.className = 'bg-surface-container-lowest p-6 rounded-xl';
  div.innerHTML = `<div class="flex items-center gap-4 mb-4"><div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-bold text-on-secondary-container">${initials}</div><div><p class="font-bold text-sm">Anda</p><div class="flex text-tertiary">${stars}</div></div></div><p class="text-sm text-on-surface-variant leading-relaxed">${text}</p>`;
  list.prepend(div);
  document.getElementById('review-text').value = '';
  setRating(0);
  showToast('Ulasan berhasil dikirim!', 'check_circle');
}

// ===== FAVORITES =====
function addToFav(btn, title) {
  btn.classList.toggle('active');
  const isActive = btn.classList.contains('active');
  if (isActive) {
    favorites.push(title);
    showToast(`"${title}" ditambahkan ke favorit`, 'favorite');
    updateDashFavorit();
  } else {
    favorites = favorites.filter(f => f !== title);
    showToast(`Dihapus dari favorit`, 'heart_broken');
  }
  saveCurrentUser();
}

function toggleDetailFav(btn) {
  const book = books.find(b => b.id === currentBookId) || books[0];
  const icon = btn.querySelector('.material-symbols-outlined');
  const label = btn.querySelector('.fav-label');
  const isFav = btn.dataset.fav === '1';
  if (!isFav) {
    btn.dataset.fav = '1';
    icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24";
    icon.style.color = '#e24b4b';
    if (label) label.textContent = 'Tersimpan di Favorit';
    if (!favorites.includes(book.title)) favorites.push(book.title);
    showToast(`"${book.title}" ditambahkan ke favorit!`, 'favorite');
    updateDashFavorit();
  } else {
    btn.dataset.fav = '0';
    icon.style.fontVariationSettings = "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24";
    icon.style.color = '';
    if (label) label.textContent = 'Tambah ke Favorit';
    favorites = favorites.filter(f => f !== book.title);
    showToast('Dihapus dari favorit', 'heart_broken');
    updateDashFavorit();
  }
  saveCurrentUser();
}

function updateDashFavorit() {
  const container = document.getElementById('dash-favorit-list');
  if (!container) return;
  if (favorites.length === 0) {
    container.innerHTML = '<p class="text-on-surface-variant col-span-full text-sm">Belum ada buku favorit. Tambahkan buku ke favorit dari halaman koleksi.</p>';
  } else {
    const favBooks = books.filter(b => favorites.includes(b.title));
    container.innerHTML = favBooks.map(b => `
      <div onclick="goToDetail('${b.id}')" class="group cursor-pointer">
        <div class="aspect-[3/4] rounded-xl overflow-hidden mb-3 group-hover:-translate-y-2 transition-transform">
          <img class="w-full h-full object-cover" src="${b.img}" alt="${b.title}"/>
        </div>
        <h4 class="font-headline font-medium text-sm group-hover:text-[#EB6F2D] transition-colors line-clamp-2">${b.title}</h4>
        <p class="text-xs text-on-surface-variant mt-1">${b.author}</p>
      </div>
    `).join('');
  }
  // Juga update koleksi saya
  renderDashKoleksi();
}

// ===== SHARE =====
function shareBook() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link disalin ke clipboard!', 'link');
  } else {
    showToast('Link berhasil dibagikan!', 'share');
  }
}

function mulaiMembaca() {
  if (!currentUser) {
    showToast('Silakan masuk terlebih dahulu', 'lock');
    setTimeout(() => openModal('login-modal'), 300);
    return;
  }
  const book = books.find(b => b.id === currentBookId) || books[0];
  if (!book) return;

  // Catat ke riwayat
  currentUser.riwayat = currentUser.riwayat || [];
  currentUser.aktivitas = currentUser.aktivitas || [];
  const existing = currentUser.riwayat.find(r => r.bookId === book.id);
  if (!existing) {
    currentUser.riwayat.unshift({ bookId: book.id, status: 'berlangsung', progres: 5, chapter: 0 });
    currentUser.aktivitas.unshift({
      tipe: 'mulai',
      judul: 'Mulai Membaca',
      deskripsi: `Anda mulai membaca "${book.title}".`,
      waktu: 'BARU SAJA'
    });
    currentUser.jamBaca = (currentUser.jamBaca || 0) + 1;
    showToast(`Memulai membaca "${book.title}"`, 'menu_book');
  } else {
    showToast(`Melanjutkan "${book.title}"`, 'menu_book');
  }
  saveCurrentUser();

  // Buka reader
  const content = bookContent[book.id];
  if (!content) {
    showToast('Konten buku sedang dalam proses', 'hourglass_empty');
    return;
  }
  readerCurrentBook = content;
  const entry2 = currentUser.riwayat.find(r => r.bookId === book.id);
  readerCurrentChapter = (entry2 && entry2.chapter) ? entry2.chapter : 0;
  document.getElementById('reader-book-title').textContent = content.title;
  renderReaderChapters();
  renderReaderChapter();
  document.getElementById('reader-modal').classList.add('open');
}


// ===== SIMPAN DATA USER KE LOCALSTORAGE =====
function saveCurrentUser() {
  if (!currentUser) return;
  const userData = {
    riwayat: currentUser.riwayat || [],
    aktivitas: currentUser.aktivitas || [],
    jamBaca: currentUser.jamBaca || 0,
    favorites: favorites
  };
  localStorage.setItem(`userdata_${currentUser.email}`, JSON.stringify(userData));
}

function handleLogout() {
  // Simpan data user sebelum logout
  saveCurrentUser();
  currentUser = null;
  favorites = [];
  localStorage.removeItem(SESSION_KEY);
  updateNavbar();
  goTo('beranda');
  showToast('Anda telah keluar', 'logout');
}

function updateBottomNav(page) {
  const map = { 'beranda': 'bn-beranda', 'katalog': 'bn-katalog', 'dashboard': 'bn-dashboard' };
  document.querySelectorAll('.bn-item').forEach(el => {
    el.classList.remove('bn-active');
    el.style.color = '';
    const icon = el.querySelector('.material-symbols-outlined');
    if (icon) icon.style.fontVariationSettings = "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24";
  });
  const activeId = map[page];
  if (activeId) {
    const activeEl = document.getElementById(activeId);
    if (activeEl) {
      activeEl.classList.add('bn-active');
      const icon = activeEl.querySelector('.material-symbols-outlined');
      if (icon) icon.style.fontVariationSettings = "'FILL' 1, 'wght' 600, 'GRAD' 0, 'opsz' 24";
    }
  }
}

function updateNavbar() {
  const berandaNavRight = document.getElementById('beranda-nav-right');
  const detailNavRight = document.getElementById('detail-nav-right');
  if (berandaNavRight) {
    if (currentUser) {
      berandaNavRight.innerHTML = `
        <span class="text-sm font-semibold text-on-surface-variant hidden lg:inline">${currentUser.nama.split(' ')[0]}</span>
        <button onclick="goTo('dashboard')" class="px-5 py-2 rounded-full font-label text-sm font-semibold bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all">Dashboard</button>
        <button onclick="handleLogout()" class="px-5 py-2 rounded-full font-label text-sm font-semibold text-slate-600 hover:bg-surface-container-high transition-all">Keluar</button>`;
    } else {
      berandaNavRight.innerHTML = `
        <button onclick="openModal('login-modal')" class="px-6 py-2 rounded-full font-label text-sm font-semibold text-slate-600 hover:bg-surface-container-high transition-all">Masuk</button>
        <button onclick="openModal('register-modal')" class="px-6 py-2 rounded-full font-label text-sm font-semibold bg-primary text-on-primary hover:opacity-90 transition-all">Daftar</button>`;
    }
  }
  if (detailNavRight) {
    if (currentUser) {
      detailNavRight.innerHTML = `
        <button onclick="goTo('dashboard')" class="text-slate-600 font-serif tracking-tight hover:text-[#EB6F2D] transition-colors">Dashboard</button>
        <button onclick="handleLogout()" class="bg-surface-container-high text-on-surface px-6 py-2 rounded-full font-serif tracking-tight hover:bg-surface-container-highest transition-all">Keluar</button>`;
    } else {
      detailNavRight.innerHTML = `
        <button onclick="openModal('login-modal')" class="text-slate-600 font-serif tracking-tight hover:text-[#EB6F2D] transition-colors">Masuk</button>
        <button onclick="openModal('register-modal')" class="bg-primary text-on-primary px-6 py-2 rounded-full font-serif tracking-tight">Daftar</button>`;
    }
  }
  ['katalog-nav-right', 'tentang-nav-right'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = currentUser ? `
      <span class="text-sm font-semibold text-on-surface-variant hidden lg:inline">${currentUser.nama.split(' ')[0]}</span>
      <button onclick="goTo('dashboard')" class="px-5 py-2.5 rounded-full font-label text-sm font-semibold bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all">Dashboard</button>
      <button onclick="handleLogout()" class="px-5 py-2.5 rounded-full font-label text-sm font-semibold text-[#353232] hover:bg-[#F6F6F6] transition-all">Keluar</button>` : `
      <button onclick="openModal('login-modal')" class="px-5 py-2.5 rounded-full font-label text-sm font-semibold text-[#353232] hover:bg-[#F6F6F6] transition-all">Masuk</button>
      <button onclick="openModal('register-modal')" class="px-5 py-2.5 rounded-full font-label text-sm font-semibold bg-[#EB6F2D] text-white hover:bg-[#D85F1F] transition-all">Daftar</button>`;
  });
  [['mobile-menu-auth', 'closeMobileMenu()'], ['katalog-mobile-menu-auth', "closeMobileMenu('katalog-mobile-menu')"], ['tentang-mobile-menu-auth', "closeMobileMenu('tentang-mobile-menu')"]].forEach(([id, closeFn]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = currentUser ? `
      <button onclick="goTo('dashboard'); ${closeFn}" class="flex-1 py-2 rounded-full font-semibold text-sm bg-primary text-on-primary hover:opacity-90 transition-all">Dashboard</button>
      <button onclick="handleLogout(); ${closeFn}" class="flex-1 py-2 rounded-full font-semibold text-sm text-slate-600 border border-outline-variant hover:bg-surface-container-high transition-all">Keluar</button>` : `
      <button onclick="openModal('login-modal'); ${closeFn}" class="flex-1 py-2 rounded-full font-semibold text-sm text-slate-600 border border-outline-variant hover:bg-surface-container-high transition-all">Masuk</button>
      <button onclick="openModal('register-modal'); ${closeFn}" class="flex-1 py-2 rounded-full font-semibold text-sm bg-primary text-on-primary hover:opacity-90 transition-all">Daftar</button>`;
  });
  const heroCta = document.getElementById('hero-auth-cta');
  if (heroCta) {
    heroCta.setAttribute('onclick', currentUser ? "goTo('dashboard')" : "openModal('register-modal')");
    heroCta.textContent = currentUser ? 'Buka Dashboard' : 'Daftar Gratis';
  }
}

function updateDashboardUser() {
  if (!currentUser) return;
  const titleEl = document.getElementById('dash-title');
  if (titleEl) titleEl.textContent = `Halo, ${currentUser.nama.split(' ')[0]} 👋`;
  // Update profil inputs
  const settingNama = document.getElementById('setting-nama');
  const settingEmail = document.getElementById('setting-email');
  if (settingNama) settingNama.value = currentUser.nama;
  if (settingEmail) settingEmail.value = currentUser.email;
  // Update avatar initials
  const avatarEl = document.getElementById('dash-avatar');
  if (avatarEl) {
    const parts = currentUser.nama.split(' ');
    avatarEl.textContent = parts.length >= 2 ? parts[0][0] + parts[1][0] : parts[0].substring(0,2);
  }

  // --- STATS ---
  const riwayat = currentUser.riwayat || [];
  const selesai = riwayat.filter(r => r.status === 'selesai').length;
  const sedangCount = riwayat.filter(r => r.status === 'berlangsung').length;
  const statSelesai = document.getElementById('stat-selesai');
  const statSelesaiSub = document.getElementById('stat-selesai-sub');
  if (statSelesai) statSelesai.innerHTML = selesai;
  if (statSelesaiSub) statSelesaiSub.textContent = selesai > 0 ? `${sedangCount} buku sedang dibaca` : 'Mulai membaca buku pertama Anda!';

  const jamTotal = currentUser.jamBaca || 0;
  const statWaktu = document.getElementById('stat-waktu');
  const statWaktuSub = document.getElementById('stat-waktu-sub');
  if (statWaktu) statWaktu.innerHTML = `${jamTotal}<span class="text-xl ml-1">jam</span>`;
  if (statWaktuSub) statWaktuSub.textContent = jamTotal > 0 ? `Rata-rata ${(jamTotal / Math.max(1, riwayat.length)).toFixed(1)} jam per buku` : 'Belum ada sesi membaca';

  const statBadge = document.getElementById('stat-badge');
  const statBadgeIcons = document.getElementById('stat-badge-icons');
  let badgeLabel = 'Pemula';
  let badgeIcons = `<div class="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">lock</span></div>`;
  if (selesai >= 10) {
    badgeLabel = 'Bibliophile Emas';
    badgeIcons = `<div class="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center text-white text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">military_tech</span></div><div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">verified</span></div><div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">stars</span></div>`;
  } else if (selesai >= 5) {
    badgeLabel = 'Kurator Perak';
    badgeIcons = `<div class="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">verified</span></div><div class="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">lock</span></div>`;
  } else if (selesai >= 1) {
    badgeLabel = 'Pembaca Baru';
    badgeIcons = `<div class="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">auto_stories</span></div><div class="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant text-xs border-2 border-surface-container-low"><span class="material-symbols-outlined text-sm">lock</span></div>`;
  }
  if (statBadge) statBadge.textContent = badgeLabel;
  if (statBadgeIcons) statBadgeIcons.innerHTML = badgeIcons;

  // --- SEDANG DIBACA ---
  const sedangDibaca = riwayat.filter(r => r.status === 'berlangsung');
  const sedangContainer = document.getElementById('sedang-dibaca-container');
  if (sedangContainer) {
    if (sedangDibaca.length === 0) {
      sedangContainer.innerHTML = `<div class="flex flex-col items-center justify-center py-12 text-center bg-surface-container-lowest rounded-xl">
        <span class="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-4">menu_book</span>
        <p class="font-headline font-medium text-lg text-on-surface-variant">Belum ada buku yang sedang dibaca</p>
        <p class="text-sm text-on-surface-variant/60 mt-2 mb-6">Mulai perjalanan membaca Anda dari katalog kami</p>
        <button onclick="goTo('katalog')" class="bg-primary text-on-primary px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-all">Jelajahi Katalog</button>
      </div>`;
    } else {
      sedangContainer.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 gap-8">` +
        sedangDibaca.map(r => {
          const b = books.find(bk => bk.id === r.bookId) || {};
          return `<div onclick="goToDetail('${r.bookId}')" class="group bg-surface-container-lowest p-6 rounded-lg hover:bg-surface-container-low transition-all cursor-pointer">
            <div class="flex gap-6">
              <div class="w-28 h-40 rounded shadow-lg overflow-hidden group-hover:scale-105 transition-transform">
                <img class="w-full h-full object-cover" src="${b.img||''}" alt="${b.title||''}"/>
              </div>
              <div class="flex-1 flex flex-col">
                <span class="text-[10px] font-bold text-[#EB6F2D] uppercase tracking-widest mb-1">${b.genre||''}</span>
                <h5 class="font-headline font-medium text-lg leading-tight mb-1 group-hover:text-[#EB6F2D] transition-colors">${b.title||''}</h5>
                <p class="text-xs text-on-surface-variant">${b.author||''}</p>
                <div class="mt-auto">
                  <div class="flex justify-between mb-2"><span class="text-[10px] font-bold text-on-surface-variant">PROGRES</span><span class="text-xs font-bold text-primary">${r.progres||0}%</span></div>
                  <div class="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden"><div class="h-full bg-primary" style="width:${r.progres||0}%"></div></div>
                </div>
              </div>
            </div>
          </div>`;
        }).join('') + `</div>`;
    }
  }

  // --- AKTIVITAS TERKINI ---
  const aktivitasList = document.getElementById('aktivitas-list');
  if (aktivitasList) {
    const aktivitas = currentUser.aktivitas || [];
    if (aktivitas.length === 0) {
      aktivitasList.innerHTML = `<div class="flex flex-col items-center justify-center py-8 text-center">
        <span class="material-symbols-outlined text-4xl text-on-surface-variant/30 mb-3">history</span>
        <p class="text-sm text-on-surface-variant">Belum ada aktivitas.</p>
        <p class="text-xs text-on-surface-variant/60 mt-1">Mulai membaca untuk melihat riwayat aktivitas di sini.</p>
      </div>`;
    } else {
      const iconMap = { selesai: {icon:'done_all',bg:'bg-secondary-container',col:'text-on-secondary-container'}, ulasan: {icon:'reviews',bg:'bg-tertiary-fixed',col:'text-on-tertiary-fixed'}, favorit: {icon:'bookmark_add',bg:'bg-primary-fixed',col:'text-on-primary-fixed'}, mulai: {icon:'menu_book',bg:'bg-secondary-container',col:'text-on-secondary-container'} };
      aktivitasList.innerHTML = aktivitas.slice(0,4).map(a => {
        const ic = iconMap[a.tipe] || iconMap.mulai;
        return `<div class="flex gap-4 group">
          <div class="mt-1 w-8 h-8 rounded-full ${ic.bg} flex items-center justify-center ${ic.col} flex-shrink-0"><span class="material-symbols-outlined text-sm">${ic.icon}</span></div>
          <div><p class="text-sm font-bold">${a.judul}</p><p class="text-xs text-on-surface-variant mt-1">${a.deskripsi}</p><span class="text-[10px] text-on-surface-variant/60 font-bold mt-2 block">${a.waktu}</span></div>
        </div>`;
      }).join('');
    }
  }

  // --- RIWAYAT ---
  renderDashRiwayat();
  // --- KOLEKSI ---
  renderDashKoleksi();
}

function renderDashRiwayat() {
  const container = document.getElementById('dash-riwayat-list');
  if (!container || !currentUser) return;
  const riwayat = currentUser.riwayat || [];
  if (riwayat.length === 0) {
    container.innerHTML = `<div class="flex flex-col items-center justify-center py-16 text-center bg-surface-container-lowest rounded-xl">
      <span class="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4">auto_stories</span>
      <p class="font-headline font-medium text-xl text-on-surface-variant">Riwayat masih kosong</p>
      <p class="text-sm text-on-surface-variant/60 mt-2 mb-6">Buku yang Anda baca akan muncul di sini</p>
      <button onclick="goTo('katalog')" class="bg-secondary text-on-secondary px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-all">Mulai Membaca</button>
    </div>`;
    return;
  }
  container.innerHTML = riwayat.map(r => {
    const b = books.find(bk => bk.id === r.bookId) || {};
    const badge = r.status === 'selesai'
      ? `<span class="text-xs px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-bold">Selesai</span>`
      : `<span class="text-xs px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full font-bold">Berlangsung</span>`;
    const sub = r.status === 'selesai'
      ? `${b.author||''} — Selesai dibaca`
      : `${b.author||''} — Sedang dibaca • Progres ${r.progres||0}%`;
    return `<div onclick="goToDetail('${r.bookId}')" class="bg-surface-container-lowest p-6 rounded-xl flex items-center gap-6 cursor-pointer hover:bg-surface-container-low transition-colors group">
      <img class="w-14 h-20 object-cover rounded" src="${b.img||''}" alt="${b.title||''}"/>
      <div class="flex-1"><h5 class="font-headline font-medium group-hover:text-[#EB6F2D] transition-colors">${b.title||''}</h5><p class="text-xs text-on-surface-variant mt-1">${sub}</p></div>
      ${badge}
    </div>`;
  }).join('');
}

function renderDashKoleksi() {
  const container = document.getElementById('dash-koleksi-list');
  if (!container || !currentUser) return;
  const koleksi = favorites; // koleksi = favorit user saat ini
  const favBooks = books.filter(b => koleksi.includes(b.title));
  if (favBooks.length === 0) {
    container.innerHTML = `<div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <span class="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4">library_books</span>
      <p class="font-headline font-medium text-xl text-on-surface-variant">Koleksi masih kosong</p>
      <p class="text-sm text-on-surface-variant/60 mt-2 mb-6">Tambahkan buku ke favorit untuk membangun koleksi Anda</p>
      <button onclick="goTo('katalog')" class="px-8 py-3 bg-primary text-on-primary rounded-full font-bold text-sm hover:opacity-90 transition-all">Mulai Mengoleksi</button>
    </div>`;
    return;
  }
  container.innerHTML = favBooks.map(b => `
    <div onclick="goToDetail('${b.id}')" class="group cursor-pointer">
      <div class="aspect-[3/4] rounded-xl overflow-hidden mb-3 group-hover:-translate-y-2 transition-transform">
        <img class="w-full h-full object-cover" src="${b.img}" alt="${b.title}"/>
      </div>
      <h4 class="font-headline font-medium text-sm group-hover:text-[#EB6F2D] transition-colors">${b.title}</h4>
      <p class="text-xs text-on-surface-variant mt-1">${b.author}</p>
    </div>
  `).join('');
}

// ===== DASHBOARD NAV =====
function setDashNav(el, sectionId) {
  document.querySelectorAll('.dash-section').forEach(s => s.classList.add('hidden'));
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active-nav'));
  const section = document.getElementById(sectionId);
  if (section) section.classList.remove('hidden');
  // Update sidebar (desktop)
  if (el) {
    el.classList.add('active-nav');
  } else {
    document.querySelectorAll('.sidebar-link').forEach(l => {
      const oc = l.getAttribute('onclick') || '';
      if (oc.includes("'" + sectionId + "'") || oc.includes('"' + sectionId + '"')) {
        l.classList.add('active-nav');
      }
    });
  }
  // Update mobile tab nav
  const tabMap = {
    'dash-beranda': 'dtab-beranda',
    'dash-koleksi': 'dtab-koleksi',
    'dash-riwayat': 'dtab-riwayat',
    'dash-favorit': 'dtab-favorit',
    'dash-pengaturan': 'dtab-pengaturan'
  };
  document.querySelectorAll('.dash-mobile-tab').forEach(btn => {
    btn.classList.remove('text-[#353232]', 'border-[#EB6F2D]');
    btn.classList.add('text-slate-500', 'border-transparent');
    btn.style.borderBottomColor = 'transparent';
    btn.style.color = '';
  });
  const activeTabId = tabMap[sectionId];
  if (activeTabId) {
    const activeTab = document.getElementById(activeTabId);
    if (activeTab) {
      activeTab.classList.remove('text-slate-500', 'border-transparent');
      activeTab.classList.add('text-[#353232]', 'border-[#EB6F2D]');
      activeTab.style.borderBottomColor = '#353232';
      activeTab.style.color = '#353232';
    }
  }
  const userName = currentUser ? currentUser.nama.split(' ')[0] : 'Pengguna';
  const titles = {'dash-beranda':`Halo, ${userName} 👋`,'dash-koleksi':'Koleksi Saya','dash-riwayat':'Riwayat Baca','dash-favorit':'Favorit','dash-pengaturan':'Pengaturan'};
  const titleEl = document.getElementById('dash-title');
  if (titleEl) titleEl.textContent = titles[sectionId] || 'Dashboard';
  if (sectionId === 'dash-favorit') updateDashFavorit();
}

// ===== TOAST =====
let toastTimer;
function showToast(msg, icon = 'check_circle') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  document.getElementById('toast-icon').textContent = icon;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== PENGATURAN =====
function simpanProfil() {
  const nama = document.getElementById('setting-nama').value.trim();
  const email = document.getElementById('setting-email').value.trim();
  const bio = document.getElementById('setting-bio').value.trim();

  if (!nama) { showToast('Nama tidak boleh kosong', 'warning'); return; }
  if (!email || !email.includes('@')) { showToast('Format email tidak valid', 'warning'); return; }

  if (currentUser) {
    const oldEmail = currentUser.email;
    currentUser.nama = nama;
    currentUser.email = email;

    // Perbarui juga di daftar akun agar nama tersimpan setelah refresh
    const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');
    const accIdx = accounts.findIndex(a => a.email === oldEmail);
    if (accIdx !== -1) {
      accounts[accIdx].nama = nama;
      accounts[accIdx].email = email;
      localStorage.setItem('accounts', JSON.stringify(accounts));
      saveActiveSession();
    }
  }

  const titleEl = document.getElementById('dash-title');
  if (titleEl && titleEl.textContent.startsWith('Halo,')) {
    titleEl.textContent = `Halo, ${nama.split(' ')[0]} 👋`;
  }

  // Perbarui inisial avatar
  const avatarEl = document.getElementById('dash-avatar');
  if (avatarEl) {
    const parts = nama.split(' ');
    avatarEl.textContent = parts.length >= 2 ? parts[0][0] + parts[1][0] : parts[0].substring(0, 2);
  }
  updateNavbar();
  saveCurrentUser();
  showToast('Profil berhasil disimpan!', 'check_circle');
}

function resetProfil() {
  if (!currentUser) return;
  document.getElementById('setting-nama').value = currentUser.nama;
  document.getElementById('setting-email').value = currentUser.email;
  document.getElementById('setting-bio').value = 'Pecinta sastra dan kurator buku digital.';
  showToast('Profil direset ke semula', 'refresh');
}

function gantiPassword() {
  const lama = document.getElementById('setting-pw-lama').value;
  const baru = document.getElementById('setting-pw-baru').value;
  const konfirm = document.getElementById('setting-pw-konfirm').value;

  if (!lama) { showToast('Masukkan kata sandi saat ini', 'warning'); return; }
  if (baru.length < 8) { showToast('Kata sandi baru min. 8 karakter', 'warning'); return; }
  if (baru !== konfirm) { showToast('Konfirmasi kata sandi tidak cocok', 'warning'); return; }

  document.getElementById('setting-pw-lama').value = '';
  document.getElementById('setting-pw-baru').value = '';
  document.getElementById('setting-pw-konfirm').value = '';
  showToast('Kata sandi berhasil diperbarui!', 'check_circle');
}

function toggleNotif(el) {
  const isOn = el.dataset.on === 'true';
  const dot = el.querySelector('div');
  if (isOn) {
    el.dataset.on = 'false';
    el.classList.remove('bg-secondary');
    el.classList.add('bg-surface-container-high');
    dot.classList.remove('translate-x-6');
    showToast('Notifikasi dinonaktifkan', 'notifications_off');
  } else {
    el.dataset.on = 'true';
    el.classList.add('bg-secondary');
    el.classList.remove('bg-surface-container-high');
    dot.classList.add('translate-x-6');
    showToast('Notifikasi diaktifkan', 'notifications_active');
  }
}

function konfirmasiHapusAkun() {
  const confirmed = window.confirm('Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan.');
  if (confirmed) {
    if (currentUser) {
      // Hapus dari daftar akun tersimpan
      let registeredAccounts = JSON.parse(localStorage.getItem('accounts') || '[]');
      registeredAccounts = registeredAccounts.filter(a => a.email !== currentUser.email);
      localStorage.setItem('accounts', JSON.stringify(registeredAccounts));
    }
    currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    updateNavbar();
    showToast('Akun telah dihapus. Sampai jumpa!', 'delete_forever');
    setTimeout(() => goTo('beranda'), 1500);
  }
}

// ===== CLOSE MODAL ON BACKDROP (reader & non-auth only) =====
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});
// Esc menutup halaman auth; klik area kosong tidak menutup halaman auth
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.auth-page.open').forEach(m => closeModal(m.id));
  }
});

// ===== BOOK CONTENT DATA (KARYA ASLI) =====
const bookContent = {
  'lentera': {
    title: 'Lentera di Ujung Malam',
    author: 'Wilbert',
    chapters: [
      {
        title: 'Pendahuluan',
        subtitle: 'Sebelum Cahaya Tiba',
        content: `<p style="text-indent:2em;">Malam pertama saya di kota ini terasa seperti tenggelam di lautan tinta. Tidak ada bintang. Tidak ada bulan. Hanya deretan lampu jalanan yang berkedip-kedip seperti mata raksasa yang mengantuk, dan suara klakson yang sesekali merobek kesunyian dari kejauhan.</p>
<p style="text-indent:2em;">Saya datang ke Surabaya dengan satu koper, tiga lembar uang lima puluhan, dan secarik kertas berisi alamat yang sudah hampir tak terbaca karena terlipat terlalu lama. Tidak ada yang menjemput. Tidak ada yang tahu saya datang. Memang begitu rencananya—atau lebih tepatnya, memang tidak ada rencana sama sekali.</p>
<p style="text-indent:2em;">Pak Darmo, pemilik warung kopi di dekat terminal, melihat saya duduk di pinggir trotoar dengan wajah yang pasti sangat kebingungan. Beliau tidak bertanya. Beliau cukup meletakkan segelas kopi hitam di samping saya, duduk di kursi kayu yang sudah berkali-kali diperbaiki, dan berkata:</p>
<p style="font-style:italic; text-align:center; margin:28px 0; font-size:1.05em; color:#353232;">"Malam ini memang gelap, Nak. Tapi lentera tidak pernah menyala sebelum ada yang bersedia memegang sumbunya."</p>
<p style="text-indent:2em;">Saya tidak mengerti apa maksudnya saat itu. Saya terlalu lelah, terlalu lapar, dan terlalu takut untuk berpikir dalam. Tapi kalimat itu menempel di benak saya seperti perangko lama yang lem-nya masih kuat—bertahan melewati bertahun-tahun, melewati berbagai badai, melewati semua saat ketika saya hampir menyerah.</p>
<p style="text-indent:2em;">Buku ini adalah kisah tentang lentera itu. Dan tentang tangan-tangan yang berani memegangnya.</p>`
      },
      {
        title: 'Bab I',
        subtitle: 'Terminal dan Orang-Orang di Dalamnya',
        content: `<h3 style="font-size:1.4em; font-weight:bold; margin-bottom:20px; color:#353232;">Terminal Bungurasih, Pukul 02.47</h3>
<p style="text-indent:2em;">Terminal bus antarkota itu tidak pernah benar-benar tidur. Ia hanya berbaring dengan satu mata terbuka, mengawasi setiap jiwa yang masuk dan keluar dari mulutnya yang lebar. Saya tiba dengan bus malam dari Malang—bus yang kursinya berbau plastik panas dan earphone tetangga sebelah bocor lagu dangdut sepanjang perjalanan.</p>
<p style="text-indent:2em;">Nama saya Rendra Kusuma. Dua puluh tiga tahun. Baru saja dipecat dari pekerjaan pertama saya sebagai staf administrasi di sebuah perusahaan ekspedisi kecil. Alasannya? Saya ketahuan menggunakan waktu makan siang untuk menulis di sebuah kafe—menulis cerita pendek, bukan laporan kerja. Bos saya bilang itu "tidak profesional." Saya tidak sempat membantah karena terlalu sibuk menahan air mata.</p>
<p style="text-indent:2em;">Di terminal itu, saya melihat seorang perempuan paruh baya yang berjualan nasi bungkus dari keranjang bambu. Setiap kali ada bus yang datang, ia berdiri lebih tegak. Setiap kali penumpang berlalu tanpa membeli, ia tetap tersenyum tipis—bukan senyum yang mengiba, melainkan senyum yang seperti berkata: <em>tidak apa-apa, masih ada bus berikutnya.</em></p>
<p style="text-indent:2em;">Saya membeli dua bungkus nasi dari beliau. Satu untuk saya makan sekarang. Satu lagi untuk simpanan, karena saya tidak tahu kapan saya akan punya uang lagi untuk makan.</p>
<p style="text-indent:2em;">"Mau ke mana, Mas?" tanya beliau sambil menghitung uang kembalian.</p>
<p style="text-indent:2em;">"Ke Jalan Kapas Baru," jawab saya. "Ada kos yang katanya murah di sana."</p>
<p style="text-indent:2em;">Beliau mengangguk. "Hati-hati lewat gang-nya malam-malam. Tapi kalau sudah ketemu Bu Ratna di kos nomor tiga belas, bilang kiriman dari Mbak Yeni di terminal. Pasti dapat harga spesial."</p>
<p style="text-indent:2em;">Saya menatapnya. Perempuan yang bahkan tidak saya kenal itu baru saja memberikan saya sesuatu yang lebih berharga dari nasi bungkusnya: sebuah koneksi, sebuah nama, sebuah pintu kecil yang mungkin bisa saya ketuk.</p>
<p style="text-indent:2em;">Itulah pelajaran pertama yang Surabaya ajarkan kepada saya: kebaikan tidak selalu datang dari orang-orang yang mengenal kita. Kadang ia datang dari perempuan paruh baya di terminal bus, pukul tiga pagi, dengan keranjang bambu di tangan dan senyum yang tidak pernah habis.</p>`
      },
      {
        title: 'Bab II',
        subtitle: 'Kos Nomor Tiga Belas',
        content: `<p style="text-indent:2em;">Bu Ratna adalah wanita enam puluh tahun yang tubuhnya mungil tapi suaranya bisa membangunkan seluruh gang. Beliau membukakan pintu dengan sarung batik yang dililitkan di pinggang dan tatapan yang menyelidik—bukan tatapan tidak ramah, melainkan tatapan orang yang sudah terlalu sering dikecewakan dan karena itu belajar untuk menilai orang lebih cepat.</p>
<p style="text-indent:2em;">"Kiriman Mbak Yeni?" tanyanya sambil melihat saya dari atas ke bawah.</p>
<p style="text-indent:2em;">"Iya, Bu."</p>
<p style="text-indent:2em;">Beliau mengangguk pendek, membuka pintu lebih lebar. "Masuk. Kamar paling ujung kosong. Bayar mingguan boleh, bulanan lebih murah. Tapi kalau berisik, mabuk, atau bawa tamu tanpa izin—" Beliau menunjuk jalan keluar dengan ibu jarinya. "Keluar sendiri sebelum saya keluarkan."</p>
<p style="text-indent:2em;">Saya menjanjikan ketiga hal itu tidak akan terjadi. Beliau tidak kelihatan terlalu yakin, tapi membiarkan saya masuk juga.</p>
<p style="text-indent:2em;">Kamar itu berukuran tiga kali empat meter. Ada kasur tipis yang spreinya berbau sabun cuci, lemari kayu yang pintunya tidak menutup sempurna, dan jendela kecil yang menghadap tembok tetangga. Tapi di sudut atas tembok, seseorang sebelumnya telah memasang stiker bintang-bintang glow-in-the-dark yang mungkin sudah bertahun-tahun tidak bersinar.</p>
<p style="text-indent:2em;">Malam itu saya tidur dengan bantal yang agak lembap dan pikiran yang penuh. Saya memikirkan ibu saya di Malang yang sudah lama tidak saya hubungi. Saya memikirkan novel yang sudah setengah jadi di laptop yang baterainya sekarat. Saya memikirkan apakah saya sudah benar-benar gila, meninggalkan pekerjaan—atau lebih tepatnya, diusir dari pekerjaan—dan datang ke kota besar tanpa tujuan yang jelas.</p>
<p style="text-indent:2em;">Sebelum mata saya menutup, saya menatap stiker bintang-bintang di sudut tembok. Mereka tidak bersinar. Cahaya dalam diri mereka sudah habis terpakai.</p>
<p style="text-indent:2em;">Saya mengerti perasaan itu.</p>
<p style="text-indent:2em;">Tapi saya juga tahu—dan entah dari mana keyakinan itu datang—bahwa bintang yang tidak bersinar bukan berarti bintang yang mati. Ia hanya perlu menyerap cahaya lagi. Ia hanya perlu waktu.</p>`
      },
      {
        title: 'Bab III',
        subtitle: 'Warung Kopi Pak Darmo',
        content: `<p style="text-indent:2em;">Warung kopi Pak Darmo berada di mulut gang, tepat di depan pohon beringin tua yang akarnya sudah menjebol trotoar. Bangunannya tidak lebih besar dari kamar kos saya, tapi entah bagaimana selalu penuh. Kursinya plastik semua. Mejanya dari kayu triplek yang dilapisi taplak bergambar rooster. Dan kopi yang disajikan—kopi tubruk hitam pekat yang ampasnya tebal di dasar gelas—adalah kopi terenak yang pernah saya minum seumur hidup.</p>
<p style="text-indent:2em;">Pak Darmo sendiri adalah pria tujuh puluhan dengan kumis putih tebal dan cara berbicara yang selalu terasa tidak terburu-buru, seolah waktu tidak pernah jadi masalah baginya. Saya kemudian tahu bahwa beliau mantan guru SMP yang pensiun dini karena masalah kesehatan, lalu memilih membuka warung kopi bukan karena butuh uang—pensiun beliau cukup—tapi karena, kata beliau sendiri: <em>"Orang yang tidak punya tempat untuk duduk diam dan berpikir adalah orang yang paling berbahaya."</em></p>
<p style="text-indent:2em;">Setiap pagi saya mampir ke warungnya sebelum mencari pekerjaan. Setiap sore saya kembali dengan tangan kosong dan rasa frustrasi yang menggumpal di dada. Pak Darmo tidak pernah bertanya berapa lamaran yang sudah saya kirim, atau berapa yang sudah ditolak. Beliau hanya menuangkan kopi, dan kadang-kadang berbicara—tentang apa saja, tentang politik yang menurutnya "seperti wayang tapi tanpa dalang yang jujur," tentang cuaca, tentang bola, tentang sejarah kota ini yang katanya menyimpan seribu cerita di setiap sudut jalannya.</p>
<p style="text-indent:2em;">Suatu sore, saya datang lebih awal dari biasanya. Warung sedang sepi. Pak Darmo sedang membaca koran lama—edisi yang tampaknya sudah berminggu-minggu—dengan kacamata baca yang tergantung di ujung hidungnya.</p>
<p style="text-indent:2em;">"Pak," kata saya, "boleh saya tanya sesuatu?"</p>
<p style="text-indent:2em;">"Boleh. Tapi tidak semua pertanyaan perlu jawaban."</p>
<p style="text-indent:2em;">Saya diam sebentar. Lalu: "Pak Darmo tidak menyesal berhenti mengajar?"</p>
<p style="text-indent:2em;">Beliau menurunkan koran. Memandang saya dengan mata yang sudah banyak melihat hal-hal yang saya bahkan belum bayangkan.</p>
<p style="text-indent:2em;">"Menyesal itu kata yang salah," ujarnya pelan. "Saya <em>merindukan</em> mengajar. Ada bedanya. Penyesalan itu memandang ke belakang dan ingin mengubah sesuatu. Rindu itu memandang ke belakang dan bersyukur sesuatu pernah ada."</p>
<p style="text-indent:2em;">Malam itu saya menulis enam halaman novel saya—paling banyak dalam satu dudukan sejak berbulan-bulan.</p>`
      },
      {
        title: 'Bab IV',
        subtitle: 'Surat yang Tidak Pernah Terkirim',
        content: `<p style="text-indent:2em;">Di antara tumpukan baju kotor dan buku-buku yang bertumpuk di sudut kamar, saya menemukan sebuah kebiasaan baru: menulis surat. Bukan surat yang dikirim—tidak ada alamat yang saya tulis di amplop, tidak ada perangko yang saya beli—tapi surat-surat panjang yang saya lipat dan simpan di dalam sepatu lama yang sudah tidak saya pakai.</p>
<p style="text-indent:2em;">Saya menulis surat untuk ibu saya. Tentang betapa saya merindukan masakan beliau, terutama soto ayam yang kuahnya bening dan gurih seperti ingatan masa kecil. Tentang bagaimana saya tidak berani menelepon karena tidak tahu harus menjelaskan apa tentang hidup saya yang terasa seperti kalimat yang belum selesai.</p>
<p style="text-indent:2em;">Saya menulis surat untuk mantan bos saya. Surat ini penuh dengan kata-kata yang tidak layak dikutip, tapi juga penuh dengan pertanyaan jujur: apakah benar bahwa menulis cerita di waktu istirahat adalah kesalahan yang lebih besar dari korupsi kecil-kecilan yang semua orang di kantor tahu tapi pura-pura tidak tahu?</p>
<p style="text-indent:2em;">Dan saya menulis surat untuk diri saya sendiri, sepuluh tahun yang akan datang. Saya tidak tahu seperti apa wajah saya di sana—apakah lebih tua dengan cara yang menyenangkan, apakah sudah punya buku yang diterbitkan, apakah sudah menemukan seseorang untuk diajak duduk diam bersama di sore hari. Saya hanya menulis:</p>
<p style="font-style:italic; margin:28px 40px; font-size:1em; color:#333; border-left:3px solid #EB6F2D; padding-left:20px;">Semoga kamu masih menulis. Semoga kamu tidak menyerah waktu semuanya terasa seperti berenang di dalam kolam yang airnya terlalu kental. Semoga kamu ingat malam di terminal itu, dan Mbak Yeni dengan keranjang bambunya, dan Pak Darmo dengan kopinya, dan Bu Ratna dengan tawarannya yang kasar tapi hangat. Semoga kamu ingat bahwa kamu tidak pernah benar-benar sendirian, meskipun terasa begitu.</p>
<p style="text-indent:2em;">Saya melipat surat itu. Memasukkannya ke dalam sepatu kiri. Dan untuk pertama kalinya sejak saya tiba di kota ini, saya tertidur tanpa mimpi buruk.</p>`
      },
      {
        title: 'Bab V',
        subtitle: 'Redaksi Kecil di Lantai Dua',
        content: `<p style="text-indent:2em;">Lowongan itu saya temukan bukan di papan pengumuman, bukan di situs kerja online, melainkan di secarik kertas yang ditempel dengan selotip di tiang listrik depan warung Pak Darmo. Tulisannya tangan, sedikit miring, dengan tinta biru yang sudah memudar:</p>
<p style="text-align:center; font-weight:bold; margin:24px 0; font-size:1.1em; background:#F6F6F6; padding:16px; border-radius:8px;"><em>Dicari: Penulis & Editor Lepas. Jam kerja fleksibel.<br>Kantor: Jl. Kapas Baru No. 47B, lt. 2.<br>Bawa contoh tulisan.</em></p>
<p style="text-indent:2em;">Saya merobek secarik kertas itu. Bukan karena ingin mendaftarkan diri—saya belum berpikir sejauh itu—tapi karena saya tidak ingin orang lain mengambilnya. Naluri yang bodoh, mungkin. Atau mungkin itu sesuatu yang lebih dalam dari naluri.</p>
<p style="text-indent:2em;">Malam itu saya mencetak tiga cerita pendek dari laptop saya. Satu tentang seorang perempuan yang mengoleksi botol-botol kosong karena katanya setiap botol menyimpan suara masa lalunya. Satu tentang seorang kakek yang belajar menggunakan ponsel di usia delapan puluh tahun agar bisa membalas pesan cucunya yang tinggal di luar negeri. Dan satu—cerita yang paling baru, yang saya tulis tiga minggu setelah tiba di Surabaya—tentang seorang pria muda yang datang ke kota asing dan menemukan bahwa kebaikan tidak selalu butuh alasan.</p>
<p style="text-indent:2em;">Pagi-pagi sekali saya naik ke lantai dua nomor 47B. Tangga kayunya berderit. Di balik pintu berpelat nama <em>Aksara Sela</em>, saya menemukan ruangan kecil dengan meja-meja yang dipenuhi tumpukan kertas, dua unit komputer yang sudah tua, dan aroma kopi yang bercampur dengan bau kertas lama—kombinasi yang, bagi saya, terasa seperti aroma surga.</p>
<p style="text-indent:2em;">Ada tiga orang di dalam. Seorang perempuan muda yang rambutnya dikepang dua dan matanya tidak beranjak dari layar. Seorang pria bertubuh kurus yang sedang menelepon sambil makan roti. Dan seorang perempuan paruh baya yang sedang berdiri di depan rak buku dengan punggung menghadap ke saya.</p>
<p style="text-indent:2em;">Perempuan paruh baya itu berbalik. Wajahnya terbuka, ramah, tapi juga langsung ke inti persoalan.</p>
<p style="text-indent:2em;">"Bawa tulisan?"</p>
<p style="text-indent:2em;">Saya menyerahkan tiga lembar cetakan saya. Beliau membaca sekilas halaman pertama. Lalu halaman kedua. Lalu ia duduk dan membaca semuanya.</p>
<p style="text-indent:2em;">Tidak ada yang berbicara selama sepuluh menit itu.</p>
<p style="text-indent:2em;">Ketika ia mendongak, matanya seperti orang yang baru selesai menyelesaikan persamaan matematika yang rumit.</p>
<p style="text-indent:2em;">"Mulai Senin," ujarnya. "Gaji dulu kecil. Tapi kami bayar tepat waktu."</p>
<p style="text-indent:2em;">Saya mengangguk. Tenggorokan saya tercekat. Saya tidak percaya diri untuk berbicara.</p>
<p style="text-indent:2em;">Di luar, langit Surabaya sedang mendung. Tapi di sudut-sudut jalan, pedagang-pedagang kecil sudah membuka lapak mereka. Di ujung gang, warung Pak Darmo sudah mengepulkan asap kopi pertamanya.</p>
<p style="text-indent:2em;">Lentera itu, ternyata, sudah menyala sejak tadi. Saya yang baru menyadarinya.</p>`
      },
      {
        title: 'Epilog',
        subtitle: 'Tiga Tahun Kemudian',
        content: `<p style="text-indent:2em;">Buku kumpulan cerita pendek pertama saya terbit pada musim hujan, tiga tahun setelah malam itu di terminal. Sampulnya berwarna biru tua dengan gambar lentera yang sederhana—ide dari Mas Roni, desainer di Aksara Sela yang kini sudah berkembang menjadi penerbit sungguhan dengan kantor di lantai dua dan lantai tiga.</p>
<p style="text-indent:2em;">Peluncurannya diadakan di warung Pak Darmo. Meja-meja plastik itu kami geser ke tepi. Ada kain spanduk yang dicetak dengan tulisan nama saya—nama saya, yang kelihatan asing dan akrab di saat bersamaan. Ada dua puluh orang yang datang. Mungkin dua puluh lima. Tidak banyak. Tapi Mbak Yeni datang, dengan keranjang bambunya. Bu Ratna datang, dengan sarung batiknya yang sama. Dan Pak Darmo duduk di kursi paling depan dengan kacamata baca di ujung hidung dan ekspresi yang tidak banyak berubah—tenang, tidak terburu-buru, seperti orang yang tahu bahwa waktu tidak perlu dikejar.</p>
<p style="text-indent:2em;">Saya membacakan satu paragraf dari cerita pertama di buku itu—cerita tentang Mbak Yeni, meskipun namanya saya ganti. Ketika saya mendongak, saya melihat beliau mengeringkan sudut matanya dengan ujung jilbabnya.</p>
<p style="text-indent:2em;">Saya juga membacakan surat yang pernah saya tulis untuk diri sendiri, sepuluh tahun ke depan. Sekarang saya tahu bahwa surat itu tidak pernah perlu menunggu sepuluh tahun—ia sudah menjadi kenyataan jauh lebih cepat dari yang saya bayangkan.</p>
<p style="text-indent:2em;">Setelah acara selesai, ketika orang-orang sudah berpamitan dan Pak Darmo sudah mulai menyapu lantai, saya duduk di kursi yang sama dengan malam pertama saya di kota ini. Segelas kopi hitam ada di samping saya. Di langit, tidak ada bintang karena mendung. Tapi untuk pertama kalinya, saya tidak merasa membutuhkan bintang itu.</p>
<p style="text-indent:2em;">Karena lentera yang cukup adalah lentera yang ada di tangan Anda sendiri. Dan Anda tidak perlu menunggu langit cerah untuk mulai berjalan.</p>
<p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>`
      }
    ]
  },
  'garis': {
    title: 'Garis Waktu Peradaban',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Membaca Jejak Waktu', content: `<p style="text-indent:2em;">Peradaban manusia adalah kisah yang tidak pernah selesai ditulis. Setiap generasi menambahkan bab barunya, kadang dengan pena emas kejayaan, kadang dengan tinta hitam kehancuran. Buku ini mengajak Anda berjalan di sepanjang garis waktu itu—bukan sebagai penonton pasif, melainkan sebagai penjelajah yang penasaran.</p><p style="text-indent:2em;">Sejak manusia pertama kali menggoreskan gambar di dinding gua Lascaux sekitar tujuh belas ribu tahun lalu, kita telah menjadi makhluk pencerita. Kita merekam, kita mengingat, kita meneruskan. Dan dalam proses itulah peradaban terbentuk—bukan dari batu bata dan baja semata, melainkan dari kata-kata, simbol, dan ide yang melampaui usia setiap individu yang pernah hidup.</p><p style="text-indent:2em;">Dalam buku ini, kita akan melewati Mesopotamia yang subur di antara dua sungai, menyaksikan Mesir membangun piramida yang hingga kini belum kita pahami sepenuhnya, mengikuti penyebaran ide-ide Yunani yang mengubah cara manusia berpikir, dan akhirnya tiba di era digital kita sendiri—yang mungkin adalah titik balik terpenting dalam sejarah homo sapiens.</p><p style="text-indent:2em;">Setiap peradaban yang runtuh meninggalkan pelajaran. Setiap yang bangkit membawa harapan. Mari kita baca garis waktu ini bersama-sama.</p>` },
      { title: 'Bab I', subtitle: 'Api dan Kata-Kata: Awal Segalanya', content: `<p style="text-indent:2em;">Dua inovasi yang paling mengubah nasib manusia bukanlah roda, bukan pula mesin uap. Keduanya jauh lebih tua dan jauh lebih sederhana: api dan bahasa.</p><p style="text-indent:2em;">Api memberi manusia kemampuan untuk memasak—dan dengan memasak, kita mengekstrak lebih banyak kalori dari makanan yang sama, yang pada akhirnya mendukung perkembangan otak yang lebih besar. Api juga memberi kehangatan, perlindungan dari predator, dan yang mungkin paling penting: titik pertemuan. Di sekitar api, manusia berkumpul dan berbicara.</p><p style="text-indent:2em;">Bahasa memungkinkan sesuatu yang revolusioner: transmisi pengalaman tanpa mengalaminya sendiri. Seorang nenek dapat menceritakan kepada cucunya tentang bahaya buaya di sungai tanpa si cucu harus hampir dimakan terlebih dahulu. Pengetahuan menjadi akumulatif—setiap generasi mewarisi apa yang ditemukan generasi sebelumnya, lalu menambahkan penemuannya sendiri di atasnya.</p><p style="text-indent:2em;">Inilah yang membedakan manusia dari semua spesies lain. Bukan kecerdasan individual—banyak hewan yang sangat cerdas. Melainkan kecerdasan kolektif yang terakumulasi. Kita berdiri di atas bahu raksasa-raksasa yang tidak pernah kita temui, menggunakan alat-alat yang ditemukan oleh orang-orang yang tulang belulangnya sudah menjadi debu ribuan tahun lalu.</p>` },
      { title: 'Bab II', subtitle: 'Mesopotamia: Ketika Manusia Mulai Berhitung', content: `<p style="text-indent:2em;">Di antara Sungai Tigris dan Eufrat, di wilayah yang kini menjadi Irak, lahirlah apa yang banyak sejarawan sebut sebagai "buaian peradaban." Kota-kota pertama dunia berdiri di sini—Uruk, Ur, Nippur—dengan populasi ribuan jiwa yang hidup berdampingan dalam kompleksitas sosial yang sebelumnya tidak pernah ada.</p><p style="text-indent:2em;">Untuk mengelola kompleksitas ini, manusia butuh sesuatu yang baru: sistem pencatatan. Dan dari kebutuhan praktis inilah tulisan lahir. Bukan sebagai seni, bukan sebagai ekspresi jiwa—melainkan sebagai alat akuntansi. Tablet tanah liat pertama yang ditemukan berisi daftar: berapa karung gandum, berapa ekor kambing, berapa liter bir yang masuk dan keluar dari gudang kuil.</p><p style="text-indent:2em;">Dari daftar-daftar sederhana ini, lambat laun berkembanglah kemampuan untuk menuliskan sesuatu yang lebih abstrak: hukum. Kode Hammurabi, diukir pada sebuah tiang batu setinggi dua meter lebih sekitar 1750 SM, adalah salah satu kumpulan hukum tertulis tertua yang masih bertahan. Isinya mengatur segalanya—dari upah pekerja hingga konsekuensi bagi pria yang mematahkan tulang orang lain ("tulangnya sendiri akan dipatahkan").</p><p style="text-indent:2em;">Mesopotamia mengajarkan kita bahwa peradaban, pada dasarnya, adalah kesepakatan. Kesepakatan bahwa kita akan hidup bersama dengan aturan-aturan tertentu, bahwa kita akan percaya pada hal-hal yang tidak selalu bisa kita buktikan—nilai mata uang, kekuasaan raja, janji tuhan. Peradaban adalah fiksi yang kita percaya bersama-sama. Dan kekuatannya terletak tepat di sana: pada bersama-samanya itu.</p>` },
      { title: 'Bab III', subtitle: 'Yunani Kuno: Ketika Manusia Berani Bertanya', content: `<p style="text-indent:2em;">Sesuatu yang luar biasa terjadi di sebuah semenanjung berbatu di tepi Laut Aegea, sekitar dua ribu lima ratus tahun lalu. Sekelompok orang mulai mengajukan pertanyaan yang tidak pernah benar-benar ditanyakan sebelumnya—bukan "apa yang diinginkan para dewa?" melainkan "bagaimana sebenarnya alam semesta ini bekerja?"</p><p style="text-indent:2em;">Thales dari Miletus berpendapat bahwa segala sesuatu terbuat dari air. Anaximander menyatakan bahwa alam semesta terbentuk dari prinsip yang tidak terbatas yang ia sebut <em>apeiron</em>. Democritus berteori bahwa materi terdiri dari partikel-partikel terkecil yang tidak dapat dibagi—ia menyebutnya <em>atomos</em>, yang berarti "tidak dapat dipotong."</p><p style="text-indent:2em;">Mereka semua salah dalam detailnya. Tapi mereka benar dalam sesuatu yang jauh lebih penting: bahwa alam semesta dapat dipahami melalui nalar manusia, bukan hanya melalui mitos dan kepercayaan. Bahwa pertanyaan lebih berharga dari jawaban yang prematur. Bahwa keraguan bukan kelemahan, melainkan fondasi pengetahuan.</p><p style="text-indent:2em;">Socrates tidak menulis apa pun. Pengaruhnya kita ketahui hanya melalui tulisan muridnya, Plato—yang sendirinya memiliki murid bernama Aristoteles. Rantai intelektual tiga generasi ini memengaruhi hampir setiap aspek pemikiran Barat selama dua milenium sesudahnya: logika, etika, politik, sains, metafisika.</p><p style="text-indent:2em;">Warisan terbesar Yunani bukan bangunan-bangunan indahnya, bukan pula kisah-kisah mitosnya yang dramatis. Warisan terbesarnya adalah budaya bertanya—dan keberanian untuk tidak puas dengan jawaban yang mudah.</p>` },
      { title: 'Epilog', subtitle: 'Kita dan Garis Waktu Itu', content: `<p style="text-indent:2em;">Di mana kita berdiri dalam garis waktu panjang peradaban manusia? Pertanyaan ini lebih penting dari yang tampaknya.</p><p style="text-indent:2em;">Kita hidup di era yang oleh banyak sejarawan disebut sebagai titik infleksi—momen ketika kurva sejarah mulai berbelok tajam ke arah yang tidak dapat kita prediksi dengan cara-cara lama. Kecerdasan buatan, perubahan iklim, rekayasa genetika, dan konektivitas global yang belum pernah ada sebelumnya: ini bukan sekadar perkembangan teknologi. Ini adalah perubahan fundamental pada kondisi dasar keberadaan manusia.</p><p style="text-indent:2em;">Mesopotamia mengajarkan kita bahwa kesepakatan adalah fondasi peradaban. Yunani mengajarkan kita bahwa bertanya adalah cara kita maju. Roma mengajarkan kita bahwa bahkan yang terkuat pun bisa runtuh jika melupakan nilai-nilai yang membuatnya kuat. Dan sejarah modern mengajarkan kita bahwa kemajuan dan kemunduran bukan garis lurus—ia bergelombang, kadang melonjak, kadang terjun bebas.</p><p style="text-indent:2em;">Yang membedakan kita dari semua generasi sebelumnya adalah bahwa kita, untuk pertama kalinya, memiliki alat untuk membaca seluruh garis waktu itu sekaligus. Kita dapat belajar dari semua kegagalan dan semua keberhasilan umat manusia dalam rentang ribuan tahun, dalam waktu yang jauh lebih singkat dari yang dibutuhkan generasi-generasi sebelumnya.</p><p style="text-indent:2em;">Pertanyaannya bukan apakah kita akan membentuk peradaban berikutnya. Kita sudah melakukannya, setiap hari, dengan setiap pilihan yang kita ambil. Pertanyaannya adalah: peradaban seperti apa yang ingin kita wariskan?</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'tenang': {
    title: 'Ketenangan di Era Bising',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Dunia yang Tidak Pernah Diam', content: `<p style="text-indent:2em;">Ponsel Anda berbunyi rata-rata empat puluh tujuh kali per hari. Setiap pagi Anda terbangun bukan oleh cahaya matahari yang merayap masuk, melainkan oleh alarm yang memaksa tubuh Anda keluar dari siklus tidurnya sebelum selesai. Sepanjang hari, otak Anda diekspos pada ribuan potongan informasi—berita, iklan, pesan, notifikasi—yang sebagian besar tidak pernah Anda minta.</p><p style="text-indent:2em;">Ini bukan dunia yang otak manusia berevolusi untuk menghadapinya. Sistem saraf kita dirancang untuk lingkungan yang jauh lebih tenang—sabana Afrika, hutan tropis, pinggir sungai yang mengalir pelan. Kita adalah makhluk yang membutuhkan keheningan, yang butuh momen berhenti untuk memproses dan memaknai pengalaman.</p><p style="text-indent:2em;">Buku ini bukan tentang meninggalkan dunia modern. Ia tentang belajar hidup di dalamnya tanpa kehilangan diri sendiri.</p>` },
      { title: 'Bab I', subtitle: 'Apa yang Kita Sebut "Sibuk"', content: `<p style="text-indent:2em;">Ada paradoks yang menarik di zaman kita: semakin banyak alat yang dirancang untuk menghemat waktu kita, semakin kita merasa tidak punya waktu. Mesin cuci, microwave, email, pesan instan—semua ini seharusnya membebaskan kita. Tapi nyatanya, kita lebih kelelahan dari generasi sebelumnya yang mencuci baju dengan tangan dan harus menunggu seminggu untuk mendapat balasan surat.</p><p style="text-indent:2em;">Penelitian menunjukkan bahwa "kepadatan aktivitas" yang kita alami saat ini menciptakan kondisi yang secara neurologis sangat mirip dengan stres kronis. Kortisol—hormon stres—yang seharusnya melonjak hanya dalam situasi bahaya nyata, kini hampir selalu berada di level tinggi pada kebanyakan orang dewasa perkotaan.</p><p style="text-indent:2em;">Yang lebih mengkhawatirkan: banyak dari kita sudah tidak bisa membedakan lagi antara sibuk yang produktif dan sibuk yang sekadar sibuk. Kita mengisi setiap celah waktu dengan aktivitas—scroll media sosial, podcast, video pendek—seolah-olah diam adalah sesuatu yang harus dihindari. Seolah-olah pikiran yang tidak terstimulasi adalah pikiran yang membuang-buang waktu.</p><p style="text-indent:2em;">Padahal, justru di saat itulah otak bekerja paling kreatif. Justru di saat itulah ia memproses, menghubungkan, dan menghasilkan wawasan yang tidak akan pernah muncul di tengah kebisingan.</p>` },
      { title: 'Bab II', subtitle: 'Seni Hadir Sepenuhnya', content: `<p style="text-indent:2em;">Ada sebuah eksperimen sederhana yang saya lakukan setiap kali memberi workshop: saya minta peserta untuk duduk diam selama lima menit, tanpa ponsel, tanpa melakukan apa pun, tanpa mencoba "meditasi" dalam arti formal. Hanya duduk dan diam.</p><p style="text-indent:2em;">Sebagian besar orang menganggap ini mudah—sampai mereka mencobanya. Di menit pertama, sudah banyak yang gelisah. Di menit kedua, tangan mereka refleks mencari ponsel. Di menit ketiga, sebagian sudah menyerah.</p><p style="text-indent:2em;">Kita telah kehilangan kemampuan untuk duduk bersama diri sendiri. Dan ini bukan hal kecil. Kemampuan untuk hadir sepenuhnya—dalam percakapan, dalam pengalaman, dalam keheningan—adalah salah satu fondasi kesehatan mental yang paling sering diabaikan.</p><p style="text-indent:2em;"><em>Mindfulness</em>—kata yang sudah terlalu sering digunakan sampai kehilangan maknanya—pada dasarnya hanya ini: perhatian yang diarahkan dengan sengaja pada momen ini, tanpa menghakimi. Bukan meditasi rumit berjam-jam. Bukan retreat mahal di Bali. Hanya keputusan, berulang kali sepanjang hari, untuk tidak membiarkan pikiran Anda berada di tempat lain.</p><p style="text-indent:2em;">Makan sambil benar-benar merasakan makanan yang Anda makan. Berbicara dengan seseorang sambil benar-benar mendengarkan—bukan sambil menyiapkan respons Anda. Berjalan sambil merasakan tanah di bawah kaki Anda. Hal-hal kecil ini bukan kemewahan. Mereka adalah hak asasi yang perlahan-lahan kita lepaskan tanpa sadar.</p>` },
      { title: 'Epilog', subtitle: 'Mulai dari Satu Menit', content: `<p style="text-indent:2em;">Anda tidak perlu mengubah seluruh hidup Anda untuk menemukan ketenangan. Anda tidak perlu pensiun ke pegunungan atau membuang ponsel Anda ke laut.</p><p style="text-indent:2em;">Mulailah dari satu menit. Satu menit di pagi hari, sebelum menyentuh ponsel, untuk duduk diam dan memperhatikan napas Anda. Satu menit di malam hari, sebelum tidur, untuk tidak melakukan apa pun selain berbaring dan menyadari bahwa hari ini sudah selesai dan itu cukup.</p><p style="text-indent:2em;">Ketenangan bukan kondisi yang harus Anda capai. Ia adalah keterampilan yang harus Anda latih. Dan seperti semua keterampilan, ia tumbuh dengan latihan yang konsisten—bukan latihan yang sempurna.</p><p style="text-indent:2em;">Di dunia yang tidak pernah diam, memilih untuk tenang adalah tindakan yang berani. Ini bukan kelemahan. Ini adalah perlawanan yang paling dalam.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'bayang': {
    title: 'Bayang Terakhir',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Sebelum Hujan', content: `<p style="text-indent:2em;">Satu jam sebelum mayat itu ditemukan, Detektif Amara Suhendra sedang minum teh di warung pinggir jalan dan memikirkan apakah ia harus menelepon adiknya yang sudah tiga bulan tidak mengangkat ponselnya.</p><p style="text-indent:2em;">Langit di atas Jakarta Selatan berwarna abu-abu seperti ingatan lama—tidak gelap, tidak terang, hanya tidak punya komitmen. Amara tidak suka cuaca seperti ini. Terlalu mirip dengan keadaan hidupnya sendiri belakangan: tidak buruk, tidak baik, hanya berada di limbo yang tidak menyenangkan.</p><p style="text-indent:2em;">Ponselnya bergetar. Bukan adiknya. Tentu saja bukan adiknya.</p><p style="text-indent:2em;">Nomor kantor. Nomor yang artinya seseorang sudah mati atau seseorang hampir mati atau seseorang menginginkan orang lain mati. Amara meneguk habis tehnya—panas dan manis, persis seperti yang ia butuhkan—lalu mengangkat telepon itu.</p><p style="text-indent:2em;">"Di mana?" tanyanya, tanpa basa-basi.</p><p style="text-indent:2em;">Jawaban yang ia terima membuat tangannya berhenti bergerak.</p><p style="text-indent:2em;">Alamat itu. Ia kenal alamat itu.</p>` },
      { title: 'Bab I', subtitle: 'TKP', content: `<p style="text-indent:2em;">Rumah itu berdiri di jalan yang tenang, di antara pohon-pohon angsana yang sudah cukup tua untuk memiliki kenangan sendiri. Cat temboknya krem dengan aksen coklat—pilihan warna orang yang lebih suka aman daripada berani. Pagar besinya hitam, bercat ulang tidak lama lalu, masih mengkilap di bawah lampu jalan yang baru menyala.</p><p style="text-indent:2em;">Amara berdiri di luar garis polisi dan memandang rumah itu selama tiga puluh detik penuh sebelum melangkah masuk. Ia butuh tiga puluh detik itu untuk mempersiapkan diri—untuk memisahkan Amara-yang-pernah-mengenal-tempat-ini dari Amara-yang-harus-menginvestigasi-apa-yang-terjadi-di-dalamnya.</p><p style="text-indent:2em;">Korban ditemukan di ruang kerja di lantai dua. Pria, lima puluh dua tahun, duduk di kursi dengan kepala tertunduk seolah tertidur—kecuali tidak ada orang yang tidur dengan cara seperti itu. Tidak ada tanda kekerasan fisik yang jelas. Tidak ada tanda masuk paksa. Ekspresi wajahnya—selama masih bisa dibaca—terlihat lebih seperti terkejut daripada ketakutan.</p><p style="text-indent:2em;">"Dokter forensik bilang kemungkinan cardiac arrest," kata rekan Amara, Fikri, dari dekat jendela. "Tapi ada yang aneh."</p><p style="text-indent:2em;">"Apa?"</p><p style="text-indent:2em;">"Di meja. Foto itu."</p><p style="text-indent:2em;">Amara mendekati meja. Ada foto di sana—foto lama, dicetak di atas kertas yang sudah menguning. Gambarnya sederhana: dua orang berdiri di depan gedung tua, keduanya tersenyum.</p><p style="text-indent:2em;">Salah satunya adalah korban, tampak dua puluh tahun lebih muda.</p><p style="text-indent:2em;">Yang satunya lagi—Amara menarik napas panjang. Yang satunya lagi adalah ayahnya sendiri.</p>` },
      { title: 'Bab II', subtitle: 'Pertanyaan yang Salah', content: `<p style="text-indent:2em;">Amara menghabiskan malam itu di kantor, bukan mengerjakan kasus—atau lebih tepatnya, tidak hanya mengerjakan kasus—melainkan juga mencari tahu hal yang seharusnya tidak perlu ia cari tahu: seberapa jauh hubungan antara korban dan ayahnya.</p><p style="text-indent:2em;">Hasilnya tidak menenangkan. Keduanya pernah bekerja di lembaga yang sama dua puluh tiga tahun lalu. Lembaga yang sudah tutup sejak lima belas tahun lalu, dalam kondisi yang, dari dokumen-dokumen yang Amara temukan, terasa seperti "ditutup dengan tergesa-gesa."</p><p style="text-indent:2em;">Amara adalah detektif yang baik justru karena ia bisa membedakan antara instingnya sebagai anak dan logikanya sebagai penyidik. Tapi malam ini, untuk pertama kali dalam kariernya yang panjang, ia tidak yakin batas itu masih bisa dipertahankan.</p><p style="text-indent:2em;">Ponselnya bergetar. Kali ini bukan kantor. Nomor tidak dikenal.</p><p style="text-indent:2em;">Ia mengangkat. Keheningan selama tiga detik. Lalu suara yang ia sudah lama tidak dengar.</p><p style="text-indent:2em;">"Amara." Bukan pertanyaan. Bukan penyambutan. Hanya namanya, diucapkan seperti seseorang yang baru menemukan sesuatu yang sudah lama hilang. "Jangan lanjutkan kasus ini."</p><p style="text-indent:2em;">Sambungan terputus sebelum ia bisa menjawab.</p><p style="text-indent:2em;">Amara menatap ponselnya selama lama. Lalu ia membuka laptopnya dan mulai mengetik lebih cepat dari sebelumnya.</p>` },
      { title: 'Epilog', subtitle: 'Setelah Hujan', content: `<p style="text-indent:2em;">Kebenaran, seperti biasa, lebih rumit dari yang ingin kita percaya.</p><p style="text-indent:2em;">Ayahnya tidak bersalah—tidak dalam cara yang Amara paling takutkan. Tapi ia menyimpan rahasia. Rahasia tentang apa yang terjadi di lembaga itu dua puluh tiga tahun lalu, tentang mengapa tiga orang yang pernah bekerja di sana meninggal dalam satu dekade terakhir dengan cara yang terlalu kebetulan untuk betul-betul kebetulan.</p><p style="text-indent:2em;">Rahasia yang, ketika akhirnya ia ceritakan kepada Amara—dalam percakapan panjang di dapur rumahnya, ditemani kopi dan keheningan yang canggung—ternyata adalah rahasia yang dibawa oleh orang yang benar-benar ingin melindungi seseorang. Bukan selalu dengan cara yang benar. Tapi dengan niat yang tidak bisa Amara tolak sepenuhnya.</p><p style="text-indent:2em;">Kasusnya ditutup. Bukan karena tidak ada yang bisa dilakukan, tapi karena orang yang paling bertanggung jawab sudah mati—sudah lama mati—dan membangunkan kembali semuanya hanya akan menyakiti orang-orang yang tidak perlu disakiti lagi.</p><p style="text-indent:2em;">Amara menelepon adiknya malam itu. Kali ini diangkat.</p><p style="text-indent:2em;">"Sudah lama tidak mendengar suaramu," kata adiknya.</p><p style="text-indent:2em;">"Aku tahu," jawab Amara. "Maaf."</p><p style="text-indent:2em;">Kadang-kadang, bayang terakhir yang harus kita hadapi bukanlah bayang orang lain. Melainkan bayang dari pilihan-pilihan kita sendiri yang sudah lama kita tinggalkan di sudut yang tidak mau kita datangi.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'terang': {
    title: 'Melihat Terang',
    author: 'Wilbert',
    chapters: [
      { title: 'Pembuka', subtitle: 'Tentang Cahaya yang Kita Cari', content: `<p style="text-indent:2em;">Semua filsafat, pada akhirnya, adalah usaha untuk menjawab satu pertanyaan: bagaimana kita harus hidup? Pertanyaan ini tampak sederhana. Tapi ia memiliki kedalaman yang tidak berbatas, kedalaman yang generasi demi generasi para pemikir telah menyelam ke dalamnya dan tidak satu pun yang keluar dengan jawaban yang memuaskan semua orang.</p><p style="text-indent:2em;">Mungkin memang bukan jawaban yang kita butuhkan. Mungkin yang kita butuhkan adalah pertanyaan yang lebih baik.</p><p style="text-indent:2em;">Buku ini tidak akan memberi Anda jawaban. Ia hanya akan menemani Anda berjalan di lorong-lorong gelap pertanyaan itu, menyalakan lampu kecil di sana-sini, berharap bahwa cahaya yang redup itu cukup untuk membuat Anda tidak tersandung.</p>` },
      { title: 'Bab I', subtitle: 'Stoikisme: Kebebasan di Dalam Penjara', content: `<p style="text-indent:2em;">Marcus Aurelius adalah kaisar Romawi—orang dengan kekuasaan nyaris mutlak atas jutaan jiwa. Tapi tulisan-tulisannya, yang kita kenal sebagai <em>Meditations</em>, menunjukkan seorang manusia yang terus-menerus berjuang melawan godaan, kemarahan, kesombongan, dan rasa takut.</p><p style="text-indent:2em;">Ia menulis bukan untuk dipublikasikan, melainkan untuk dirinya sendiri. Sebagai pengingat. Sebagai latihan. "Anda memiliki kekuasaan atas pikiran Anda, bukan peristiwa di luar," tulisnya. "Sadari ini, dan Anda akan menemukan kekuatan."</p><p style="text-indent:2em;">Stoikisme mengajarkan perbedaan fundamental antara apa yang ada dalam kendali kita dan apa yang tidak. Yang ada dalam kendali kita: pikiran kita, respons kita, nilai-nilai kita. Yang tidak ada dalam kendali kita: hampir semua hal yang terjadi di luar kulit kita. Orang lain, cuaca, ekonomi, kesehatan fisik kita sekalipun.</p><p style="text-indent:2em;">Kebijaksanaan, menurut kaum Stoa, adalah kemampuan untuk tidak menghabiskan energi emosional untuk hal-hal yang tidak dalam kendali kita. Bukan berarti tidak peduli—justru sebaliknya: dengan tidak diperbudak oleh apa yang tidak bisa kita kendalikan, kita bisa memusatkan perhatian pada apa yang benar-benar bisa kita pengaruhi.</p><p style="text-indent:2em;">Di era yang penuh ketidakpastian seperti sekarang, ada sesuatu yang sangat melegakan dari kebijaksanaan kuno ini.</p>` },
      { title: 'Bab II', subtitle: 'Eksistensialisme: Kebebasan yang Menakutkan', content: `<p style="text-indent:2em;">Jean-Paul Sartre pernah berkata bahwa manusia "dikutuk untuk bebas." Kalimat ini terdengar paradoks—bagaimana kebebasan bisa menjadi kutukan?—tapi Sartre menjelaskan: kita tidak memilih untuk lahir, tidak memilih kondisi-kondisi dasarnya, tidak memilih banyak hal yang menimpa kita. Tapi dalam semua ketidakbebasan itu, kita selalu bebas untuk memilih bagaimana kita merespons. Dan kebebasan itulah yang berat.</p><p style="text-indent:2em;">Karena jika kita bebas, kita bertanggung jawab. Atas siapa kita. Atas apa yang kita lakukan. Atas makna yang kita berikan atau tidak kita berikan pada kehidupan kita.</p><p style="text-indent:2em;">Banyak orang lari dari kebebasan ini—apa yang Erich Fromm sebut sebagai "pelarian dari kebebasan"—dengan membiarkan orang lain menentukan siapa mereka, apa yang harus mereka percayai, bagaimana seharusnya mereka hidup. Ini lebih nyaman. Ini menghilangkan kecemasan dari pertanyaan-pertanyaan sulit itu.</p><p style="text-indent:2em;">Tapi Sartre dan para eksistensialis mengingatkan kita bahwa kenyamanan itu ada harganya: kita menjadi tidak otentik. Kita hidup sebagai karakter yang dimainkan oleh ekspektasi orang lain, bukan sebagai diri kita yang sesungguhnya—yang bahkan kita sendiri mungkin belum sepenuhnya tahu seperti apa.</p>` },
      { title: 'Epilog', subtitle: 'Satu Langkah ke Arah Terang', content: `<p style="text-indent:2em;">Saya tidak tahu bagaimana Anda harus hidup. Tidak ada yang tahu—tidak Aristoteles, tidak Kant, tidak Sartre, tidak Marcus Aurelius. Mereka semua hanya menawarkan alat-alat berpikir yang, jika digunakan dengan jujur, mungkin membantu Anda menemukan jawaban yang tepat untuk hidup Anda yang spesifik ini.</p><p style="text-indent:2em;">Yang saya tahu: pertanyaan-pertanyaan besar layak ditanyakan. Hidup yang tidak pernah dipertanyakan—seperti kata Socrates—tidak layak untuk dijalani. Bukan karena hidup seperti itu pasti salah, melainkan karena hidup yang dipertanyakan adalah hidup yang dimiliki sepenuhnya. Bukan hidup yang sekadar terjadi pada kita.</p><p style="text-indent:2em;">Jadilah penasaran tentang mengapa Anda percaya pada apa yang Anda percaya. Jadilah penasaran tentang apakah nilai-nilai yang Anda pegang sungguh-sungguh milik Anda atau sekadar warisan yang tidak pernah Anda periksa. Jadilah penasaran tentang apa yang akan Anda sesali jika semuanya berakhir besok.</p><p style="text-indent:2em;">Terang itu ada. Ia tidak selalu mudah ditemukan, tidak selalu menyilaukan, tidak selalu membuat segala sesuatu menjadi jelas seketika. Tapi ia ada. Dan kadang-kadang, satu langkah kecil ke arahnya sudah cukup untuk membuat kita terus berjalan.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'logika': {
    title: 'Logika & Paradoks',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Ketika Logika Memakan Dirinya Sendiri', content: `<p style="text-indent:2em;">Pertimbangkan pernyataan berikut: "Kalimat ini salah."</p><p style="text-indent:2em;">Jika kalimat itu benar, maka apa yang ia katakan—bahwa ia salah—adalah benar, yang berarti ia memang salah. Tapi jika ia salah, maka apa yang ia katakan adalah tidak benar, yang berarti ia sebenarnya benar. Yang berarti salah. Yang berarti benar...</p><p style="text-indent:2em;">Selamat datang di dunia paradoks. Di mana logika, alat paling tajam yang dimiliki nalar manusia, kadang-kadang memotong dirinya sendiri.</p><p style="text-indent:2em;">Buku ini adalah perjalanan ke wilayah-wilayah perbatasan logika—tempat-tempat di mana aturan-aturan yang biasanya kita andalkan mulai runtuh, di mana intuisi kita menipu kita, di mana pertanyaan lebih penting dari jawaban. Tapi ini bukan perjalanan tanpa tujuan. Justru dengan menghadapi batas-batas logika, kita memahami kekuatannya dengan lebih baik.</p>` },
      { title: 'Bab I', subtitle: 'Paradoks Liar: Dari Zeno hingga Russell', content: `<p style="text-indent:2em;">Zeno dari Elea, filsuf Yunani abad kelima SM, punya cara yang menyebalkan untuk membuktikan bahwa gerakan itu tidak mungkin. Ambil contoh Achilles dan kura-kura: Achilles berlari sepuluh kali lebih cepat dari kura-kura, tapi jika kura-kura diberi keunggulan awal, Achilles tidak akan pernah bisa menyusulnya. Mengapa? Karena setiap kali Achilles mencapai posisi kura-kura sebelumnya, kura-kura sudah maju sedikit lagi. Dan sedikit lagi. Dan sedikit lagi—sampai tak terhingga.</p><p style="text-indent:2em;">Secara intuitif kita tahu ini salah. Tentu Achilles bisa menyusul kura-kura! Tapi argumen logis Zeno sulit dibantah—sampai matematika modern datang dengan konsep <em>konvergensi deret tak berhingga</em> untuk menyelesaikannya.</p><p style="text-indent:2em;">Bertrand Russell, dua ribu tahun kemudian, menemukan paradoks yang mengguncang fondasi matematika itu sendiri: paradoks himpunan yang memuat semua himpunan yang tidak memuat dirinya sendiri. Apakah himpunan itu memuat dirinya sendiri? Jika ya, ia seharusnya tidak. Jika tidak, ia seharusnya iya.</p><p style="text-indent:2em;">Paradoks ini—yang tampak seperti permainan kata-kata—ternyata menghancurkan proyek ambisius Gottlob Frege untuk membangun matematika di atas fondasi logika yang sempurna. Dan dari reruntuhan itu, lahirlah pemahaman baru yang lebih kaya tentang apa yang bisa dan tidak bisa dicapai oleh sistem formal.</p>` },
      { title: 'Epilog', subtitle: 'Batas sebagai Undangan', content: `<p style="text-indent:2em;">Kurt Gödel, pada 1931, membuktikan sesuatu yang mengejutkan: dalam sistem matematika formal yang cukup kuat, selalu ada pernyataan yang benar tapi tidak bisa dibuktikan dalam sistem itu sendiri. Ketidaklengkapan bukan cacat yang bisa diperbaiki—ia adalah sifat bawaan dari setiap sistem yang cukup ekspresif.</p><p style="text-indent:2em;">Ini terdengar suram. Tapi saya membacanya sebaliknya: sebagai undangan. Undangan untuk tidak berhenti di batas sistem yang kita miliki, untuk terus mencari, untuk menyadari bahwa ketidaktahuan kita bukan kegagalan melainkan peta dari semua yang masih menunggu untuk dijelajahi.</p><p style="text-indent:2em;">Paradoks bukan musuh logika. Ia adalah tanda bahwa kita sedang berada di perbatasan yang menarik—tempat di mana pemikiran kita sedang berkembang, bukan runtuh.</p><p style="text-indent:2em;">Dan tidak ada tempat yang lebih menarik untuk berdiri dari perbatasan itu.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'arsitektur': {
    title: 'Arsitektur Informasi Digital',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Mengapa Informasi Perlu Diarsitekturkan', content: `<p style="text-indent:2em;">Setiap hari, umat manusia menghasilkan sekitar 2,5 kuintiliun byte data. Angka ini sulit dibayangkan: jika Anda menumpuk semua data itu sebagai lembar kertas, tumpukan itu akan mencapai bulan dan kembali lebih dari lima ribu kali.</p><p style="text-indent:2em;">Tapi data saja tidak berguna. Yang mengubah data menjadi berguna adalah <em>organisasi</em>—cara kita memilah, menata, menghubungkan, dan menyajikan data itu sehingga manusia (dan mesin) bisa menemukan apa yang mereka cari, dalam waktu yang masuk akal, tanpa frustrasi.</p><p style="text-indent:2em;">Inilah yang dimaksud arsitektur informasi: desain yang disengaja dari ruang-ruang informasi untuk memudahkan navigasi, pemahaman, dan penggunaan. Ia adalah jembatan antara data mentah dan manusia yang membutuhkannya.</p><p style="text-indent:2em;">Buku ini adalah panduan komprehensif bagi siapa pun yang bekerja dengan sistem informasi digital—dari desainer UX dan pengembang web hingga manajer konten dan arsitek sistem enterprise.</p>` },
      { title: 'Bab I', subtitle: 'Taksonomi: Seni Mengklasifikasi', content: `<p style="text-indent:2em;">Manusia telah mengklasifikasi hal-hal jauh sebelum ada internet. Carolus Linnaeus menciptakan sistem binomial nomenklatur untuk tumbuhan dan hewan pada abad ke-18. Perpustakaan Kongres Amerika mengembangkan sistem klasifikasi yang masih digunakan di ribuan perpustakaan dunia. Apotek menata obat-obatan berdasarkan jenis dan penggunaan.</p><p style="text-indent:2em;">Dalam dunia digital, taksonomi adalah tulang punggung dari hampir semua sistem informasi yang efektif. Situs e-commerce yang baik memiliki hierarki kategori yang logis—Anda bisa menemukan "sepatu lari pria ukuran 42" dalam tiga klik atau kurang. Situs yang buruk membuat Anda berkeliling selama sepuluh menit dan akhirnya menyerah.</p><p style="text-indent:2em;">Prinsip dasar taksonomi yang baik: <em>mutually exclusive, collectively exhaustive</em>—setiap item jatuh ke dalam tepat satu kategori, dan semua item tercakup oleh sistem kategorisasi itu. Dalam praktik, ini ideal yang sulit dicapai—tapi ia adalah bintang panduan yang berguna.</p><p style="text-indent:2em;">Yang sering diabaikan desainer pemula: kategorisasi yang baik harus berbasis pada mental model pengguna, bukan pada struktur internal organisasi yang membuatnya. Pengguna tidak peduli bagaimana departemen Anda dibagi. Mereka peduli bisa menemukan apa yang mereka butuhkan.</p>` },
      { title: 'Epilog', subtitle: 'Masa Depan Arsitektur Informasi', content: `<p style="text-indent:2em;">Kecerdasan buatan mengubah lanskap arsitektur informasi dengan cara yang belum sepenuhnya kita pahami. Mesin pembelajaran memungkinkan sistem untuk mengorganisasi dan merekomendasikan informasi secara dinamis—berbeda untuk setiap pengguna, beradaptasi dengan pola penggunaan individual.</p><p style="text-indent:2em;">Ini membuka kemungkinan baru yang menakjubkan. Tapi ia juga menghadirkan tantangan baru: bagaimana kita memastikan bahwa personalisasi algoritmik tidak menciptakan gelembung informasi yang menyempitkan pemahaman kita tentang dunia? Bagaimana kita menjaga transparansi tentang bagaimana informasi dipilih dan disajikan kepada kita?</p><p style="text-indent:2em;">Arsitektur informasi yang baik di era AI bukan hanya tentang menemukan apa yang dicari pengguna. Ia juga tentang membantu pengguna menemukan apa yang tidak mereka tahu mereka butuhkan—kejutan-kejutan produktif, koneksi-koneksi tak terduga, perspektif-perspektif yang memperluas.</p><p style="text-indent:2em;">Pada akhirnya, tujuan dari semua arsitektur informasi yang baik sama seperti tujuan dari semua desain yang baik: menghilangkan dirinya sendiri. Sistem yang dirancang dengan sempurna terasa tidak seperti sistem sama sekali—ia terasa seperti pemikiran yang mengalir dengan lancar dari kepala Anda ke layar dan kembali.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'arsip': {
    title: 'Arsip Nusantara',
    author: 'Wilbert',
    chapters: [
      { title: 'Kata Pengantar', subtitle: 'Menyelamatkan yang Tersisa', content: `<p style="text-indent:2em;">Arsip adalah ingatan kolektif sebuah bangsa. Ia menyimpan bukan hanya fakta dan tanggal, melainkan juga suara—suara raja dan petani, suara perang dan perdamaian, suara cinta yang dituangkan dalam surat, suara protes yang diukir dalam batu. Tanpa arsip, sejarah menjadi cerita yang ditulis ulang oleh mereka yang menang.</p><p style="text-indent:2em;">Nusantara—kepulauan yang kini kita kenal sebagai Indonesia—memiliki warisan arsip yang kaya dan tragis. Kaya karena ribuan tahun peradaban meninggalkan jejak yang luar biasa: prasasti batu, naskah daun lontar, dokumen VOC, surat-surat revolusi. Tragis karena begitu banyak dari jejak-jejak itu yang sudah hilang—dimakan waktu, dibakar perang, terendam banjir, atau sekadar diabaikan sampai hancur sendiri.</p><p style="text-indent:2em;">Buku ini adalah upaya untuk menghadirkan kembali sebagian dari yang tersisa—untuk membuat arsip itu hidup kembali sebagai narasi, bukan sekadar daftar dokumen.</p>` },
      { title: 'Bab I', subtitle: 'Majapahit: Imperium yang Ditulis di Atas Daun', content: `<p style="text-indent:2em;">Naskah Nagarakretagama, ditulis pada 1365 oleh seorang pujangga bernama Mpu Prapanca, adalah salah satu dokumen paling berharga dalam sejarah Nusantara. Ditulis di atas daun lontar dalam bahasa Jawa Pertengahan, ia memberikan gambaran paling rinci tentang Majapahit pada puncak kejayaannya—wilayah kekuasaannya, sistem pemerintahannya, upacara-upacaranya, dan kebesaran Raja Hayam Wuruk serta Mahapatih Gajah Mada.</p><p style="text-indent:2em;">Yang menarik dari naskah ini bukan hanya isinya, melainkan juga cara ia bertahan. Naskah aslinya tersimpan di Bali—pulau yang, karena berbagai keberuntungan sejarah, menjadi tempat pelarian bagi banyak tradisi intelektual Jawa ketika Islam menyebar ke pesisir. Di sini, para brahmana dan pujangga membawa serta naskah-naskah mereka, menyalinnya, dan meneruskannya dari generasi ke generasi.</p><p style="text-indent:2em;">Bali, dalam banyak hal, adalah arsip hidup dari Jawa pra-Islam—tersimpan bukan di lemari kaca museum, melainkan dalam praktik hidup sehari-hari yang masih terus berjalan.</p>` },
      { title: 'Bab II', subtitle: 'VOC dan Kertas yang Bertahan', content: `<p style="text-indent:2em;">Ironi sejarah yang besar: sebagian terbesar dokumentasi tentang Nusantara pada abad ke-17 dan ke-18 tersimpan bukan di Indonesia, melainkan di Belanda. Arsip VOC (Vereenigde Oost-Indische Compagnie) yang kini disimpan di Nationaal Archief di Den Haag mencakup jutaan dokumen—laporan perdagangan, surat-menyurat pejabat, catatan sensus, peta, gambar teknis bangunan.</p><p style="text-indent:2em;">Di dalamnya tersimpan juga suara-suara yang tidak dimaksudkan untuk bertahan: surat-surat dari pedagang Jawa yang mengadu tentang ketidakadilan, kesaksian dalam kasus hukum yang memberikan gambaran kehidupan sehari-hari yang tidak akan pernah kita temukan dalam kronik resmi, laporan tentang pemberontakan-pemberontakan kecil yang hampir tidak tercatat dalam sejarah nasional.</p><p style="text-indent:2em;">Membaca arsip ini membutuhkan kehati-hatian ganda. Ia ditulis dari perspektif penjajah, dengan agenda penjajah. Tapi di sela-sela catatan administrasinya, kadang-kadang muncul kilas kehidupan yang otentik—sebuah nama, sebuah transaksi, sebuah perselisihan—yang dengan cermat bisa digunakan untuk merekonstruksi versi sejarah yang lebih lengkap dan lebih jujur.</p>` },
      { title: 'Epilog', subtitle: 'Arsip yang Belum Ditulis', content: `<p style="text-indent:2em;">Pekerjaan pengarsipan tidak pernah selesai. Setiap hari, hal-hal yang akan menjadi sejarah sedang terjadi—dan banyak dari padanya tidak akan pernah tercatat dengan cara yang memungkinkan generasi mendatang untuk memahaminya.</p><p style="text-indent:2em;">Kita hidup di era paradoks informasi: lebih banyak hal yang direkam dari sebelumnya, tapi juga lebih banyak yang bisa hilang dari sebelumnya. File digital yang tidak di-backup. Platform media sosial yang tutup dan mengambil serta jutaan percakapan bersamanya. Foto-foto yang hanya ada di memori ponsel yang suatu hari akan rusak.</p><p style="text-indent:2em;">Tetapi ada juga harapan. Teknologi digitalisasi semakin terjangkau. Komunitas-komunitas di seluruh Nusantara sedang aktif mendokumentasikan tradisi lisan, kerajinan, dan pengetahuan lokal yang selama ini hanya hidup dalam ingatan manusia. Generasi muda yang peduli pada warisan leluhur mereka sedang menemukan cara-cara baru untuk merawat dan menyebarkan arsip itu.</p><p style="text-indent:2em;">Ingatan kolektif kita adalah tanggung jawab kolektif kita. Setiap orang yang menyimpan surat lama, yang merekam cerita nenek, yang memotret bangunan tua sebelum ia dirobohkan—mereka semua adalah arsiparis dalam arti yang paling luhur.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  }
  ,
  'ruang': {
    title: 'Ruang di Antara Kata',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Ketika Kata Pergi', content: `<p style="text-indent:2em;">Ada sebuah jenis keheningan yang lebih keras dari teriakan. Keheningan yang datang bukan karena tidak ada suara di luar, melainkan karena di dalam diri kita, sesuatu yang selalu berbunyi tiba-tiba berhenti. Itulah yang saya rasakan pada pagi ketika saya duduk di depan mesin tik tua peninggalan ayah saya, dan untuk pertama kalinya dalam dua puluh tujuh tahun, saya tidak bisa menulis satu kata pun.</p><p style="text-indent:2em;">Bukan karena tidak ada ide. Bukan karena tidak ada perasaan. Justru sebaliknya—terlalu banyak perasaan, terlalu banyak yang ingin dikatakan, tapi semuanya berdesakan di pintu yang tiba-tiba terkunci dari dalam. Kata-kata ada di sana. Saya bisa merasakannya berdiri tepat di ambang kesadaran, seperti tamu yang lupa dibukakan pintu.</p><p style="text-indent:2em;">Nama saya Saraswati Ningrum. Saya seorang penyair. Atau setidaknya, itulah yang tertulis di biografi buku-buku saya yang sudah terjual lebih dari seratus ribu eksemplar. Tapi pada pagi itu, saya mulai bertanya-tanya: apakah seorang penyair yang tidak bisa berkata-kata masih bisa disebut penyair?</p>` },
      { title: 'Bab I', subtitle: 'Ruang Kosong', content: `<p style="text-indent:2em;">Terapis saya, seorang perempuan kecil berwajah tenang bernama Bu Andini, tidak terkejut ketika saya ceritakan tentang kesunyian itu. Ia mengangguk perlahan, seperti seorang dokter yang sudah menduga diagnosa sebelum pasien selesai berbicara.</p><p style="text-indent:2em;">"Kata-kata bukan alat, Saraswati," katanya. "Kata-kata adalah cara kamu berhubungan dengan dunia. Kalau kamu kehilangan kata-kata, itu berarti ada sesuatu dalam hubunganmu dengan dunia yang sedang bermasalah."</p><p style="text-indent:2em;">Saya tidak suka jawabannya. Terlalu filosofis, terlalu jauh. Saya datang ke sana ingin tahu mengapa jari-jari saya berhenti bergerak di atas tuts mesin tik. Saya pulang dengan pertanyaan yang jauh lebih besar: mengapa saya berhenti merasakan?</p><p style="text-indent:2em;">Di rumah, saya duduk di taman kecil belakang apartemen. Ada pohon kemuning yang sudah tiga minggu berbunga—saya tidak memperhatikannya sampai sore itu. Ada kucing tetangga yang biasa mengunjungi saya setiap sore—saya tidak ingat kapan terakhir kali saya memberinya makan. Dunia sudah berlanjut tanpa saya sadari, dan saya terlalu sibuk tidak menulis untuk memperhatikan.</p>` },
      { title: 'Bab II', subtitle: 'Bahasa Tanpa Kata', content: `<p style="text-indent:2em;">Pertolongan datang dari tempat yang tidak saya duga: seorang tukang bakso di ujung gang yang tidak bisa berbicara. Namanya Pak Leman. Ia lahir dengan kondisi yang membuatnya tidak bisa mengeluarkan suara sejak kecil, tapi setiap hari ia mendorong gerobaknya, membunyikan kentongan dari bambu yang suaranya khas—tiga kali ketuk, jeda, dua kali ketuk—dan semua orang di gang itu tahu Pak Leman datang.</p><p style="text-indent:2em;">Saya mulai memperhatikannya. Bagaimana ia berkomunikasi dengan pelanggan menggunakan kombinasi anggukan, gelengan, dan isyarat tangan yang sudah dipahami semua orang di sana. Bagaimana ia tertawa—suaranya memang tidak keluar, tapi tubuhnya bergetar dan matanya berbinar sampai kamu ikut tertawa tanpa tahu kenapa.</p><p style="text-indent:2em;">Pak Leman tidak punya kata-kata. Tapi ia tidak kehilangan kemampuan untuk terhubung. Ia malah mungkin lebih terhubung dengan orang-orang di sekitarnya daripada saya yang punya ribuan kata tapi tidak tahu harus digunakan untuk apa.</p><p style="text-indent:2em;">Saya mulai menulis lagi pada malam itu. Bukan puisi. Bukan prosa. Hanya sebuah kalimat di buku harian: <em>Ruang di antara kata juga bisa berbicara.</em></p>` },
      { title: 'Epilog', subtitle: 'Kata yang Kembali', content: `<p style="text-indent:2em;">Buku puisi berikutnya saya terbitkan delapan bulan kemudian. Di halaman persembahan, saya tulis: untuk Pak Leman, yang mengajarkan bahwa keheningan pun bisa menjadi bahasa yang sempurna.</p><p style="text-indent:2em;">Dalam wawancara, orang selalu bertanya apa yang berubah dalam karya saya setelah masa keheningan itu. Saya selalu kesulitan menjawabnya dengan tepat. Yang berubah bukan gaya penulisan, bukan tema, bukan diksi. Yang berubah adalah cara saya memandang ruang di antara kata-kata. Dulu saya anggap keheningan sebagai musuh puisi. Sekarang saya tahu ia adalah separuh dari puisi itu sendiri.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'pulang': {
    title: 'Pulang ke Tanah Asing',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Dua Puluh Tahun', content: `<p style="text-indent:2em;">Ketika pesawat itu menyentuh landasan di Bandara Soekarno-Hatta, saya menghitung: dua puluh tahun, tiga bulan, enam belas hari. Itulah berapa lama saya pergi. Saya ingat angka itu karena saya memang menghitungnya setiap hari, seperti orang yang sedang menjalani hukuman dan ingin tahu berapa lama lagi sampai bebas.</p><p style="text-indent:2em;">Tapi "pulang" dan "bebas" ternyata bukan kata yang sama.</p><p style="text-indent:2em;">Nama saya Dimas Arjuna Prasetya. Lima puluh satu tahun. Saya pergi ke Belanda pada usia tiga puluh satu sebagai mahasiswa doktoral dan tidak pernah kembali—tidak benar-benar kembali, maksud saya. Ada kunjungan singkat: saat ibu sakit, saat ayah meninggal, saat adik menikah. Tapi kunjungan bukan kepulangan. Kunjungan adalah ketika kamu tahu kamu akan pergi lagi. Kepulangan adalah ketika kamu tidak tahu.</p>` },
      { title: 'Bab I', subtitle: 'Kota yang Menua Tanpamu', content: `<p style="text-indent:2em;">Bandung yang saya tinggalkan dua puluh tahun lalu berbeda dengan Bandung yang saya temukan sekarang. Tentu saja berbeda—kota mana yang tidak berubah dalam dua puluh tahun? Tapi yang mengagetkan bukan perubahan fisiknya. Yang mengagetkan adalah betapa saya merasa asing di tempat yang harusnya paling saya kenal.</p><p style="text-indent:2em;">Jalan-jalan yang dulu saya hapal dalam tidur kini punya nama baru, atau setidaknya nama yang saya lupa. Gang di belakang rumah masa kecil saya sudah dibangun ruko. Warung makan tempat saya jajan setiap sore sudah jadi minimarket berantai dengan pencahayaan yang terlalu terang dan musik pop yang terlalu keras.</p><p style="text-indent:2em;">Yang lebih mengagetkan: orang-orangnya. Bukan orang asing yang mengagetkan saya, tapi justru orang-orang yang saya kenal. Atau yang dulu saya kenal. Teman masa kecil saya, Hendra, yang dulu kurus dan selalu berlari ke mana-mana, kini berjalan pelan dengan perut yang bulat dan rambut yang mulai putih di pelipis. Saya hampir tidak mengenalinya.</p>` },
      { title: 'Bab II', subtitle: 'Bahasa Ibu yang Berkarat', content: `<p style="text-indent:2em;">Yang paling memalukan—dan yang paling tidak saya duga—adalah Bahasa Indonesia saya yang berkarat. Bukan berarti saya lupa. Saya masih bisa berbicara dengan lancar. Tapi ada jeda-jeda kecil yang tidak ada dulu: saat mencari kata yang tepat, saat memilih ekspresi yang benar untuk situasi tertentu, saat berusaha mengucapkan sesuatu dengan intonasi yang terasa alami.</p><p style="text-indent:2em;">Ponakan saya yang berumur delapan tahun, anak bungsu adik perempuan saya, menertawakan cara saya mengucapkan "warung." Katanya saya kedengarannya seperti orang asing yang baru belajar Bahasa Indonesia. Saya tertawa bersama dia, tapi di dalam ada sesuatu yang sedikit sakit.</p><p style="text-indent:2em;">Malam itu saya mimpi berbicara dalam bahasa Belanda kepada ibu saya yang sudah meninggal. Dalam mimpi itu, beliau menjawab dalam bahasa Jawa—bahasa yang saya hampir lupa sepenuhnya. Kami berbicara melewati tiga bahasa dan entah bagaimana saling mengerti. Mungkin karena di antara ibu dan anak, bahasa hanyalah salah satu cara untuk bilang: aku di sini, aku masih ingat kamu.</p>` },
      { title: 'Epilog', subtitle: 'Rumah yang Baru', content: `<p style="text-indent:2em;">Setahun setelah saya pulang, saya masih belum bisa menjawab pertanyaan sederhana: di mana rumah saya? Di Bandung tempat saya lahir? Di Amsterdam tempat saya menghabiskan dua puluh tahun? Di kereta antarkota yang sering saya naiki bolak-balik untuk mengunjungi kota-kota yang kini mulai saya kenal lagi?</p><p style="text-indent:2em;">Mungkin rumah bukan tempat. Mungkin rumah adalah pertanyaan yang kamu bawa ke mana-mana, dan kepulangan sejati bukan ketika kamu menemukan jawabannya, melainkan ketika kamu berdamai dengan tidak mengetahuinya.</p><p style="text-indent:2em;">Saya masih tinggal di Bandung. Saya masih sering bingung. Tapi saya sudah berhenti merasa asing di kebingungan saya sendiri. Dan mungkin itulah definisi pulang yang paling jujur: bukan ketika semuanya terasa familiar, tapi ketika kamu tidak lagi takut pada hal-hal yang asing.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'kode': {
    title: 'Kode di Balik Layar',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Hello, World', content: `<p style="text-indent:2em;">Program pertama yang saya tulis dalam hidup saya adalah sebuah kesalahan. Bukan program yang salah—saya yang salah. Saya mengetik <code style="background:#F6F6F6; padding:2px 6px; border-radius:4px; font-family:monospace;">print("Helo, Dunia!"</code> tanpa menutup tanda kurungnya, dan layar komputer di warnet itu memunculkan pesan merah yang panjang dan tidak saya mengerti.</p><p style="text-indent:2em;">Saya berumur empat belas tahun. Saya baru pertama kali menyentuh komputer sungguhan—bukan kalkulator, bukan mesin ketik elektrik, tapi komputer dengan layar yang berpendar dan bisa tersambung ke internet. Warnet itu berada di pinggiran kota Tasikmalaya, dan saya datang ke sana dengan alasan yang saya karang-karang untuk ibu saya karena biaya per jam-nya cukup untuk membeli beras setengah kilo.</p><p style="text-indent:2em;">Tapi saat pesan merah itu muncul, sesuatu terjadi di dalam diri saya. Bukan frustrasi. Bukan menyerah. Justru sebaliknya—saya merasa tertantang oleh sebuah teka-teki yang ada aturan mainnya, dan aturan main itu bisa saya pelajari. Untuk pertama kalinya dalam hidup saya, kegagalan terasa seperti undangan.</p>` },
      { title: 'Bab I', subtitle: 'Belajar dari YouTube dan Doa', content: `<p style="text-indent:2em;">Tidak ada yang mengajari saya koding secara formal. Tidak ada les, tidak ada bootcamp, tidak ada mentor. Yang saya punya adalah koneksi internet yang lambat, akun YouTube yang saya buat diam-diam, dan waktu dua jam setiap Sabtu sore saat ibu saya pergi ke pasar.</p><p style="text-indent:2em;">Tutorial pertama saya adalah video bahasa Inggris yang kualitas audionya buruk dan subtitle otomatisnya salah separuh. Saya tidak terlalu paham Inggris. Tapi kode itu universal—angka, kurung, titik koma, tanda sama dengan. Saya menyalin baris demi baris seperti murid yang menyalin papan tulis, tanpa benar-benar mengerti, sampai tiba-tiba saya mengerti.</p><p style="text-indent:2em;">Momen itu—momen ketika kode yang saya tulis tiba-tiba melakukan sesuatu yang bermakna—tidak bisa saya deskripsikan dengan akurat. Paling dekat yang bisa saya katakan: seperti pertama kali belajar sepeda dan tiba-tiba menyadari kamu sudah tidak jatuh lagi.</p>` },
      { title: 'Bab II', subtitle: 'Startup di Kandang Ayam', content: `<p style="text-indent:2em;">Kantor pertama startup saya adalah bekas kandang ayam milik paman saya. Saya tidak melebih-lebihkan. Itu memang kandang ayam yang sudah lama tidak dipakai, berukuran kira-kira empat kali enam meter, dengan dinding anyaman bambu yang bolong di beberapa tempat dan atap seng yang bocor kalau hujan deras.</p><p style="text-indent:2em;">Kami—saya dan dua orang teman kuliah yang saya rekrut dengan janji saham yang waktu itu nilainya nol rupiah—menghabiskan dua bulan pertama di sana. Kami pasang kabel listrik sendiri. Kami beli router murah dan antena penguat sinyal rakitan. Kami koding dari pagi sampai kadang jam tiga pagi, ditemani kopi sachet dan suara jangkrik.</p><p style="text-indent:2em;">Produk pertama kami adalah aplikasi sederhana untuk membantu petani di desa kami mencatat hasil panen dan harga jual. Tidak ada investor. Tidak ada peluncuran mewah. Kami datangi bapak-bapak tani satu per satu, tunjukkan cara pakainya, dengarkan keluhan mereka, perbaiki, kembali lagi. Metode bisnis yang paling kuno, dengan teknologi yang paling baru.</p>` },
      { title: 'Epilog', subtitle: 'Kode adalah Bahasa Harapan', content: `<p style="text-indent:2em;">Startup kami sekarang punya empat puluh karyawan. Kami melayani ribuan petani di tiga provinsi. Kami punya kantor sungguhan—dengan AC, tanpa bocor, tanpa bau ayam. Tapi foto kandang ayam itu masih terpasang di dinding ruang rapat sebagai pengingat bahwa semua yang besar pernah dimulai dari sesuatu yang sangat, sangat kecil.</p><p style="text-indent:2em;">Saya sering ditanya oleh anak-anak muda yang ingin belajar coding: dari mana mulainya? Jawaban saya selalu sama—mulai dari kesalahan. Tulis kode yang salah. Baca pesan merahnya. Cari tahu mengapa. Perbaiki. Ulangi. Koding, pada akhirnya, bukan tentang menjadi pintar. Koding adalah tentang menjadi sabar dengan kegagalan sampai kegagalan itu mengajarkan kamu cara untuk berhasil.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'laut': {
    title: 'Laut yang Tidak Kita Tahu',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Lebih Gelap dari Luar Angkasa', content: `<p style="text-indent:2em;">Manusia telah memetakan lebih dari sembilan puluh persen permukaan Bulan dan lebih dari tujuh puluh persen permukaan Mars. Tapi kita hanya memetakan sekitar dua puluh persen dasar laut kita sendiri. Laut, yang menutupi lebih dari tujuh puluh satu persen permukaan Bumi, adalah wilayah paling tidak dikenal di planet yang kita tinggali.</p><p style="text-indent:2em;">Ini bukan tentang kurangnya minat. Ini tentang sulitnya akses. Kedalaman rata-rata samudra adalah 3.688 meter. Di kedalaman itu, tekanan air mencapai lebih dari tiga ratus kali tekanan atmosfer di permukaan. Suhu mendekati titik beku. Cahaya matahari tidak sampai. Untuk bertahan di sana, Anda membutuhkan wahana dengan teknologi yang lebih canggih daripada yang dibutuhkan untuk pergi ke orbit rendah Bumi.</p><p style="text-indent:2em;">Buku ini adalah undangan untuk menyelam—bukan secara harfiah, tapi melalui ilmu pengetahuan, cerita, dan rasa ingin tahu. Mari kita jelajahi wilayah paling misterius di planet kita sendiri.</p>` },
      { title: 'Bab I', subtitle: 'Zona-Zona Kegelapan', content: `<p style="text-indent:2em;">Para ilmuwan membagi laut ke dalam zona-zona berdasarkan kedalaman dan cahaya. Di zona epipelagik—nol hingga dua ratus meter—cahaya masih cukup untuk fotosintesis. Di sinilah kehidupan laut yang kita kenal kebanyakan berada: ikan-ikan warna-warni, terumbu karang, lumba-lumba, penyu. Di sinilah snorkeling dan diving membawa kita.</p><p style="text-indent:2em;">Di bawahnya ada zona mesopelagik, zona batipelagik, zona abisalpelagik, dan akhirnya zona hadal—palung-palung terdalam di bumi, tempat di mana tekanan air bisa menghancurkan kapal selam biasa seperti kertas koran basah. Di Palung Mariana, titik terdalam yang pernah ditemukan, kedalaman mencapai hampir sebelas kilometer. Jika Anda meletakkan Gunung Everest di dasarnya, puncaknya masih akan terendam lebih dari dua kilometer di bawah permukaan.</p><p style="text-indent:2em;">Dan di sinilah—di kegelapan yang mutlak, di tekanan yang mematikan, di suhu yang nyaris nol—kehidupan tetap ada. Bukan hanya ada: berlimpah, beragam, dan jauh lebih aneh dari imajinasi paling liar sekalipun.</p>` },
      { title: 'Bab II', subtitle: 'Makhluk-Makhluk dari Kegelapan', content: `<p style="text-indent:2em;">Cumi-cumi kolosal—Mesonychoteuthis hamiltoni—adalah invertebrata terbesar yang pernah ditemukan. Panjangnya bisa mencapai empat belas meter. Matanya sebesar bola voli—organ penglihatan terbesar di antara semua makhluk hidup yang diketahui. Kita belum pernah melihatnya dalam keadaan hidup di habitat alaminya. Semua yang kita tahu tentangnya berasal dari bangkai yang tersangkut di jaring ikan atau ditemukan di perut paus sperma.</p><p style="text-indent:2em;">Ada ikan yang menghasilkan cahaya sendiri—bioluminesensi—untuk menarik mangsa di kegelapan total. Ada udang yang hidup di lubang hidrotermal di mana suhu air bisa mencapai empat ratus derajat Celsius, dan mereka tidak hanya bertahan hidup tapi berkembang biak. Ada bakteri yang tidak membutuhkan cahaya matahari sama sekali untuk menghasilkan energi—mereka menggunakan belerang dari lubang hidrotermal, proses yang disebut kemosintesis, yang mungkin menjadi model bagaimana kehidupan bisa ada di planet-planet lain.</p>` },
      { title: 'Epilog', subtitle: 'Mengapa Ini Penting', content: `<p style="text-indent:2em;">Pada 2023, para ilmuwan menemukan bahwa laut dalam menyerap panas dari perubahan iklim jauh lebih banyak dari yang diperkirakan sebelumnya—menunda dampak pemanasan global di permukaan, tapi pada biaya yang belum kita pahami sepenuhnya. Ekosistem laut dalam, yang kita hampir tidak kenal, mungkin adalah salah satu sistem penyangga terpenting yang memungkinkan kehidupan di permukaan Bumi terus berlanjut.</p><p style="text-indent:2em;">Kita tidak bisa melindungi apa yang tidak kita kenal. Kita tidak bisa menghargai apa yang tidak kita lihat. Itulah mengapa eksplorasi laut bukan sekadar petualangan ilmiah—ini adalah kebutuhan. Masa depan planet kita, dalam banyak hal, tergantung pada seberapa serius kita bersedia menyelami ketidaktahuan kita sendiri.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'gelap': {
    title: 'Di Mana Gelap Berhenti',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Sebelum Kamu Membaca Ini', content: `<p style="text-indent:2em;">Saya ingin mengatakan sesuatu sebelum kamu membaca buku ini: jika kamu sedang di titik di mana gelap terasa seperti satu-satunya warna yang ada, tolong tahu bahwa kamu tidak sendirian. Saya pernah di sana. Dan saya menulis buku ini dari sisi lain—bukan karena perjalanannya mudah, tapi karena ada sisi lain itu.</p><p style="text-indent:2em;">Buku ini adalah memoar. Artinya, ini bukan panduan klinis, bukan daftar langkah yang dijamin berhasil, bukan cerita motivasi yang berakhir bahagia tanpa komplikasi. Ini hanya kisah saya—jujur, tidak selalu rapi, kadang menyakitkan untuk ditulis dan mungkin juga untuk dibaca.</p><p style="text-indent:2em;">Tapi jika ada satu hal yang ingin saya sampaikan sebelum kita mulai: gelap punya batas. Bahkan ketika kamu di dalam gelap itu dan tidak bisa melihat batasnya—ia tetap ada. Buku ini adalah usaha saya memetakan di mana batas itu berada, dan bagaimana caranya sampai ke sana.</p>` },
      { title: 'Bab I', subtitle: 'Nama Untuknya', content: `<p style="text-indent:2em;">Saya tidak tahu depresi itu punya nama sampai saya berumur dua puluh delapan tahun. Sebelumnya, saya pikir apa yang saya rasakan adalah kelemahan karakter. Saya terlalu sensitif. Terlalu dramatis. Tidak cukup bersyukur. Saya membaca buku-buku motivasi, mendengarkan podcast tentang produktivitas, dan setiap kali saya tidak merasa lebih baik, saya menyalahkan diri sendiri karena tidak cukup berusaha.</p><p style="text-indent:2em;">Psikiater pertama saya adalah seorang perempuan paruh baya yang meminta saya menceritakan keseharian saya. Saya ceritakan semuanya: pekerjaan yang baik-baik saja, apartemen yang cukup nyaman, hubungan yang tidak ada masalah besar—dan tetap saja saya tidak bisa bangun dari tempat tidur sampai siang, tidak bisa menikmati makanan yang dulu saya suka, tidak bisa mengingat kapan terakhir kali saya tertawa karena memang merasa senang dan bukan karena kewajiban sosial.</p><p style="text-indent:2em;">Dokter itu tidak langsung menjawab. Ia menuliskan sesuatu di catatannya, lalu berkata dengan tenang: "Ini bukan kelemahan karakter. Ini penyakit. Dan penyakit bisa diobati."</p><p style="text-indent:2em;">Saya menangis di ruangannya selama dua puluh menit. Bukan karena sedih. Karena lega.</p>` },
      { title: 'Bab II', subtitle: 'Satu Hari pada Satu Waktu', content: `<p style="text-indent:2em;">Pemulihan tidak seperti yang digambarkan dalam film. Tidak ada momen tunggal di mana segalanya tiba-tiba terang. Tidak ada lagu latar yang mengharukan. Pemulihan lebih seperti belajar berjalan kembali setelah kecelakaan—hari-hari di mana kamu melangkah satu langkah dan jatuh lagi, hari-hari di mana kamu tidak melangkah sama sekali, dan sesekali hari-hari di mana kamu menyadari bahwa kamu sudah berjalan beberapa meter tanpa menyadarinya.</p><p style="text-indent:2em;">Ada hari ketika saya berhasil: mandi, makan, keluar rumah, berbicara dengan seseorang. Di hari itu saya merasa seperti atlet yang baru memenangkan olimpiade. Ada hari ketika semua itu terasa mustahil dan saya tidak berhasil melakukan satupun. Di hari itu saya belajar untuk tidak menghukum diri sendiri.</p><p style="text-indent:2em;">Yang paling membantu adalah sesuatu yang sangat sederhana yang diajarkan terapis saya: jangan tanya "apakah saya akan baik-baik saja selamanya." Tanya saja "apakah saya bisa melewati satu jam ini." Lalu satu jam berikutnya. Lalu satu hari. Gelap menyusut bukan sekaligus, tapi sedikit demi sedikit, seiring dengan setiap jam yang berhasil kamu lewati.</p>` },
      { title: 'Epilog', subtitle: 'Di Sisi Lain', content: `<p style="text-indent:2em;">Saya menulis buku ini tiga tahun setelah malam tergelap dalam hidup saya. Saya masih dalam pemulihan—pemulihan bukan garis finish, melainkan cara hidup. Ada hari yang lebih berat dari yang lain. Ada momen ketika bayangan-bayangan lama mencoba kembali. Tapi sekarang saya punya nama untuk mereka, punya alat untuk menghadapinya, dan yang terpenting: punya bukti bahwa saya sudah pernah melewatinya sebelumnya.</p><p style="text-indent:2em;">Jika kamu membaca ini dan sedang berjuang: tolong ceritakan kepada seseorang. Seorang teman, anggota keluarga, dokter, psikiater, psikolog, siapapun yang kamu percaya. Kamu tidak harus menanggung ini sendirian. Dan kamu tidak harus tahu caranya sampai ke sisi lain sebelum kamu mulai berjalan—cukup ambil satu langkah. Langkah berikutnya akan kelihatan setelah itu.</p><p style="text-indent:2em;">Gelap punya batas. Saya janji.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'peta': {
    title: 'Peta yang Tidak Ada',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Penugasan', content: `<p style="text-indent:2em;">Amplop itu tiba di meja saya pada Selasa pagi, diantar oleh seorang kurir yang tidak mau menunjukkan identitas dan menolak menandatangani buku pengiriman. Di dalamnya: sebuah koordinat GPS, tiket pesawat ke Ternate, dan secarik kertas bertuliskan tangan: <em>Petakan apa yang ada di sana. Jangan ceritakan kepada siapapun bahwa kamu pergi.</em></p><p style="text-indent:2em;">Saya adalah kartografer—pembuat peta—yang bekerja untuk sebuah lembaga riset geografi yang cukup bergengsi. Dalam dua belas tahun karir saya, saya sudah memetakan hutan hujan Kalimantan yang belum terjamah, gua-gua tersembunyi di bawah karst Sulawesi, dan pulau-pulau kecil di timur Indonesia yang bahkan tidak punya nama resmi. Tapi saya belum pernah menerima penugasan seperti ini: tanpa nama pemberi tugas, tanpa anggaran resmi, tanpa protokol keamanan.</p><p style="text-indent:2em;">Saya harusnya menolak. Saya tahu itu. Tapi koordinat itu—saya mengenal areanya—berada tepat di wilayah yang dalam peta resmi republik ini ditandai sebagai "zona kosong." Tidak ada hutan, tidak ada laut, tidak ada gunung. Hanya putih. Dan tidak ada kartografer sejati yang bisa melihat wilayah kosong di peta tanpa ingin mengisinya.</p>` },
      { title: 'Bab I', subtitle: 'Zona Kosong', content: `<p style="text-indent:2em;">Ternate menyambut saya dengan hujan tropis dan aroma cengkeh yang khas. Dari pelabuhan, saya menyewa perahu motor kecil menuju koordinat yang diberikan—sebuah titik di lautan antara dua pulau kecil yang dalam peta resmi tampak seperti perairan terbuka biasa.</p><p style="text-indent:2em;">Tapi ketika perahu itu mendekati koordinat tersebut, saya melihat sesuatu yang tidak seharusnya ada: garis pantai. Pulau. Tidak besar—mungkin dua kilometer panjangnya, satu kilometer lebarnya—tapi nyata, hijau, dengan pohon-pohon tinggi dan pantai berpasir putih yang kelihatan tidak pernah diinjak manusia.</p><p style="text-indent:2em;">Nelayan tua yang menyewakan perahunya menatap saya aneh. "Bapak mau ke Pulau Senyap?" tanyanya. "Kenapa?" Saya tidak menjawab. Karena baru saja saya menyadari bahwa pulau yang "tidak ada" ini punya nama—setidaknya di kalangan nelayan lokal. Dan kalau dia tahu, ada orang lain yang juga tahu.</p>` },
      { title: 'Bab II', subtitle: 'Apa yang Disembunyikan Peta', content: `<p style="text-indent:2em;">Peta bukan hanya tentang apa yang ditampilkan. Peta juga tentang apa yang disembunyikan. Setiap kartografer tahu ini, tapi kami jarang membicarakannya secara terbuka. Setiap peta adalah keputusan politik: apa yang dianggap ada, apa yang dianggap tidak ada, batas mana yang diakui, wilayah mana yang diklaim.</p><p style="text-indent:2em;">Di Pulau Senyap, saya menemukan reruntuhan bangunan yang berusia setidaknya tiga ratus tahun berdasarkan arsitektur dan bahannya. Saya menemukan dokumen-dokumen dalam bahasa Belanda, Portugis, dan satu bahasa yang tidak saya kenali. Saya menemukan tanda-tanda bahwa seseorang—atau sekelompok orang—telah mengunjungi tempat ini secara teratur dan baru-baru ini.</p><p style="text-indent:2em;">Dan saya menemukan bahwa saya tidak sendirian di sana.</p>` },
      { title: 'Epilog', subtitle: 'Peta Baru', content: `<p style="text-indent:2em;">Saya tidak akan ceritakan apa yang saya temukan di Pulau Senyap—bukan karena dilarang, tapi karena beberapa hal lebih bermakna ketika dibiarkan menjadi misteri. Yang bisa saya katakan: ada bagian dari sejarah Nusantara yang sengaja dihapus dari peta resmi, dan mengembalikannya ke peta bukan sesederhana menggambar sebuah pulau baru.</p><p style="text-indent:2em;">Peta terbaik, kata mentor saya dulu, adalah peta yang jujur tentang ketidaktahuannya sendiri. Peta yang berani menuliskan "di sini ada hal yang belum kita ketahui" lebih berharga daripada peta yang berpura-pura semua sudah diketahui. Keberanian terbesar seorang kartografer bukan menggambar wilayah baru—tapi mengakui bahwa masih ada wilayah yang belum tergambar.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },
  'detik': {
    title: 'Satu Detik Sebelum Subuh',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: '04:59', content: `<p style="text-indent:2em;">Pukul 04:59 pagi. Satu menit sebelum azan subuh pertama berkumandang di kota ini. Lima orang di lima tempat yang berbeda sedang menghadapi momen paling menentukan dalam hidup masing-masing. Mereka tidak saling kenal. Mereka tidak tahu bahwa di detik yang sama, empat orang lain sedang berdiri di tepi pilihan yang akan mengubah segalanya.</p><p style="text-indent:2em;">Ini adalah kisah mereka. Dan ini juga kisah tentang bagaimana waktu—yang sama untuk semua orang—bisa terasa sangat berbeda tergantung pada apa yang kamu bawa bersamamu ke dalam detik itu.</p>` },
      { title: 'Bab I', subtitle: 'Nadia — Rumah Sakit', content: `<p style="text-indent:2em;">Nadia, dua puluh enam tahun, duduk di kursi plastik koridor rumah sakit dan menggenggam ponselnya erat-erat. Di dalam ruang operasi di ujung koridor itu, ibunya sedang menjalani operasi yang harusnya selesai empat jam yang lalu. Dokter tidak keluar memberi kabar. Perawat yang lewat hanya berkata "sedang diusahakan" dengan wajah yang tidak bisa dibaca.</p><p style="text-indent:2em;">Di ponselnya ada dua pesan yang belum dikirim: satu untuk kakaknya yang tinggal di luar negeri dan belum tahu ibunya masuk rumah sakit, satu lagi untuk mantan pacarnya yang dua minggu lalu ia putuskan karena "tidak siap berkomitmen" tapi yang sekarang—di saat seperti ini—ingin sekali ia hubungi.</p><p style="text-indent:2em;">Pukul 04:59. Nadia memilih pesan mana yang akan dikirim lebih dulu. Dan pilihan kecil itu akan mengubah dua hubungan yang paling penting dalam hidupnya.</p>` },
      { title: 'Bab II', subtitle: 'Rafi — Stasiun Kereta', content: `<p style="text-indent:2em;">Rafi, empat puluh dua tahun, berdiri di peron stasiun dengan dua koper besar di kaki-kakinya. Kereta pertama menuju Jakarta berangkat pukul 05:03. Di tangannya ada tiket itu, dan juga surat pengunduran diri dari pekerjaannya sebagai kepala sekolah—pekerjaan yang ia geluti selama dua belas tahun di kota kecil ini.</p><p style="text-indent:2em;">Di kota itu ia meninggalkan: rumah yang belum lunas, taman yang ia tanam sendiri, dan murid-murid yang memanggil dia "Pak Rafi" dengan nada yang berbeda dari cara orang Jakarta biasa memanggil nama. Di Jakarta menunggunya: peluang karir yang tidak bisa ditolak, gaji tiga kali lipat, dan pertanyaan apakah setelah dua belas tahun memilih orang lain, sudah saatnya ia memilih dirinya sendiri.</p><p style="text-indent:2em;">Pukul 04:59. Kereta akan datang dalam empat menit. Rafi masih belum beranjak dari bangku peron.</p>` },
      { title: 'Epilog', subtitle: 'Apa yang Terjadi Setelah 04:59', content: `<p style="text-indent:2em;">Lima orang. Lima keputusan. Lima versi dari pertanyaan yang sama: di antara apa yang kita inginkan dan apa yang kita takutkan, pilihan mana yang lebih jujur kepada diri kita sendiri?</p><p style="text-indent:2em;">Tidak semua pilihan mereka berakhir seperti yang mereka harapkan. Beberapa berakhir lebih baik. Beberapa berakhir dengan cara yang tidak mereka bayangkan sama sekali. Tapi semuanya berakhir dengan satu hal yang sama: kejelasan. Kejelasan tentang siapa mereka dan apa yang benar-benar mereka inginkan—bukan dari dunia, tapi dari diri mereka sendiri.</p><p style="text-indent:2em;">Pukul 04:59 adalah momen tepat sebelum hari baru dimulai. Tepat sebelum gelap berganti terang. Momen yang paling sunyi dan paling jujur dalam dua puluh empat jam. Di sanalah kita mengenal diri kita yang sebenarnya—bukan yang kita tunjukkan kepada dunia, tapi yang tinggal bersama kita dalam keheningan sebelum subuh.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'pulau-ingatan': {
    title: 'Pulau Ingatan',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Terdampar', content: `<p style="text-indent:2em;">Saya tidak ingat bagaimana saya tiba di sini. Yang saya tahu: ada pantai berpasir putih, air berwarna hijau toska yang tidak wajar jernihnya, dan di kejauhan—sebuah hutan yang kabut tipisnya tidak bergerak meski angin berhembus.</p><p style="text-indent:2em;">Nama saya Kirana. Atau setidaknya itulah yang tertulis di gelang kesehatan yang masih melilit pergelangan tangan kanan saya. Tapi selain nama itu, saya tidak bisa mengingat banyak hal. Wajah-wajah yang seharusnya familiar terasa seperti foto orang asing. Suara-suara yang seharusnya saya kenal terdengar jauh, seolah datang dari balik lapisan air.</p><p style="text-indent:2em;">Di tepian pantai itu saya bertemu dengan perempuan tua yang duduk di atas batu karang, merajut sesuatu yang tampaknya tidak pernah selesai. Ia melihat saya tanpa terkejut—seolah kedatangan saya sudah ia nantikan.</p><p style="font-style:italic; text-align:center; margin:28px 0; color:#353232; font-size:1.05em;">"Selamat datang di Pulau Ingatan," katanya. "Di sini kamu akan menemukan semua yang pernah kamu lupakan—dan semua yang kamu pilih untuk dilupakan. Keduanya sama menyakitkannya."</p>` },
      { title: 'Bab I', subtitle: 'Penghuni Pulau', content: `<p style="text-indent:2em;">Pulau ini lebih besar dari yang terlihat dari pantai. Jalan setapak yang meliuk melewati hutan bambu membawa saya ke sebuah desa kecil yang terdiri dari rumah-rumah kayu bercat pudar. Di setiap rumah, ada seseorang—atau beberapa orang—yang duduk diam, menatap benda-benda kecil di tangan mereka dengan ekspresi yang susah didefinisikan: antara rindu dan takut.</p><p style="text-indent:2em;">Seorang pria bernama Darwan, yang terlihat berusia sekitar lima puluh tahun, menjelaskan situasinya kepada saya dengan tenang yang terasa dilatih: "Kami semua di sini karena satu sebab yang sama. Ada kenangan yang terlalu berat untuk dibawa, terlalu penting untuk dibuang. Pulau ini adalah tempat di mana kenangan-kenangan itu menunggu pemiliknya untuk berani mengambil keputusan."</p><p style="text-indent:2em;">"Keputusan apa?" tanya saya.</p><p style="text-indent:2em;">"Apakah kamu akan memeluknya, atau melepasnya. Tidak ada pilihan ketiga."</p>` },
      { title: 'Bab II', subtitle: 'Kenangan yang Menunggu', content: `<p style="text-indent:2em;">Malam pertama di Pulau Ingatan, saya bermimpi. Atau mungkin bukan mimpi—terlalu nyata untuk disebut demikian. Seorang gadis kecil berlari di taman yang saya kenal tapi tidak bisa saya namakan. Ada tawa, ada bau hujan, ada tangan yang hangat menggenggam tangan kecil saya.</p><p style="text-indent:2em;">Lalu sebuah kecelakaan. Lalu keheningan yang sangat panjang.</p><p style="text-indent:2em;">Saya terbangun dengan pipi basah. Di samping tempat tidur ada sebuah kotak kayu kecil yang tidak ada sebelumnya. Di dalamnya: sebuah gelang manik-manik warna biru, terlalu kecil untuk pergelangan tangan orang dewasa, dan secarik kertas bertuliskan satu kalimat: <em>Kamu tidak perlu mengingat untuk tetap mencintai.</em></p><p style="text-indent:2em;">Saya duduk dalam gelap selama yang terasa seperti berjam-jam, menggenggam gelang itu, mencoba memutuskan apakah saya siap untuk mengingat milik siapa benda itu sebenarnya.</p>` },
      { title: 'Epilog', subtitle: 'Melepas dan Membawa Pulang', content: `<p style="text-indent:2em;">Tidak semua orang yang datang ke Pulau Ingatan memilih untuk pergi. Beberapa memutuskan untuk tinggal—bukan karena tidak berani menghadapi kenangan mereka, tapi karena mereka menemukan bahwa pulau ini adalah satu-satunya tempat di mana kenangan-kenangan itu bisa berdampingan dengan mereka secara damai.</p><p style="text-indent:2em;">Saya memilih untuk pergi. Dengan membawa kenangan itu—bukan sebagai beban, tapi sebagai bagian dari diri saya yang tidak perlu disembunyikan atau dilupakan. Identitas bukan hanya tentang siapa kita hari ini. Ia adalah akumulasi dari semua hal yang pernah kita alami, semua cinta yang pernah kita rasakan, semua kehilangan yang pernah menempa kita.</p><p style="text-indent:2em;">Perahu kecil membawa saya meninggalkan pantai berpasir putih itu saat matahari terbenam. Di tepian, perempuan tua itu masih merajut—rajutannya belum juga selesai. Ia mengangkat tangan, melambaikan perpisahan.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'nada-sunyi': {
    title: 'Nada Sunyi',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Sebelum Ada Suara', content: `<p style="text-indent:2em;">Ada pertanyaan yang sering diajukan kepada saya: "Bagaimana rasanya tidak bisa melihat?" Saya selalu menjawab dengan pertanyaan balik: "Bagaimana rasanya tidak bisa mendengar?" Karena bagi saya, kehilangan pendengaran jauh lebih menakutkan dari kehilangan penglihatan. Tanpa penglihatan, saya masih bisa mendengar musik. Tanpa musik—saya tidak tahu apakah saya masih bisa disebut hidup.</p><p style="text-indent:2em;">Nama saya Senja Larasati. Saya tunanetra sejak usia tujuh tahun akibat komplikasi pasca-operasi. Dan saya adalah seorang pianis.</p><p style="text-indent:2em;">Buku ini bukan tentang keterbatasan. Buku ini tentang bagaimana keterbatasan membuka pintu-pintu yang tidak akan pernah saya temukan kalau saya bisa melihat dengan normal.</p>` },
      { title: 'Bab I', subtitle: 'Jari-Jari yang Melihat', content: `<p style="text-indent:2em;">Piano pertama saya adalah upright tua milik nenek di Yogyakarta yang sudah tidak pernah di-tune sejak entah kapan. Senarnya kendur, beberapa tuts macet, dan suaranya lebih mirip kotak musik renta daripada instrumen yang terhormat. Tapi bagi saya yang baru saja kehilangan penglihatan, piano itu adalah jendela.</p><p style="text-indent:2em;">Nenek mengajarkan saya bahwa not-not itu bisa dirasakan sebelum dimainkan. Ia menuntun jari-jari kecil saya menyentuh tuts satu per satu, membiarkan saya menghafal posisi dengan sentuhan, bukan dengan mata. "Kamu tidak perlu melihat keyboard," katanya. "Keyboard itu ada di dalam tanganmu sekarang."</p><p style="text-indent:2em;">Dan memang begitu ternyata. Setelah tiga bulan berlatih setiap hari, tangan saya bisa menemukan C tengah tanpa ragu, bisa melompat satu oktaf dengan akurasi yang membuat guru piano biasa terkagum-kagum. Tapi yang lebih penting: untuk pertama kalinya sejak kehilangan penglihatan, saya merasa punya cara sendiri untuk memahami dunia.</p>` },
      { title: 'Bab II', subtitle: 'Musik Tanpa Warna', content: `<p style="text-indent:2em;">Konser pertama saya di depan publik terjadi ketika saya berusia tiga belas tahun, di aula sekolah yang bau kaporit dan cat temboknya mengelupas. Penonton utamanya adalah orang tua murid dan beberapa guru yang duduk dengan ekspresi sopan yang mengandung harapan rendah.</p><p style="text-indent:2em;">Saya memainkan Nocturne in E-flat major karya Chopin. Tiga menit dua puluh detik yang saya hafalkan sampai ke tarikan napas terakhir. Saya tidak bisa melihat ekspresi penonton. Saya tidak bisa melihat apakah mereka menangis, tertidur, atau terpesona. Tapi saya bisa merasakan sesuatu yang berubah di ruangan itu—semacam kualitas keheningan yang berbeda dari keheningan biasa, lebih padat, lebih penuh.</p><p style="text-indent:2em;">Seorang perempuan mendekati saya setelah pertunjukan. Ia memegang tangan saya erat-erat dan berkata dengan suara yang tidak stabil: "Anak saya meninggal tiga bulan lalu. Ini pertama kalinya sejak itu saya tidak merasa sendirian."</p><p style="text-indent:2em;">Saat itulah saya memahami bahwa musik bukan tentang keindahan. Musik adalah tentang koneksi—antara jiwa yang bermain dan jiwa yang mendengar, melewati semua jarak dan semua ketidaksempurnaan.</p>` },
      { title: 'Epilog', subtitle: 'Nada yang Tidak Pernah Sunyi', content: `<p style="text-indent:2em;">Saya sekarang bermain di panggung-panggung konser di berbagai kota. Kadang ada yang terkejut ketika mengetahui saya tunanetra—mereka membayangkan keterbatasan itu harus tersembunyi atau diatasi. Saya selalu bilang: keterbatasan saya bukan hal yang perlu diatasi. Ia adalah bagian dari cara saya melihat dunia.</p><p style="text-indent:2em;">Karena ternyata, ketika kamu tidak bisa melihat dengan mata, kamu belajar mendengar dengan cara yang jauh lebih dalam. Kamu mendengar ketidaksempurnaan dalam suara orang lain—dan itulah yang paling manusiawi. Kamu mendengar nada sunyi di antara not-not—dan itulah justru yang paling berbicara.</p><p style="text-indent:2em;">Musik terbaik, saya percaya, lahir dari nada-nada yang tidak tertulis. Dari keheningan yang dengan berani mengisi ruang di antara bunyi.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'jejak-rempah': {
    title: 'Jejak Rempah Dunia',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Aroma yang Mengubah Sejarah', content: `<p style="text-indent:2em;">Bayangkan: sebutir pala yang tumbuh di Pulau Banda, Maluku, suatu hari di abad ke-15. Biji kecil berkulit keras itu tidak tahu bahwa aromanya akan menggerakkan armada perang, mendorong ekspedisi lintas samudra yang belum pernah dilakukan manusia, dan pada akhirnya mengubah peta kekuasaan dunia secara permanen.</p><p style="text-indent:2em;">Rempah-rempah—pala, cengkeh, lada, kayu manis—bagi kita hari ini adalah bumbu dapur yang bisa dibeli di supermarket terdekat dengan harga yang tidak seberapa. Tapi selama berabad-abad, rempah-rempah adalah komoditas yang nilainya melebihi emas, yang diperebutkan dengan darah dan nyawa, yang mendefinisikan siapa yang berkuasa dan siapa yang dikuasai.</p><p style="text-indent:2em;">Ini adalah kisah tentang aroma yang mengubah sejarah. Dan tentang bangsa-bangsa yang menjadi korban dari keharuman itu.</p>` },
      { title: 'Bab I', subtitle: 'Kepulauan Rempah', content: `<p style="text-indent:2em;">Kepulauan Maluku—yang oleh pedagang Arab dan Eropa disebut "Spice Islands"—adalah titik asal dari salah satu komoditas paling berharga dalam sejarah perdagangan dunia. Pala hanya tumbuh di Kepulauan Banda. Cengkeh hanya tumbuh di beberapa pulau di Maluku Utara. Selama berabad-abad, tidak ada satu pun tanaman ini yang bisa tumbuh di tempat lain di muka bumi.</p><p style="text-indent:2em;">Masyarakat Banda dan Ternate yang mendiami kepulauan ini telah berdagang rempah selama ribuan tahun sebelum orang Eropa mengetahui keberadaan mereka. Jaringan perdagangan mereka membentang dari Jawa hingga India, dari Arabia hingga pantai timur Afrika—sebuah sistem ekonomi yang canggih, berbasis kepercayaan dan hubungan antar-keluarga yang sudah berlangsung turun-temurun.</p><p style="text-indent:2em;">Sistem itulah yang akan dihancurkan ketika kapal-kapal Portugis pertama kali memasuki perairan Maluku pada tahun 1512.</p>` },
      { title: 'Bab II', subtitle: 'Perang Rempah', content: `<p style="text-indent:2em;">Pembantaian Banda tahun 1621 adalah salah satu peristiwa paling kelam dalam sejarah kolonialisme di Nusantara—dan salah satu yang paling jarang dibicarakan. Jan Pieterszoon Coen, Gubernur Jenderal VOC, memerintahkan pembunuhan massal terhadap penduduk Kepulauan Banda yang menolak menjual pala eksklusif kepada VOC dengan harga yang ditentukan sepihak.</p><p style="text-indent:2em;">Dari sekitar lima belas ribu penduduk Banda, kurang dari seribu yang selamat. Sisanya terbunuh, melarikan diri, atau dijual sebagai budak. Pulau-pulau yang subur itu kemudian dikerjakan oleh budak-budak yang didatangkan dari tempat lain, untuk menanam pala demi keuntungan segelintir pemegang saham VOC di Amsterdam yang tidak pernah melihat darah yang tertumpah untuk komoditas mereka.</p><p style="text-indent:2em;">Tapi rempah-rempah juga menciptakan resistensi. Perlawanan Sultan Baab Ullah di Ternate, strategi dagang Sultan Agung yang cerdik, para pedagang Bugis yang tidak pernah menyerah kepada monopoli Belanda—semua ini adalah cerita tentang bangsa yang menolak untuk sekadar menjadi angka dalam buku besar perdagangan kolonial.</p>` },
      { title: 'Epilog', subtitle: 'Warisan yang Masih Kita Rasakan', content: `<p style="text-indent:2em;">Hari ini, sebuah cengkeh yang tumbuh di Maluku Utara bisa kamu beli dengan beberapa ratus rupiah. Satu kantong pala dari Banda yang dulunya setara dengan sebidang tanah di Amsterdam kini tergeletak di rak rempah-rempah dengan harga yang tidak istimewa. Dunia telah berubah.</p><p style="text-indent:2em;">Tapi jejak rempah itu masih ada—dalam nama-nama jalan di kota-kota Eropa yang dibangun dari keuntungan perdagangan rempah, dalam arsip-arsip VOC yang masih tersimpan di Den Haag, dalam garis wajah dan nama keluarga masyarakat Maluku yang menyimpan memori tentang bangsa-bangsa yang datang dan mengubah segalanya.</p><p style="text-indent:2em;">Sejarah rempah adalah cermin. Ia menunjukkan kepada kita bahwa keserakahan tidak pernah berubah, bahwa kekuatan selalu menciptakan korban, tapi juga bahwa resistensi—sekecil apapun—tidak pernah benar-benar sia-sia.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'kota-kabut': {
    title: 'Kota di Balik Kabut',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Kota yang Tidak Pernah Terang', content: `<p style="text-indent:2em;">Kota Harimukti tidak tercantum dalam peta manapun. Bukan karena kecil—populasinya hampir seratus ribu jiwa—tapi karena tidak ada satupun penduduknya yang pernah berhasil mengambil foto yang cukup jelas untuk dipublikasikan. Kabut itu hadir dua puluh empat jam sehari, tujuh hari seminggu, tanpa musim dan tanpa pengecualian.</p><p style="text-indent:2em;">Orang-orang yang lahir di Harimukti tidak menganggap kabut itu aneh. Bagi mereka, kabut adalah kondisi normal—seperti gravitasi, seperti waktu. Yang aneh adalah cerita-cerita dari "orang luar" tentang sebuah benda bernama matahari yang bisa kamu lihat langsung tanpa rasa sakit di mata.</p><p style="text-indent:2em;">Tapi ada segelintir orang di Harimukti yang sudah lama curiga bahwa kabut itu bukan alami. Bahwa ada sesuatu—atau seseorang—yang membuatnya tetap ada.</p>` },
      { title: 'Bab I', subtitle: 'Anjali dan Peta yang Salah', content: `<p style="text-indent:2em;">Anjali adalah anak dari satu-satunya keluarga di Harimukti yang menyimpan peta dunia di dinding rumah mereka. Ayahnya, seorang mantan kartografer yang datang dari luar dan tidak pernah berhasil pergi lagi, telah menggantungkan peta itu sebagai pengingat bahwa dunia lebih besar dari yang bisa dilihat melalui kabut.</p><p style="text-indent:2em;">Di usia enam belas tahun, Anjali menemukan sesuatu yang membuat ayahnya menolak tidur selama tiga malam: dalam peta lama terbitan tiga puluh tahun yang lalu, Harimukti ada. Tapi di peta baru yang baru saja mereka dapatkan dari pedagang keliling, wilayah itu kosong—tidak ada kota, tidak ada nama, hanya kontur dataran tinggi yang seolah tidak berpenghuni.</p><p style="text-indent:2em;">"Siapa yang menghapus kita?" tanya Anjali.</p><p style="text-indent:2em;">Ayahnya menatap peta itu lama sekali sebelum menjawab: "Pertanyaan yang lebih penting: kenapa mereka ingin kita tidak ada?"</p>` },
      { title: 'Bab II', subtitle: 'Di Luar Kabut', content: `<p style="text-indent:2em;">Anjali adalah orang pertama dalam memori siapapun yang berhasil keluar dari Harimukti dan kembali lagi. Perjalanannya melewati batas kabut—yang terasa seperti menembus dinding air yang hangat—membawanya ke sisi lain: sebuah padang rumput yang tiba-tiba sangat cerah, dengan langit biru yang membuatnya sempoyongan karena tidak terbiasa.</p><p style="text-indent:2em;">Yang ia temukan di luar mengubah segalanya. Kota Harimukti memang ada di peta—tapi bukan sebagai kota biasa. Ia masuk dalam daftar "kawasan khusus" yang dikelola oleh sebuah perusahaan swasta yang namanya tidak dikenal. Di dokumen-dokumen pemerintah, Harimukti dicatat sebagai "zona percobaan iklim terkontrol."</p><p style="text-indent:2em;">Seseorang—selama puluhan tahun—telah menciptakan dan memelihara kabut itu secara sengaja. Dan seratus ribu orang di dalamnya tidak pernah tahu.</p>` },
      { title: 'Epilog', subtitle: 'Setelah Kabut', content: `<p style="text-indent:2em;">Apakah cahaya selalu baik? Ini adalah pertanyaan yang Anjali bawa pulang ke Harimukti setelah semua yang ia temukan di luar. Karena ternyata, membongkar kebenaran tidak serta merta menciptakan kebahagiaan. Beberapa penduduk Harimukti marah ketika tahu bahwa mereka telah dikelabui selama bertahun-tahun. Beberapa yang lain justru takut—takut pada dunia di luar kabut yang terasa terlalu terang, terlalu keras, terlalu cepat.</p><p style="text-indent:2em;">Tapi Anjali percaya bahwa lebih baik berjalan dengan mata terbuka dalam silau daripada nyaman dalam kegelapan yang direkayasa. Kabut bisa terasa seperti perlindungan—tapi perlindungan yang menghalangi kamu dari kenyataan pada akhirnya bukan perlindungan. Ia adalah penjara yang dindingnya terbuat dari nyaman.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'data-jiwa': {
    title: 'Data & Jiwa',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Apakah Kamu Lebih dari Data-mu?', content: `<p style="text-indent:2em;">Setiap hari kamu menghasilkan lebih dari 2,5 kuintiliun byte data. Dari lokasi GPS yang mencatat setiap persimpangan yang kamu lewati, hingga ritme jantung yang direkam oleh jam tangan pintarmu, hingga pola scrolling yang mengungkapkan apa yang menarik perhatianmu lebih dari yang kamu sadari sendiri—semua itu adalah data. Semua itu adalah kamu.</p><p style="text-indent:2em;">Atau benarkah?</p><p style="text-indent:2em;">Pertanyaan inilah yang mendorong saya menulis buku ini. Bukan sebagai argumen melawan teknologi—saya menggunakannya setiap hari, seperti kamu. Tapi sebagai undangan untuk memikirkan kembali satu hal fundamental: apa yang membuat kita manusia, dan apakah hal itu bisa didefinisikan, direkam, dan direplikasi oleh mesin?</p>` },
      { title: 'Bab I', subtitle: 'Mesin yang Belajar Menjadi Kamu', content: `<p style="text-indent:2em;">Ada sebuah eksperimen yang dilakukan oleh sebuah laboratorium AI di California: mereka melatih sebuah model bahasa menggunakan semua tulisan, email, dan pesan teks dari seorang penulis yang sudah meninggal—dengan izin keluarganya. Hasilnya mengejutkan: model itu bisa menulis dengan gaya yang sangat mirip sang penulis, menggunakan referensi yang sama, humor yang serupa, bahkan pola keraguan yang sama persis.</p><p style="text-indent:2em;">Keluarga sang penulis terbagi dalam dua pendapat yang sama keras. Sebagian merasa terhibur—seolah ada potongan dari orang yang mereka cintai yang masih ada. Sebagian lain merasa terganggu secara mendalam—merasa bahwa ada sesuatu yang esensial dari orang itu yang tidak tertangkap, dan ketidakhadiran esensi itu justru membuat replikasinya terasa seperti penghinaan.</p><p style="text-indent:2em;">Siapa yang benar? Mungkin keduanya. Dan mungkin itulah inti dari pertanyaan yang sedang kita hadapi sebagai spesies.</p>` },
      { title: 'Bab II', subtitle: 'Privasi sebagai Hak atas Diri Sendiri', content: `<p style="text-indent:2em;">Ketika kamu memberikan data kepada sebuah platform, kamu tidak hanya berbagi informasi. Kamu berbagi model prediktif tentang dirimu—model yang kadang lebih akurat dari yang kamu harapkan. Algoritma modern bisa memprediksi depresimu beberapa minggu sebelum kamu menyadarinya sendiri, berdasarkan perubahan pola bahasa dalam pesanmu. Bisa memprediksi keputusan karir yang akan kamu ambil berdasarkan konten yang kamu konsumsi. Bisa memprediksi—dengan akurasi yang mengganggu—apakah hubungan romantismu akan berakhir dalam enam bulan ke depan.</p><p style="text-indent:2em;">Ini bukan fiksi ilmiah. Ini penelitian yang sudah dipublikasikan.</p><p style="text-indent:2em;">Pertanyaannya bukan hanya "siapa yang boleh mengetahui hal-hal ini tentang kamu." Pertanyaan yang lebih dalam adalah: apakah kemampuan untuk diprediksi mengurangi kebebasanmu? Jika seseorang tahu dengan tepat keputusan apa yang akan kamu ambil, apakah kamu masih bebas?</p>` },
      { title: 'Epilog', subtitle: 'Jiwa yang Tidak Bisa Didata', content: `<p style="text-indent:2em;">Setelah semua penelitian yang saya lakukan untuk buku ini, saya tidak sampai pada kesimpulan bahwa AI itu berbahaya atau bahwa data itu jahat. Saya sampai pada sesuatu yang lebih sederhana: bahwa ada dimensi dari kemanusiaan yang tidak bisa dikompresi menjadi angka tanpa kehilangan sesuatu yang esensial.</p><p style="text-indent:2em;">Bukan karena kita terlalu kompleks untuk dipahami oleh mesin—mungkin suatu saat mesin akan memahami kita lebih baik dari kita memahami diri sendiri. Tapi karena pemahaman tanpa pengalaman subjektif, tanpa rasa sakit, tanpa kerentanan, tanpa cinta yang tidak rasional—bukanlah pemahaman yang sama.</p><p style="text-indent:2em;">Data bisa mendefinisikan polamu. Tapi jiwa adalah hal yang memilih untuk melanggar pola itu—demi alasan yang tidak selalu bisa dijelaskan, bahkan oleh dirinya sendiri. Dan mungkin itulah yang paling manusiawi dari segalanya.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'merah-langit': {
    title: 'Merah di Langit Timur',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Suara-Suara yang Dilupakan', content: `<p style="text-indent:2em;">Sejarah revolusi kemerdekaan Indonesia ditulis oleh para pemenang—sebagaimana semua sejarah selalu ditulis. Nama-nama besar terpajang di jalan-jalan, wajah-wajah tercetak di uang kertas, dan kisah-kisah heroik diulang setiap tahun di upacara bendera. Ini semua penting. Ini semua nyata.</p><p style="text-indent:2em;">Tapi ada suara-suara lain yang tidak pernah tercatat dalam buku sejarah resmi. Suara seorang perempuan Ambon yang menjadi kurir surat rahasia selama tiga tahun revolusi, membawa pesan di antara lipatan kain sarungnya setiap kali ia berjualan di pasar. Suara seorang petani Jawa yang tidak pernah angkat senjata tapi menyembunyikan lima pejuang di bawah lantai kandang kambing selama musim penghujan. Suara seorang pemuda Dayak yang menerjemahkan pesan radio dalam delapan bahasa daerah sehingga perlawanan bisa terkoordinasi melewati hutan-hutan yang tidak pernah ada di peta militer.</p><p style="text-indent:2em;">Buku ini adalah upaya untuk mengembalikan suara-suara itu ke tempat yang seharusnya.</p>` },
      { title: 'Bab I', subtitle: 'Mira — Kurir Tak Bernama', content: `<p style="text-indent:2em;">Mira Wulandari berusia delapan belas tahun ketika ia pertama kali diminta membawa pesan. Pesannya pendek: selembar kertas berukuran jari kelingking, ditulis dengan tinta yang dibuat dari campuran arang dan perasan buah, dalam kode yang hanya bisa dibaca oleh penerima yang tepat.</p><p style="text-indent:2em;">Ia bukan pahlawan dalam pengertian dramatis. Ia tidak pernah angkat senjata. Ia tidak pernah berpidato. Ia tidak pernah muncul di rapat-rapat strategi yang kelak akan dikenang dalam memoar para jenderal. Ia hanya berjalan—setiap hari, melewati pos-pos pemeriksaan serdadu Belanda dengan senyum yang sudah dilatih untuk terlihat bodoh dan tidak berbahaya—sambil membawa informasi yang bisa membuat puluhan orang selamat atau mati.</p><p style="text-indent:2em;">Selama tiga tahun revolusi, Mira membawa lebih dari empat ratus pesan. Tidak ada satu pun yang berhasil disita. Namanya tidak tercatat di mana pun.</p>` },
      { title: 'Bab II', subtitle: 'Api di Timur', content: `<p style="text-indent:2em;">Di Sulawesi Selatan, perlawanan terhadap penjajahan Belanda memiliki wajah yang berbeda dari narasi heroik yang biasa kita baca. Ia lebih sunyi, lebih tersebar, dan dalam banyak hal lebih keras.</p><p style="text-indent:2em;">Kapten Lilis—nama perang dari seorang guru sekolah rakyat berusia tiga puluh dua tahun bernama Halimah Abdullah—memimpin jaringan perlawanan yang terdiri hampir seluruhnya dari perempuan. Alasannya pragmatis: perempuan dicurigai lebih sedikit, diperiksa lebih longgar, dan memiliki akses ke ruang-ruang sosial yang tertutup bagi laki-laki. Tapi alasan yang lebih dalam adalah sesuatu yang Halimah pernah katakan kepada murid-muridnya: "Mereka bisa melarang kita membawa senjata. Mereka tidak bisa melarang kita berpikir."</p>` },
      { title: 'Epilog', subtitle: 'Warisan yang Masih Berutang', content: `<p style="text-indent:2em;">Indonesia berhutang kemerdekaan bukan hanya kepada para proklamator dan panglima perang yang namanya kita hafalkan sejak sekolah dasar. Indonesia berhutang kepada ribuan—mungkin puluhan ribu—individu yang tidak tercatat, yang berkontribusi dengan cara yang tidak dramatis, yang tidak meminta pengakuan dan tidak mendapatkannya.</p><p style="text-indent:2em;">Kita tidak bisa mengembalikan nama mereka satu per satu ke buku sejarah. Tapi kita bisa melakukan hal yang lebih penting: kita bisa mengubah cara kita memahami sejarah itu sendiri. Sejarah bukan hanya tentang orang-orang besar yang mengambil keputusan-keputusan besar. Sejarah adalah tentang jutaan keputusan kecil yang diambil oleh orang-orang biasa—untuk tetap berani, untuk tidak menyerah, untuk percaya bahwa hari ini yang gelap akan menjadi fajar suatu saat.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'rumus-bahagia': {
    title: 'Rumus Kebahagiaan',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Mengapa Kita Salah Mencari Bahagia', content: `<p style="text-indent:2em;">Jika ada satu hal yang penelitian psikologi selama lima puluh tahun terakhir ajarkan kepada kita, ini dia: manusia sangat buruk dalam memprediksi apa yang akan membuat mereka bahagia.</p><p style="text-indent:2em;">Kita membayangkan bahwa kenaikan gaji itu akan mengubah segalanya—padahal efeknya memudar dalam waktu tiga bulan. Kita membayangkan bahwa jika kita pindah ke kota yang lebih besar, punya mobil yang lebih bagus, atau menikahi orang yang tepat, barulah kita akan merasa cukup—padahal kebahagiaan kita cenderung kembali ke level "setpoint" yang relatif stabil tidak lama setelah perubahan itu terjadi.</p><p style="text-indent:2em;">Ini bukan berarti tujuan-tujuan itu tidak berharga. Tapi ada cara-cara jauh lebih efektif untuk meningkatkan kebahagiaan yang kita abaikan—bukan karena tidak tahu, tapi karena otak kita secara konsisten meremehkannya.</p>` },
      { title: 'Bab I', subtitle: 'Ilusi Pencapaian', content: `<p style="text-indent:2em;">Psikolog Daniel Gilbert menyebut fenomena ini "affective forecasting error"—kesalahan dalam memprediksi bagaimana perasaan kita di masa depan. Ketika kita membayangkan mendapat promosi jabatan, kita cenderung membayangkan kebahagiaan itu murni dan tidak tercampur. Kita tidak membayangkan bahwa bersamaan dengan promosi itu, tanggung jawab baru akan datang, ekspektasi orang lain akan meningkat, dan waktu istirahat kita akan berkurang.</p><p style="text-indent:2em;">Dalam sebuah studi yang terkenal, Gilbert dan rekan-rekannya menemukan bahwa pemenang lotre dan orang yang mengalami kecelakaan yang mengakibatkan kelumpuhan—dalam jangka panjang—melaporkan tingkat kebahagiaan yang jauh lebih setara dibandingkan prediksi hampir semua orang. Para pemenang lotre tidak sebahagia yang dibayangkan. Para penderita kelumpuhan tidak sesengsara yang ditakutkan.</p><p style="text-indent:2em;">Implikasinya mengejutkan: jika pencapaian besar tidak membuat kita seterbahagia yang kita bayangkan, dan kehilangan besar tidak menghancurkan kita se-permanen yang kita takutkan—apa yang sebenarnya paling konsisten berkontribusi pada kebahagiaan kita?</p>` },
      { title: 'Bab II', subtitle: 'Formula yang Bekerja', content: `<p style="text-indent:2em;">Jawabannya, dari ratusan penelitian lintas budaya dan dekade, ternyata relatif konsisten: hubungan yang bermakna, rasa tujuan dan kontribusi, gerakan fisik yang cukup, tidur yang cukup, dan—yang paling sering diabaikan—praktik perhatian dan syukur yang aktif.</p><p style="text-indent:2em;">Ini terdengar sederhana sampai membosankan. Dan justru itulah masalahnya: otak kita secara evolusioner dirancang untuk mencari hal-hal baru dan mengesankan. "Lakukan hal-hal yang sederhana dan konsisten" bukan narasi yang menarik. Tapi data menunjukkan bahwa itulah yang benar-benar bekerja.</p><p style="text-indent:2em;">Dalam satu studi selama delapan puluh tahun yang dilakukan Harvard—mungkin penelitian kebahagiaan terpanjang dalam sejarah—satu variabel yang paling konsisten memprediksi kebahagiaan dan kesehatan di hari tua adalah kualitas hubungan interpersonal. Bukan kekayaan. Bukan prestasi. Bukan bahkan kesehatan fisik di usia muda. Tapi apakah orang itu punya seseorang yang bisa diandalkan ketika dunia terasa runtuh.</p>` },
      { title: 'Epilog', subtitle: 'Bukan Rumus, Tapi Latihan', content: `<p style="text-indent:2em;">Saya memilih judul "Rumus Kebahagiaan" dengan ironi yang sengaja. Karena pada akhirnya, kebahagiaan bukan sesuatu yang bisa dihitung seperti persamaan matematika—input A ditambah input B sama dengan output kebahagiaan C. Ia terlalu manusiawi untuk sesederhana itu.</p><p style="text-indent:2em;">Yang ada adalah praktik. Latihan sehari-hari, seperti berolahraga—hasilnya tidak langsung terlihat, tapi konsistensinya yang membangun fondasi. Gratitude journaling yang terasa aneh di minggu pertama tapi mengubah cara pandangmu secara fundamental di bulan ketiga. Percakapan yang dalam dengan seseorang yang kamu percaya, bukan sekadar update status kehidupan masing-masing.</p><p style="text-indent:2em;">Kebahagiaan adalah kata kerja lebih dari kata benda. Bukan sesuatu yang kamu capai dan miliki, tapi sesuatu yang kamu lakukan—setiap hari, dalam pilihan-pilihan kecil yang jarang terasa heroik tapi selalu bermakna.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'labirin-angka': {
    title: 'Labirin Angka',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Matematika Adalah Bahasa Semesta', content: `<p style="text-indent:2em;">Galileo Galilei pernah menulis bahwa buku alam semesta ditulis dalam bahasa matematika, dan tanpa memahami bahasa itu, kita hanya berjalan dalam labirin gelap. Saya setuju—tapi dengan satu catatan: labirin itu tidak menakutkan. Labirin itu indah.</p><p style="text-indent:2em;">Masalah dengan cara matematika diajarkan di sekolah adalah bahwa ia disajikan sebagai kumpulan prosedur yang harus dihafal dan prosedur yang harus diikuti—bukan sebagai petualangan intelektual yang penuh kejutan. Seorang siswa yang belajar rumus luas lingkaran tanpa pernah tahu bahwa π adalah bilangan yang entah dari mana muncul dalam deskripsi setengah fenomena fisika di alam semesta—siswa itu tidak belajar matematika. Ia belajar aritmatika mekanis.</p><p style="text-indent:2em;">Buku ini adalah undangan ke labirin yang sesungguhnya.</p>` },
      { title: 'Bab I', subtitle: 'Keajaiban Fibonacci', content: `<p style="text-indent:2em;">Ambil sepotong bunga matahari. Hitung biji-bijinya dalam pola spiral yang melingkar ke kanan. Lalu hitung pola spiral yang melingkar ke kiri. Dalam hampir semua bunga matahari yang pernah ada di muka bumi, jumlah kedua spiral itu adalah dua angka yang berdekatan dalam deret Fibonacci: 34 dan 55, atau 55 dan 89, atau 89 dan 144.</p><p style="text-indent:2em;">Ini bukan kebetulan. Deret Fibonacci—1, 1, 2, 3, 5, 8, 13, 21, 34, 55...—muncul di mana-mana di alam dengan frekuensi yang tidak bisa dijelaskan dengan kebetulan: dalam susunan kelopak bunga mawar, dalam spiral cangkang nautilus, dalam percabangan pohon, dalam pola pertumbuhan kristal salju.</p><p style="text-indent:2em;">Mengapa? Karena pertumbuhan yang menggunakan rasio golden ratio (φ ≈ 1,618) adalah yang paling efisien secara ruang. Alam, tampaknya, adalah matematikawan yang jenius—ia menemukan solusi optimal miliaran tahun sebelum manusia menciptakan kalkulus untuk mendeskripsikannya.</p>` },
      { title: 'Bab II', subtitle: 'Paradoks yang Membalik Intuisi', content: `<p style="text-indent:2em;">Paradoks ulang tahun adalah salah satu trik terbaik matematika untuk menunjukkan betapa tidak dapat dipercayanya intuisi kita. Pertanyaannya: dalam sebuah ruangan berisi 23 orang, berapa probabilitas bahwa setidaknya dua orang di antaranya berbagi tanggal ulang tahun yang sama?</p><p style="text-indent:2em;">Jawaban intuitif kebanyakan orang: sangat kecil. Setahun ada 365 hari, ada 23 orang, hampir mustahil ada yang sama.</p><p style="text-indent:2em;">Jawaban matematika: sekitar 50,7%. Lebih sering terjadi daripada tidak terjadi.</p><p style="text-indent:2em;">Dengan 50 orang di ruangan, probabilitasnya melonjak ke 97%. Dengan 70 orang, hampir pasti (99,9%) ada dua orang yang berbagi ulang tahun. Otak kita secara konsisten meremehkan probabilitas karena kita berpikir tentang diri kita sendiri—"apa kemungkinan seseorang berbagi ulang tahun dengan saya"—bukan tentang semua pasangan yang mungkin.</p><p style="text-indent:2em;">Matematika mengajarkan kita untuk berpikir tentang semua kemungkinan, bukan hanya tentang perspektif kita sendiri. Ini, saya percaya, adalah keterampilan yang jauh melampaui matematika itu sendiri.</p>` },
      { title: 'Epilog', subtitle: 'Keluar dari Labirin', content: `<p style="text-indent:2em;">Keluar dari labirin angka bukan berarti kamu sudah menguasai matematika. Tidak ada yang pernah menguasai matematika sepenuhnya—bidang ini terlalu luas, terlalu dalam, dan terus berkembang. Ahli matematika terbaik di dunia bekerja pada soal-soal yang tidak terpecahkan selama puluhan tahun, kadang seumur hidup.</p><p style="text-indent:2em;">Tapi yang bisa kamu bawa keluar dari labirin ini adalah cara pandang: bahwa di balik angka-angka ada pola, di balik pola ada keindahan, dan di balik keindahan ada sesuatu yang lebih besar dari sekadar perhitungan. Matematika adalah cara kita—sebagai spesies—mencoba memahami mengapa semesta ini teratur, mengapa ada hukum dan bukan kekacauan, mengapa bilangan prima tersebar dengan cara yang bahkan belum sepenuhnya kita pahami meski sudah ribuan tahun berusaha.</p><p style="text-indent:2em;">Labirin angka tidak punya pintu keluar tunggal. Setiap jawaban membuka pintu ke pertanyaan baru. Dan itu, saya pikir, adalah hal paling indah tentang matematika.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'bumi-luka': {
    title: 'Bumi yang Terluka',
    author: 'Wilbert',
    chapters: [
      { title: 'Pendahuluan', subtitle: 'Data yang Tidak Bisa Kita Abaikan', content: `<p style="text-indent:2em;">Saya mulai menulis buku ini di sebuah desa pesisir di Sulawesi Selatan, di mana seorang nelayan tua bernama Pak Sarif menunjukkan kepada saya batu karang tempat ia biasa menyelam empat puluh tahun yang lalu. "Dulu di sini penuh warna," katanya. "Sekarang putih semua."</p><p style="text-indent:2em;">Pemutihan karang—coral bleaching—terjadi ketika suhu laut meningkat dan ganggang simbiotik yang memberi karang warnanya terpaksa meninggalkan inangnya. Karang tidak langsung mati, tapi ia dalam kondisi kritis. Jika suhu tidak turun dalam beberapa minggu, kematian massal tak terhindarkan. Sejak 2016, pemutihan massal telah terjadi di lebih dari setengah Great Barrier Reef Australia, dan di ribuan terumbu karang lain di seluruh dunia.</p><p style="text-indent:2em;">Pak Sarif tidak tahu istilah "coral bleaching." Ia tidak membaca jurnal ilmiah. Tapi ia tahu—dengan pengetahuan yang dibangun dari empat dekade menyelami laut yang sama—bahwa sesuatu yang sangat salah sedang terjadi.</p>` },
      { title: 'Bab I', subtitle: 'Angka-Angka yang Tidak Bisa Berbohong', content: `<p style="text-indent:2em;">Sejak revolusi industri, konsentrasi karbon dioksida di atmosfer telah meningkat dari sekitar 280 ppm (parts per million) menjadi lebih dari 420 ppm—level tertinggi dalam setidaknya 800.000 tahun terakhir, berdasarkan data dari inti es di Antartika. Suhu rata-rata global telah naik sekitar 1,1 derajat Celsius. Permukaan laut telah naik sekitar 20 sentimeter. Sembilan dari sepuluh tahun terpanas dalam sejarah pencatatan terjadi setelah tahun 2010.</p><p style="text-indent:2em;">Ini bukan prediksi. Ini pengukuran. Data yang dikumpulkan oleh ribuan ilmuwan dari ratusan institusi di seluruh dunia, dengan metode yang berbeda-beda, yang konsisten menunjukkan arah yang sama.</p><p style="text-indent:2em;">Tapi angka-angka tidak menangis. Pak Sarif menangis.</p>` },
      { title: 'Bab II', subtitle: 'Siapa yang Paling Menderita', content: `<p style="text-indent:2em;">Ada ironi yang menyakitkan dalam krisis iklim: mereka yang paling sedikit berkontribusi pada masalah ini adalah mereka yang pertama dan paling parah merasakannya. Negara-negara kepulauan kecil di Pasifik—Tuvalu, Kiribati, Marshall Islands—menghasilkan emisi karbon yang kurang dari 0,001% total global. Tapi mereka menghadapi prospek kehilangan sebagian besar wilayah mereka di bawah air dalam beberapa dekade mendatang.</p><p style="text-indent:2em;">Komunitas adat yang hidupnya bergantung pada pola cuaca yang konsisten—nelayan, petani subsisten, penggembala—adalah mereka yang paling rentan terhadap ketidakstabilan iklim yang semakin intens. Di Indonesia, petani padi di Jawa dan Bali melaporkan perubahan pola hujan yang mengganggu kalender tanam tradisional yang sudah digunakan selama ratusan tahun. Kegagalan panen bukan sekadar kerugian ekonomi—ia adalah kehancuran identitas, karena bagi banyak komunitas, pertanian bukan hanya mata pencaharian tapi cara hidup.</p>` },
      { title: 'Epilog', subtitle: 'Bukan Akhir Dunia, Tapi Awal Pilihan', content: `<p style="text-indent:2em;">Saya menulis buku ini bukan untuk membuat kamu merasa bersalah. Rasa bersalah tanpa tindakan adalah beban yang tidak produktif. Saya menulis ini karena percaya bahwa memahami masalah secara jujur adalah prasyarat untuk menghadapinya dengan cara yang bermartabat.</p><p style="text-indent:2em;">Krisis iklim bukan akhir dunia. Bumi akan baik-baik saja—ia sudah bertahan dari lima kepunahan massal sebelumnya. Yang terancam adalah peradaban manusia seperti yang kita kenal, ekosistem yang mendukung kehidupan seperti yang ada sekarang, dan paling langsung: kehidupan jutaan manusia yang paling rentan di baris paling depan perubahan ini.</p><p style="text-indent:2em;">Tapi perubahan yang bermakna masih mungkin. Energi terbarukan kini lebih murah dari energi fosil di banyak bagian dunia. Hutan bisa ditanam kembali. Laut bisa dipulihkan—lambat, tapi nyata. Teknologi dan, lebih penting, kemauan politik dan sosial untuk menggunakannya—itulah satu-satunya variabel yang masih terbuka.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  },

  'surat-tanpa-nama': {
    title: 'Surat Tanpa Nama',
    author: 'Wilbert',
    chapters: [
      { title: 'Prolog', subtitle: 'Kotak di Bawah Ranjang', content: `<p style="text-indent:2em;">Nenek saya meninggal pada suatu hari Jumat di bulan Mei, di usianya yang ke delapan puluh tujuh, dengan tenang di ranjang yang sama yang telah ia tiduri selama enam puluh tahun. Tidak ada pesan terakhir yang dramatis, tidak ada pengakuan yang tersembunyi. Hanya napas terakhir yang terdengar seperti helaan napas seseorang yang akhirnya boleh beristirahat.</p><p style="text-indent:2em;">Kami menemukan kotak itu tiga hari kemudian, ketika membersihkan kamarnya. Sebuah kotak kayu jati kecil, terkunci, dengan kunci yang menggantung di leher nenek bersama locket yang kami kira hanya menyimpan foto almarhum kakek. Ternyata locket itu menyimpan dua hal: foto kakek, dan kunci kotak itu.</p><p style="text-indent:2em;">Di dalam kotak: empat puluh tujuh surat. Semuanya tanpa nama pengirim. Semuanya dalam tulisan tangan yang sama—tulisan tangan yang bukan tulisan nenek, bukan tulisan kakek.</p>` },
      { title: 'Bab I', subtitle: 'Tulisan Tangan dari Masa Lalu', content: `<p style="text-indent:2em;">Ibu saya tidak mau membuka surat-surat itu. "Itu milik Nenek," katanya. "Urusan Nenek." Tapi saya tidak bisa membiarkannya. Ada sesuatu dalam tulisan tangan itu—tegak, teratur, dengan penggunaan huruf-huruf Belanda yang sesekali muncul di antara bahasa Indonesia—yang mengatakan kepada saya bahwa surat-surat ini bukan sekedar kenangan biasa.</p><p style="text-indent:2em;">Surat pertama bertanggal 14 Maret 1947. Nenek baru berusia sembilan belas tahun. Indonesia baru dua tahun merdeka, tapi penjajah belum benar-benar pergi—Agresi Militer Belanda I akan terjadi beberapa bulan kemudian. Zaman yang penuh dengan ketidakpastian, dengan pilihan-pilihan yang tidak ada yang mudah.</p><p style="text-indent:2em;"><em>"Kalau saya tidak pernah menulis surat ini," bunyi kalimat pembuka surat pertama itu, "maka saya adalah pengecut. Kalau saya mengirimkannya, maka saya adalah orang yang egois. Ini adalah pilihan yang saya tidak tahu bagaimana membuat keputusannya—jadi saya menulis saja dulu, dan menyimpannya, sambil berdoa agar suatu hari saya punya keberanian yang cukup untuk melakukan salah satunya."</em></p>` },
      { title: 'Bab II', subtitle: 'Kisah Cinta di Tengah Revolusi', content: `<p style="text-indent:2em;">Dari empat puluh tujuh surat itu, sebuah kisah mulai terbentuk. Pengirimnya adalah seorang pemuda bernama Adriaan—setengah Belanda, setengah Jawa, lahir di Batavia dan besar di antara dua dunia yang saling membenci. Ia bertemu nenek muda saya di sebuah klinik darurat di pinggiran kota, di mana nenek bekerja sebagai pembantu perawat dan Adriaan datang dengan luka di bahu kirinya yang tidak mau ia ceritakan asal-usulnya.</p><p style="text-indent:2em;">Mereka berkenalan. Lalu berbicara. Lalu—dalam dunia yang sedang terbakar—mereka saling mencintai dengan cara yang keduanya tahu tidak bisa berakhir baik.</p><p style="text-indent:2em;">Di surat ke-dua puluh tiga, Adriaan menulis: "Kamu pernah bertanya mengapa saya tidak pernah mengirimkan nama saya. Jawabannya: karena nama saya adalah penghalang. Nama saya membawa sejarah yang bukan pilihan saya tapi tetap menjadi beban saya. Di antara kata-kata ini, saya hanya ingin menjadi seseorang yang mencintaimu—bukan perwakilan dari sisi mana pun dalam perang ini."</p>` },
      { title: 'Epilog', subtitle: 'Apa yang Diam-Diam Diwariskan', content: `<p style="text-indent:2em;">Saya tidak pernah menemukan siapa Adriaan sebenarnya. Pencarian arsip membawa saya ke beberapa jalur yang menjanjikan tapi tidak ada yang konklusif. Mungkin ia pergi setelah Belanda menyerahkan kedaulatan. Mungkin ia mati dalam satu dari sekian banyak bentrokan yang terjadi di tahun-tahun itu. Mungkin ia hidup sampai tua di suatu tempat, membawa kenangan yang sama persis seperti yang nenek saya bawa.</p><p style="text-indent:2em;">Yang pasti adalah ini: nenek saya menyimpan empat puluh tujuh surat itu selama hampir tujuh puluh tahun. Menyimpannya dalam kotak yang terkunci, kunci yang selalu ia bawa dekat dengan hatinya. Tidak membakarnya—sesuatu yang dengan mudah bisa ia lakukan. Tidak menceritakannya kepada siapa pun.</p><p style="text-indent:2em;">Mungkin ada cinta yang tidak perlu diketahui semua orang untuk tetap nyata. Mungkin ada bagian dari diri kita yang kita jaga dengan sungguh-sungguh—bukan karena memalukan, tapi karena terlalu berharga untuk dibagi sembarangan. Dan mungkin ketika seseorang pergi, mereka mewariskan bukan hanya benda-benda yang bisa dilihat, tapi juga ruang-ruang dalam hatinya yang pernah dihuni oleh seseorang yang kita tidak pernah kenal.</p><p style="text-align:center; font-weight:bold; font-style:italic; margin-top:48px; font-size:1.2em; color:#353232;">— Selesai —</p>` }
    ]
  }

};

// ===== READER STATE =====
let readerCurrentBook = null;
let readerCurrentChapter = 0;
let readerFontSize = 19;


function renderReaderChapters() {
  const container = document.getElementById('reader-chapters');
  if (!readerCurrentBook) return;
  container.innerHTML = readerCurrentBook.chapters.map((ch, i) => `
    <button onclick="goToReaderChapter(${i})" id="reader-ch-btn-${i}"
      style="flex-shrink:0; padding:6px 16px; border-radius:100px; font-size:12px; font-weight:700; font-family:'Poppins',sans-serif; cursor:pointer; border:none; transition:all 0.2s;
      background:${i === readerCurrentChapter ? '#353232' : 'transparent'};
      color:${i === readerCurrentChapter ? 'white' : '#797979'};">
      ${ch.title}
    </button>
  `).join('');
}

// ===== ILLUSTRATION GENERATOR =====
function getBookIllustration(bookId, chapterIndex, subtitle) {
  const illus = {
    // Lentera di Ujung Malam — dark city / lantern scenes
    lentera: [
      // Ch 0 — kota malam & lentera
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <defs><radialGradient id="lg0" cx="50%" cy="60%" r="55%"><stop offset="0%" stop-color="#F0A500" stop-opacity="0.35"/><stop offset="100%" stop-color="#06101F" stop-opacity="0"/></radialGradient></defs>
        <rect width="640" height="220" fill="#06101F"/>
        <rect x="0" y="220" width="640" height="0" fill="#060E1A"/>
        <!-- stars -->
        <circle cx="80" cy="25" r="1.2" fill="white" opacity="0.7"/><circle cx="200" cy="14" r="1" fill="white" opacity="0.6"/><circle cx="340" cy="30" r="1.5" fill="white" opacity="0.8"/><circle cx="480" cy="18" r="1" fill="white" opacity="0.5"/><circle cx="580" cy="28" r="1.2" fill="white" opacity="0.7"/><circle cx="130" cy="45" r="1" fill="white" opacity="0.4"/><circle cx="420" cy="50" r="1" fill="white" opacity="0.5"/><circle cx="610" cy="10" r="1" fill="white" opacity="0.6"/>
        <!-- buildings silhouette -->
        <rect x="0" y="130" width="60" height="90" fill="#0A1828"/><rect x="10" y="110" width="40" height="20" fill="#0A1828"/>
        <rect x="65" y="115" width="80" height="105" fill="#0C1E30"/><rect x="75" y="100" width="20" height="16" fill="#0C1E30"/>
        <rect x="150" y="105" width="55" height="115" fill="#0A1828"/><rect x="160" y="90" width="35" height="16" fill="#0A1828"/>
        <rect x="210" y="125" width="70" height="95" fill="#0D2035"/>
        <rect x="285" y="90" width="90" height="130" fill="#0A1828"/><rect x="300" y="75" width="60" height="16" fill="#0A1828"/>
        <rect x="380" y="118" width="65" height="102" fill="#0C1E30"/>
        <rect x="450" y="100" width="85" height="120" fill="#0A1828"/><rect x="470" y="85" width="45" height="16" fill="#0A1828"/>
        <rect x="540" y="128" width="50" height="92" fill="#0D2035"/>
        <rect x="595" y="115" width="45" height="105" fill="#0A1828"/>
        <!-- windows lit -->
        <rect x="18" y="125" width="8" height="6" fill="#FFC840" opacity="0.7" rx="1"/><rect x="32" y="125" width="8" height="6" fill="#FFC840" opacity="0.5" rx="1"/>
        <rect x="80" y="118" width="8" height="6" fill="#FFD870" opacity="0.6" rx="1"/><rect x="95" y="128" width="8" height="6" fill="#FFC840" opacity="0.4" rx="1"/>
        <rect x="160" y="108" width="8" height="6" fill="#FFC840" opacity="0.7" rx="1"/><rect x="175" y="120" width="8" height="6" fill="#FFD870" opacity="0.5" rx="1"/>
        <rect x="298" y="98" width="8" height="6" fill="#FFD870" opacity="0.6" rx="1"/><rect x="315" y="110" width="8" height="6" fill="#FFC840" opacity="0.8" rx="1"/><rect x="330" y="98" width="8" height="6" fill="#FFC840" opacity="0.5" rx="1"/>
        <rect x="460" y="100" width="8" height="6" fill="#FFD870" opacity="0.7" rx="1"/><rect x="478" y="115" width="8" height="6" fill="#FFC840" opacity="0.4" rx="1"/>
        <!-- glow overlay -->
        <rect width="640" height="220" fill="url(#lg0)"/>
        <!-- lantern center -->
        <line x1="320" y1="0" x2="320" y2="62" stroke="#CCBBAA" stroke-width="1.5"/>
        <rect x="305" y="62" width="30" height="38" rx="3" fill="#D4A020" stroke="#CCBBAA" stroke-width="1"/>
        <rect x="307" y="65" width="26" height="29" rx="2" fill="#FFF3C4" opacity="0.75"/>
        <circle cx="320" cy="74" r="10" fill="#F0A500" opacity="0.7"/>
        <rect x="310" y="100" width="20" height="8" rx="3" fill="#B8881A"/>
        <!-- road reflection -->
        <ellipse cx="320" cy="195" rx="60" ry="12" fill="#F0A500" opacity="0.12"/>
        <text x="320" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#F0A500" opacity="0.5" letter-spacing="3">SURABAYA — MALAM PERTAMA</text>
      </svg>`,
      // Ch 1 — terminal bus
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <rect width="640" height="220" fill="#0D1520"/>
        <rect x="0" y="160" width="640" height="60" fill="#080F18"/>
        <!-- terminal roof -->
        <rect x="60" y="70" width="520" height="100" rx="4" fill="#1A2A3A" opacity="0.8"/>
        <rect x="60" y="65" width="520" height="12" rx="2" fill="#243444"/>
        <!-- columns -->
        <rect x="100" y="77" width="12" height="100" fill="#1E2E3E"/><rect x="200" y="77" width="12" height="100" fill="#1E2E3E"/><rect x="300" y="77" width="12" height="100" fill="#1E2E3E"/><rect x="400" y="77" width="12" height="100" fill="#1E2E3E"/><rect x="500" y="77" width="12" height="100" fill="#1E2E3E"/>
        <!-- bus -->
        <rect x="150" y="110" width="200" height="60" rx="6" fill="#2A4060"/><rect x="155" y="115" width="30" height="24" rx="2" fill="#3A6090" opacity="0.8"/><rect x="190" y="115" width="30" height="24" rx="2" fill="#3A6090" opacity="0.8"/><rect x="225" y="115" width="30" height="24" rx="2" fill="#3A6090" opacity="0.7"/><rect x="260" y="115" width="30" height="24" rx="2" fill="#3A6090" opacity="0.6"/><rect x="155" y="155" width="20" height="4" rx="2" fill="#1A2A3A"/><rect x="315" y="155" width="20" height="4" rx="2" fill="#1A2A3A"/>
        <!-- clock -->
        <circle cx="320" cy="50" r="18" fill="none" stroke="#4A6A8A" stroke-width="2"/>
        <text x="320" y="56" text-anchor="middle" font-family="Courier New,monospace" font-size="12" fill="#88BBCC" font-weight="bold">02:47</text>
        <!-- figure with suitcase -->
        <circle cx="480" cy="118" r="9" fill="#2A3A4A"/><rect x="474" y="127" width="12" height="28" rx="2" fill="#2A3A4A"/>
        <rect x="490" y="138" width="8" height="12" rx="2" fill="#1A2A3A" stroke="#3A5A7A" stroke-width="1"/>
        <!-- floor reflection -->
        <line x1="60" y1="170" x2="580" y2="170" stroke="#2A4060" stroke-width="0.5" opacity="0.5"/>
        <!-- lights -->
        <circle cx="160" cy="75" r="4" fill="#FFD870" opacity="0.8"/><circle cx="260" cy="75" r="4" fill="#FFD870" opacity="0.7"/><circle cx="360" cy="75" r="4" fill="#FFD870" opacity="0.8"/><circle cx="460" cy="75" r="4" fill="#FFD870" opacity="0.7"/>
        <text x="320" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#4A7A9A" opacity="0.6" letter-spacing="2">TERMINAL BUNGURASIH</text>
      </svg>`,
      // Ch 2 — rumah kos & Bu Ratna
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <rect width="640" height="220" fill="#0E1A10"/>
        <!-- house facade -->
        <rect x="160" y="60" width="320" height="140" rx="4" fill="#182818"/>
        <rect x="160" y="60" width="320" height="14" fill="#1E3018"/>
        <!-- roof triangle -->
        <polygon points="140,60 320,20 480,60" fill="#122012"/>
        <!-- door -->
        <rect x="290" y="130" width="60" height="70" rx="3" fill="#0E1A10"/><rect x="292" y="132" width="28" height="36" rx="2" fill="#1A3020" opacity="0.5"/><rect x="324" y="132" width="24" height="36" rx="2" fill="#1A3020" opacity="0.5"/>
        <!-- windows with warm glow -->
        <rect x="185" y="90" width="55" height="40" rx="3" fill="#FFD870" opacity="0.25"/><rect x="185" y="90" width="55" height="40" rx="3" fill="none" stroke="#2A4025" stroke-width="2"/>
        <rect x="400" y="90" width="55" height="40" rx="3" fill="#FFD870" opacity="0.20"/><rect x="400" y="90" width="55" height="40" rx="3" fill="none" stroke="#2A4025" stroke-width="2"/>
        <!-- silhouette in window -->
        <ellipse cx="213" cy="100" rx="8" ry="10" fill="#8B5020" opacity="0.6"/>
        <rect x="205" y="110" width="16" height="16" rx="2" fill="#8B5020" opacity="0.5"/>
        <!-- batik pattern hint on door frame -->
        <rect x="287" y="128" width="66" height="4" fill="#2A4830"/>
        <!-- path to door -->
        <path d="M280 200 L320 200 L340 170 L300 170 Z" fill="#182818" opacity="0.5"/>
        <!-- garden elements -->
        <line x1="150" y1="200" x2="155" y2="150" stroke="#2A5020" stroke-width="2"/><ellipse cx="152" cy="148" rx="10" ry="14" fill="#1E4018"/>
        <line x1="490" y1="200" x2="488" y2="155" stroke="#2A5020" stroke-width="2"/><ellipse cx="488" cy="153" rx="8" ry="12" fill="#1E4018"/>
        <text x="320" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#4A7A50" opacity="0.6" letter-spacing="2">KOS-KOSAN GANG CEMARA</text>
      </svg>`,
      // Ch 3 — warung kopi
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <rect width="640" height="220" fill="#1A0E05"/>
        <!-- warung structure -->
        <rect x="120" y="80" width="400" height="120" rx="4" fill="#2A1A08"/><rect x="120" y="80" width="400" height="16" fill="#3A2A10"/>
        <!-- awning -->
        <polygon points="110,80 530,80 550,65 90,65" fill="#4A2A10"/>
        <!-- table with coffee -->
        <rect x="260" y="155" width="120" height="8" rx="2" fill="#3A2010"/><rect x="270" y="163" width="10" height="20" fill="#3A2010"/><rect x="360" y="163" width="10" height="20" fill="#3A2010"/>
        <!-- coffee cup -->
        <ellipse cx="320" cy="150" rx="18" ry="8" fill="#1A0E05"/><rect x="302" y="142" width="36" height="15" rx="3" fill="#2A1A08" stroke="#C8A050" stroke-width="1"/>
        <ellipse cx="320" cy="142" rx="18" ry="5" fill="#1A0A02"/>
        <path d="M300 148 Q290 148 290 155 Q290 162 300 162" fill="none" stroke="#C8A050" stroke-width="1.5"/>
        <!-- steam -->
        <path d="M310 138 Q308 132 312 126 Q316 120 314 114" fill="none" stroke="#C8A050" stroke-width="1" opacity="0.6"/>
        <path d="M320 136 Q318 130 322 124 Q326 118 324 112" fill="none" stroke="#C8A050" stroke-width="1" opacity="0.5"/>
        <path d="M330 138 Q328 132 332 126 Q336 120 334 114" fill="none" stroke="#C8A050" stroke-width="1" opacity="0.4"/>
        <!-- old tree roots -->
        <line x1="540" y1="200" x2="545" y2="80" stroke="#2A1A08" stroke-width="8"/><line x1="545" y1="130" x2="580" y2="100" stroke="#2A1A08" stroke-width="5"/><line x1="545" y1="150" x2="510" y2="120" stroke="#2A1A08" stroke-width="4"/>
        <ellipse cx="545" cy="75" rx="40" ry="30" fill="#1E3010"/>
        <!-- sitting figures -->
        <circle cx="200" cy="148" r="10" fill="#2A1A10"/><rect x="192" y="158" width="16" height="22" rx="2" fill="#2A1A10"/>
        <circle cx="430" cy="148" r="10" fill="#2A1A10"/><rect x="422" y="158" width="16" height="22" rx="2" fill="#2A1A10"/>
        <!-- warm light from inside -->
        <rect x="130" y="90" width="80" height="50" rx="2" fill="#FFD870" opacity="0.15"/>
        <text x="320" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#C8A050" opacity="0.6" letter-spacing="2">WARUNG KOPI PAK DARMO</text>
      </svg>`,
      // Ch 4 — surat tersembunyi / kamar kos
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <rect width="640" height="220" fill="#120C08"/>
        <!-- desk with lamp -->
        <rect x="150" y="140" width="340" height="12" rx="2" fill="#2A1A10"/><rect x="160" y="152" width="12" height="50" fill="#2A1A10"/><rect x="468" y="152" width="12" height="50" fill="#2A1A10"/>
        <!-- lamp -->
        <line x1="280" y1="60" x2="280" y2="140" stroke="#3A2A18" stroke-width="3"/><polygon points="240,60 320,60 310,85 250,85" fill="#C8A050" opacity="0.85"/>
        <!-- warm glow from lamp -->
        <ellipse cx="280" cy="140" rx="80" ry="30" fill="#F0A500" opacity="0.12"/>
        <!-- letter on desk -->
        <rect x="290" y="118" width="80" height="55" rx="2" fill="#FFF8E8" opacity="0.9" transform="rotate(-5,330,145)"/>
        <line x1="300" y1="130" x2="360" y2="128" stroke="#C8A050" stroke-width="1" opacity="0.5" transform="rotate(-5,330,145)"/>
        <line x1="300" y1="140" x2="360" y2="138" stroke="#C8A050" stroke-width="1" opacity="0.4" transform="rotate(-5,330,145)"/>
        <line x1="300" y1="150" x2="345" y2="148" stroke="#C8A050" stroke-width="1" opacity="0.3" transform="rotate(-5,330,145)"/>
        <!-- old shoe box suggestion -->
        <rect x="380" y="130" width="60" height="30" rx="3" fill="#3A2010" stroke="#5A3A20" stroke-width="1"/>
        <!-- stacked books -->
        <rect x="175" y="105" width="50" height="8" rx="1" fill="#1A3050"/><rect x="178" y="97" width="44" height="8" rx="1" fill="#302050"/><rect x="175" y="89" width="50" height="8" rx="1" fill="#1A3030"/>
        <!-- window at night -->
        <rect x="440" y="60" width="80" height="70" rx="3" fill="#060E1A"/><rect x="440" y="60" width="80" height="70" rx="3" fill="none" stroke="#3A2A18" stroke-width="2"/>
        <circle cx="470" cy="90" r="3" fill="#FFD870" opacity="0.5"/><circle cx="490" cy="75" r="2" fill="white" opacity="0.4"/>
        <text x="320" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#C8A050" opacity="0.5" letter-spacing="2">KAMAR NO. 4 — SURAT TANPA ALAMAT</text>
      </svg>`,
      // Ch 5 — lowongan kerja / tiang listrik
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0A1828"/><stop offset="100%" stop-color="#1A3040"/></linearGradient></defs>
        <rect width="640" height="220" fill="url(#skyg)"/>
        <!-- street -->
        <rect x="0" y="170" width="640" height="50" fill="#0D1820"/>
        <line x1="320" y1="170" x2="320" y2="220" stroke="#1A3040" stroke-width="20" opacity="0.3"/>
        <!-- electricity pole -->
        <rect x="315" y="10" width="10" height="165" fill="#2A3A4A"/>
        <line x1="250" y1="55" x2="390" y2="55" stroke="#2A3A4A" stroke-width="6"/><line x1="265" y1="40" x2="265" y2="65" stroke="#2A3A4A" stroke-width="3"/><line x1="375" y1="40" x2="375" y2="65" stroke="#2A3A4A" stroke-width="3"/>
        <!-- wires -->
        <path d="M265 57 Q320 65 375 57" fill="none" stroke="#1E2E3E" stroke-width="1.5"/>
        <path d="M265 62 Q320 70 375 62" fill="none" stroke="#1E2E3E" stroke-width="1"/>
        <!-- notice paper on pole -->
        <rect x="298" y="95" width="44" height="56" rx="2" fill="#FFF8E8" opacity="0.92" transform="rotate(2,320,123)"/>
        <line x1="305" y1="106" x2="335" y2="105" stroke="#8A7A60" stroke-width="1.5" transform="rotate(2,320,123)"/>
        <line x1="305" y1="116" x2="338" y2="115" stroke="#8A7A60" stroke-width="1" transform="rotate(2,320,123)"/>
        <line x1="305" y1="124" x2="332" y2="123" stroke="#8A7A60" stroke-width="1" transform="rotate(2,320,123)"/>
        <line x1="305" y1="132" x2="336" y2="131" stroke="#8A7A60" stroke-width="1" transform="rotate(2,320,123)"/>
        <rect x="299" y="95" width="4" height="4" fill="#C8A050" rx="1" transform="rotate(2,320,123)"/>
        <!-- walking figure far -->
        <circle cx="180" cy="163" r="7" fill="#2A3A4A"/><rect x="174" y="170" width="12" height="18" rx="2" fill="#2A3A4A"/>
        <!-- distant buildings -->
        <rect x="0" y="100" width="50" height="70" fill="#0A1828"/><rect x="55" y="120" width="40" height="50" fill="#0A1828"/><rect x="540" y="110" width="55" height="60" fill="#0A1828"/><rect x="600" y="125" width="40" height="45" fill="#0A1828"/>
        <!-- street lamp -->
        <line x1="500" y1="100" x2="500" y2="170" stroke="#2A3A4A" stroke-width="3"/><path d="M500 100 Q520 100 525 115" fill="none" stroke="#2A3A4A" stroke-width="3"/>
        <circle cx="527" cy="116" r="5" fill="#FFD870" opacity="0.9"/>
        <ellipse cx="527" cy="130" rx="15" ry="8" fill="#FFD870" opacity="0.1"/>
        <text x="320" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#6A9AAA" opacity="0.6" letter-spacing="2">TIANG LISTRIK DEPAN WARUNG</text>
      </svg>`,
      // Ch 6 — penerbitan / sukses
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <defs><radialGradient id="sunr" cx="50%" cy="30%" r="50%"><stop offset="0%" stop-color="#F0A500" stop-opacity="0.3"/><stop offset="100%" stop-color="#060E1A" stop-opacity="0"/></radialGradient></defs>
        <rect width="640" height="220" fill="#06101F"/>
        <rect width="640" height="220" fill="url(#sunr)"/>
        <!-- bookshelf -->
        <rect x="80" y="70" width="480" height="12" rx="2" fill="#3A2A18"/><rect x="80" y="140" width="480" height="12" rx="2" fill="#3A2A18"/>
        <rect x="80" y="68" width="8" height="90" fill="#3A2A18"/><rect x="552" y="68" width="8" height="90" fill="#3A2A18"/>
        <!-- books on shelf -->
        <rect x="98" y="82" width="18" height="58" rx="1" fill="#1E4A6A"/><rect x="120" y="82" width="14" height="58" rx="1" fill="#6A1E2A"/><rect x="138" y="82" width="20" height="58" rx="1" fill="#1E5A3A"/><rect x="162" y="82" width="16" height="58" rx="1" fill="#4A3A1A"/><rect x="182" y="82" width="18" height="58" rx="1" fill="#3A1E5A"/><rect x="204" y="82" width="14" height="58" rx="1" fill="#1A4A2A"/><rect x="222" y="82" width="20" height="58" rx="1" fill="#5A3A1A"/><rect x="246" y="82" width="16" height="58" rx="1" fill="#1A2A5A"/>
        <!-- featured book with glow — blue cover -->
        <rect x="280" y="75" width="30" height="65" rx="2" fill="#06101F" stroke="#F0A500" stroke-width="1.5"/>
        <rect x="283" y="78" width="24" height="30" rx="1" fill="#0A1828"/>
        <line x1="280" y1="118" x2="310" y2="118" stroke="#F0A500" stroke-width="0.5"/>
        <text x="295" y="132" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="#FFF3C4">Lentera</text>
        <text x="295" y="140" text-anchor="middle" font-family="Georgia,serif" font-size="5" fill="#F0A500">Wilbert</text>
        <ellipse cx="295" cy="140" rx="25" ry="10" fill="#F0A500" opacity="0.1"/>
        <!-- more books -->
        <rect x="316" y="82" width="18" height="58" rx="1" fill="#3A5A1A"/><rect x="338" y="82" width="14" height="58" rx="1" fill="#2A1A5A"/><rect x="356" y="82" width="20" height="58" rx="1" fill="#5A2A1A"/><rect x="380" y="82" width="16" height="58" rx="1" fill="#1A5A4A"/><rect x="400" y="82" width="18" height="58" rx="1" fill="#4A1A1A"/><rect x="422" y="82" width="14" height="58" rx="1" fill="#1A3A5A"/><rect x="440" y="82" width="20" height="58" rx="1" fill="#3A4A1A"/><rect x="464" y="82" width="16" height="58" rx="1" fill="#5A3A2A"/><rect x="484" y="82" width="18" height="58" rx="1" fill="#2A5A3A"/><rect x="506" y="82" width="16" height="58" rx="1" fill="#4A2A3A"/><rect x="526" y="82" width="18" height="58" rx="1" fill="#1A4A5A"/>
        <!-- rain drops / confetti suggestion -->
        <circle cx="150" cy="170" r="3" fill="#F0A500" opacity="0.5"/><circle cx="250" cy="185" r="2" fill="#F0A500" opacity="0.4"/><circle cx="390" cy="175" r="3" fill="#F0A500" opacity="0.6"/><circle cx="490" cy="182" r="2" fill="#F0A500" opacity="0.3"/>
        <text x="320" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#F0A500" opacity="0.6" letter-spacing="2">AKSARA SELA — MUSIM HUJAN</text>
      </svg>`
    ],
    // Garis Waktu Peradaban — historical / abstract
    garis: [
      `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
        <rect width="640" height="220" fill="#1A0A2E"/>
        <!-- timeline line -->
        <line x1="60" y1="110" x2="580" y2="110" stroke="#9A6AC0" stroke-width="2"/>
        <!-- nodes on timeline -->
        <circle cx="100" cy="110" r="8" fill="#9A6AC0" opacity="0.9"/><circle cx="200" cy="110" r="7" fill="#7A4AB0"/><circle cx="300" cy="110" r="10" fill="#BA8AD0" opacity="0.9"/><circle cx="400" cy="110" r="8" fill="#8A5AB0"/><circle cx="500" cy="110" r="7" fill="#AA7AC0"/><circle cx="560" cy="110" r="6" fill="#6A3A90"/>
        <!-- labels above/below -->
        <text x="100" y="95" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#C0A0E0">Mesopotamia</text>
        <text x="200" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#C0A0E0" dy="10">Mesir</text>
        <text x="300" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#C0A0E0">Yunani</text>
        <text x="400" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#C0A0E0" dy="10">Roma</text>
        <text x="500" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#C0A0E0">Renaissance</text>
        <text x="560" y="130" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#C0A0E0" dy="10">Modern</text>
        <!-- connecting arcs -->
        <path d="M100 102 Q150 60 200 102" fill="none" stroke="#7A5AA0" stroke-width="1" opacity="0.6"/>
        <path d="M200 118 Q250 160 300 118" fill="none" stroke="#7A5AA0" stroke-width="1" opacity="0.4"/>
        <path d="M300 100 Q350 55 400 100" fill="none" stroke="#8A6AB0" stroke-width="1.2" opacity="0.7"/>
        <!-- stardust -->
        <circle cx="150" cy="60" r="1.5" fill="white" opacity="0.4"/><circle cx="350" cy="45" r="1" fill="white" opacity="0.5"/><circle cx="450" cy="65" r="1.5" fill="white" opacity="0.3"/>
        <text x="320" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#9A6AC0" opacity="0.6" letter-spacing="2">GARIS WAKTU PERADABAN</text>
      </svg>`
    ]
  };

  // Generic illustrations by genre/theme
  const genericByIndex = [
    // index 0 — opening scene: open book
    `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
      <defs><radialGradient id="bg0" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#1A2030" stop-opacity="1"/><stop offset="100%" stop-color="#080E18" stop-opacity="1"/></radialGradient></defs>
      <rect width="640" height="220" fill="url(#bg0)"/>
      <!-- open book -->
      <path d="M180 60 L320 45 L460 60 L460 175 L320 165 L180 175 Z" fill="#1E2A3A" stroke="#3A5A7A" stroke-width="1"/>
      <line x1="320" y1="45" x2="320" y2="165" stroke="#4A7A9A" stroke-width="2"/>
      <!-- text lines left page -->
      <line x1="200" y1="85" x2="308" y2="82" stroke="#4A7A9A" stroke-width="1.2" opacity="0.7"/>
      <line x1="200" y1="98" x2="308" y2="95" stroke="#4A7A9A" stroke-width="1" opacity="0.5"/>
      <line x1="200" y1="111" x2="308" y2="108" stroke="#4A7A9A" stroke-width="1" opacity="0.4"/>
      <line x1="200" y1="124" x2="308" y2="121" stroke="#4A7A9A" stroke-width="1" opacity="0.5"/>
      <line x1="200" y1="137" x2="280" y2="134" stroke="#4A7A9A" stroke-width="1" opacity="0.3"/>
      <!-- text lines right page -->
      <line x1="332" y1="82" x2="440" y2="85" stroke="#4A7A9A" stroke-width="1.2" opacity="0.7"/>
      <line x1="332" y1="95" x2="440" y2="98" stroke="#4A7A9A" stroke-width="1" opacity="0.5"/>
      <line x1="332" y1="108" x2="440" y2="111" stroke="#4A7A9A" stroke-width="1" opacity="0.4"/>
      <line x1="332" y1="121" x2="440" y2="124" stroke="#4A7A9A" stroke-width="1" opacity="0.5"/>
      <line x1="332" y1="134" x2="410" y2="137" stroke="#4A7A9A" stroke-width="1" opacity="0.3"/>
      <!-- soft glow -->
      <ellipse cx="320" cy="110" rx="160" ry="70" fill="#4A8ABA" opacity="0.06"/>
      <text x="320" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#4A7A9A" opacity="0.5" letter-spacing="3">✦ MULAI MEMBACA ✦</text>
    </svg>`,
    // index 1 — middle chapter: journey / path
    `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
      <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0A1828"/><stop offset="100%" stop-color="#1A3040"/></linearGradient></defs>
      <rect width="640" height="220" fill="url(#sky1)"/>
      <!-- horizon -->
      <ellipse cx="320" cy="155" rx="300" ry="40" fill="#122030" opacity="0.8"/>
      <!-- path perspective -->
      <path d="M300 220 L280 155 L360 155 L340 220 Z" fill="#1A3040"/>
      <line x1="295" y1="220" x2="285" y2="155" stroke="#3A6080" stroke-width="1" opacity="0.5"/>
      <line x1="345" y1="220" x2="355" y2="155" stroke="#3A6080" stroke-width="1" opacity="0.5"/>
      <!-- stars -->
      <circle cx="100" cy="40" r="1.5" fill="white" opacity="0.7"/><circle cx="200" cy="25" r="1" fill="white" opacity="0.6"/><circle cx="400" cy="35" r="1.5" fill="white" opacity="0.8"/><circle cx="520" cy="20" r="1" fill="white" opacity="0.5"/><circle cx="550" cy="50" r="1.2" fill="white" opacity="0.6"/><circle cx="150" cy="60" r="1" fill="white" opacity="0.4"/><circle cx="450" cy="55" r="1" fill="white" opacity="0.5"/>
      <!-- moon -->
      <circle cx="500" cy="55" r="22" fill="#E8D890" opacity="0.15"/><circle cx="505" cy="50" r="18" fill="#0A1828"/>
      <!-- silhouette figure walking -->
      <circle cx="310" cy="148" r="7" fill="#0A1828"/><rect x="304" y="155" width="12" height="18" rx="2" fill="#0A1828"/>
      <line x1="304" y1="165" x2="298" y2="175" stroke="#0A1828" stroke-width="2"/><line x1="316" y1="165" x2="320" y2="175" stroke="#0A1828" stroke-width="2"/>
      <text x="320" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#4A8AAA" opacity="0.5" letter-spacing="3">✦ PERJALANAN ✦</text>
    </svg>`,
    // index 2 — mid: contemplation / interior
    `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
      <rect width="640" height="220" fill="#0E1410"/>
      <!-- window frame -->
      <rect x="230" y="30" width="180" height="150" rx="4" fill="#050E08"/>
      <rect x="230" y="30" width="180" height="150" rx="4" fill="none" stroke="#2A4020" stroke-width="3"/>
      <line x1="320" y1="30" x2="320" y2="180" stroke="#2A4020" stroke-width="2"/>
      <line x1="230" y1="105" x2="410" y2="105" stroke="#2A4020" stroke-width="2"/>
      <!-- night sky through window -->
      <rect x="233" y="33" width="84" height="70" rx="2" fill="#060E1A"/><rect x="321" y="33" width="86" height="70" rx="2" fill="#060E1A"/>
      <rect x="233" y="108" width="84" height="69" rx="2" fill="#060E1A"/><rect x="321" y="108" width="86" height="69" rx="2" fill="#060E1A"/>
      <!-- stars in window -->
      <circle cx="265" cy="55" r="1" fill="white" opacity="0.7"/><circle cx="285" cy="45" r="1.5" fill="white" opacity="0.6"/><circle cx="355" cy="60" r="1" fill="white" opacity="0.8"/><circle cx="375" cy="42" r="1" fill="white" opacity="0.5"/><circle cx="250" cy="70" r="1" fill="white" opacity="0.4"/>
      <!-- moon in window -->
      <circle cx="370" cy="130" r="14" fill="#E8D890" opacity="0.3"/>
      <!-- rain on window -->
      <line x1="260" y1="115" x2="255" y2="135" stroke="#3A5A7A" stroke-width="1" opacity="0.4"/><line x1="280" y1="120" x2="275" y2="140" stroke="#3A5A7A" stroke-width="1" opacity="0.3"/><line x1="340" y1="118" x2="335" y2="138" stroke="#3A5A7A" stroke-width="1" opacity="0.4"/><line x1="360" y1="115" x2="355" y2="135" stroke="#3A5A7A" stroke-width="1" opacity="0.3"/>
      <!-- curtain -->
      <path d="M230 30 Q215 105 230 180" fill="#1A3020" opacity="0.6"/><path d="M410 30 Q425 105 410 180" fill="#1A3020" opacity="0.6"/>
      <!-- reading figure silhouette -->
      <circle cx="140" cy="138" r="12" fill="#1A2818"/><rect x="128" y="150" width="24" height="30" rx="3" fill="#1A2818"/>
      <rect x="100" y="155" width="35" height="5" rx="2" fill="#243A22" transform="rotate(-10,118,157)"/>
      <text x="320" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#4A7A50" opacity="0.5" letter-spacing="3">✦ RENUNGAN ✦</text>
    </svg>`,
    // index 3 — penultimate: discovery / revelation
    `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
      <defs><radialGradient id="glow3" cx="50%" cy="50%" r="45%"><stop offset="0%" stop-color="#FFD740" stop-opacity="0.3"/><stop offset="100%" stop-color="#1A1200" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="220" fill="#1A1200"/>
      <rect width="640" height="220" fill="url(#glow3)"/>
      <!-- sun rays -->
      <line x1="320" y1="110" x2="320" y2="30" stroke="#FFD740" stroke-width="1.5" opacity="0.5"/>
      <line x1="320" y1="110" x2="395" y2="40" stroke="#FFD740" stroke-width="1" opacity="0.4"/>
      <line x1="320" y1="110" x2="430" y2="80" stroke="#FFD740" stroke-width="1" opacity="0.35"/>
      <line x1="320" y1="110" x2="245" y2="40" stroke="#FFD740" stroke-width="1" opacity="0.4"/>
      <line x1="320" y1="110" x2="210" y2="80" stroke="#FFD740" stroke-width="1" opacity="0.35"/>
      <line x1="320" y1="110" x2="440" y2="110" stroke="#FFD740" stroke-width="1" opacity="0.3"/>
      <line x1="320" y1="110" x2="200" y2="110" stroke="#FFD740" stroke-width="1" opacity="0.3"/>
      <!-- sun circles -->
      <circle cx="320" cy="110" r="35" fill="#FFD740" opacity="0.15"/><circle cx="320" cy="110" r="22" fill="#FFD740" opacity="0.2"/><circle cx="320" cy="110" r="12" fill="#FFC000"/>
      <!-- horizon landscape -->
      <path d="M0 180 Q100 150 200 165 Q300 180 400 160 Q500 145 640 170 L640 220 L0 220 Z" fill="#120E00"/>
      <text x="320" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#FFD740" opacity="0.5" letter-spacing="3">✦ PENCERAHAN ✦</text>
    </svg>`,
    // index 4+ — epilogue / end
    `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;border-radius:12px;display:block;">
      <defs><radialGradient id="finish" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="#006B5F" stop-opacity="0.25"/><stop offset="100%" stop-color="#060E1A" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="220" fill="#060E1A"/>
      <rect width="640" height="220" fill="url(#finish)"/>
      <!-- closed book -->
      <rect x="255" y="55" width="130" height="120" rx="5" fill="#0A3028" stroke="#006B5F" stroke-width="1.5"/>
      <rect x="255" y="55" width="18" height="120" rx="3" fill="#07201A"/>
      <line x1="273" y1="55" x2="273" y2="175" stroke="#006B5F" stroke-width="0.5"/>
      <line x1="255" y1="85" x2="385" y2="85" stroke="#006B5F" stroke-width="0.5" opacity="0.4"/>
      <text x="330" y="122" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#95F0DF" opacity="0.7">TAMAT</text>
      <text x="330" y="135" text-anchor="middle" font-family="Georgia,serif" font-size="7" fill="#006B5F">Wilbert</text>
      <!-- stars -->
      <circle cx="100" cy="40" r="1.5" fill="white" opacity="0.6"/><circle cx="180" cy="25" r="1" fill="white" opacity="0.5"/><circle cx="450" cy="35" r="1.5" fill="white" opacity="0.7"/><circle cx="540" cy="20" r="1" fill="white" opacity="0.5"/><circle cx="580" cy="50" r="1.2" fill="white" opacity="0.6"/>
      <!-- sparkles -->
      <text x="220" y="95" font-family="serif" font-size="14" fill="#95F0DF" opacity="0.4">✦</text><text x="410" y="80" font-family="serif" font-size="10" fill="#95F0DF" opacity="0.3">✦</text><text x="160" y="140" font-family="serif" font-size="8" fill="#95F0DF" opacity="0.3">✦</text><text x="460" y="150" font-family="serif" font-size="12" fill="#95F0DF" opacity="0.4">✦</text>
      <text x="320" y="210" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#006B5F" opacity="0.7" letter-spacing="3">✦ SELESAI MEMBACA ✦</text>
    </svg>`
  ];

  // Return book-specific if available
  if (illus[bookId] && illus[bookId][chapterIndex] !== undefined) {
    return illus[bookId][chapterIndex];
  }
  // Fallback: pick generic by chapter position
  const idx = Math.min(chapterIndex, genericByIndex.length - 1);
  return genericByIndex[idx];
}

function renderReaderChapter() {
  if (!readerCurrentBook) return;
  const ch = readerCurrentBook.chapters[readerCurrentChapter];
  const total = readerCurrentBook.chapters.length;
  const content = document.getElementById('reader-content');
  const bookId = Object.keys(bookContent).find(k => bookContent[k] === readerCurrentBook) || '';
  const illustration = getBookIllustration(bookId, readerCurrentChapter, ch.subtitle);
  content.innerHTML = `
    <div class="reader-turn" style="max-width:680px; margin:0 auto;">
      <div style="margin-bottom:40px; padding-bottom:32px; border-bottom:1px solid #E6E6E6;">
        <p style="font-family:'Poppins',sans-serif; font-size:11px; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:#EB6F2D; margin-bottom:8px;">${ch.title}</p>
        <h2 style="font-family:'Newsreader',serif; font-size:2em; font-weight:700; color:#353232; line-height:1.2;">${ch.subtitle}</h2>
      </div>
      <div style="margin-bottom:36px; border-radius:16px; overflow:hidden; border:1px solid #E6E6E6;">${illustration}</div>
      <div style="font-size:${readerFontSize}px; color:#353232;">${ch.content}</div>
    </div>
  `;
  content.scrollTop = 0;
  // Update progress
  const progress = ((readerCurrentChapter + 1) / total) * 100;
  document.getElementById('reader-progress').style.width = progress + '%';
  document.getElementById('reader-page-info').textContent = `${readerCurrentChapter + 1} / ${total} bab`;
  document.getElementById('reader-chapter-title').textContent = ch.subtitle;
  document.getElementById('reader-chapter-sub').textContent = `${ch.title} • ${readerCurrentBook.title}`;
  // Simpan progres membaca ke currentUser dan localStorage
  if (currentUser) {
    currentUser.riwayat = currentUser.riwayat || [];
    const bookId = Object.keys(bookContent).find(k => bookContent[k] === readerCurrentBook) || currentBookId;
    const entry = currentUser.riwayat.find(r => r.bookId === bookId);
    const isFinished = readerCurrentChapter === total - 1;
    if (entry) {
      entry.progres = Math.round(progress);
      entry.chapter = readerCurrentChapter;
      if (isFinished) { entry.status = 'selesai'; entry.chapter = 0; }
    }
    saveCurrentUser();
  }
  // Update nav buttons
  document.getElementById('reader-prev-btn').style.opacity = readerCurrentChapter === 0 ? '0.3' : '1';
  document.getElementById('reader-prev-btn').disabled = readerCurrentChapter === 0;
  const isLastChapter = readerCurrentChapter === total - 1;
  const nextBtn = document.getElementById('reader-next-btn');
  const finishBtn = document.getElementById('reader-finish-btn');
  if (isLastChapter) {
    nextBtn.style.display = 'none';
    finishBtn.style.display = 'flex';
  } else {
    nextBtn.style.display = 'flex';
    nextBtn.style.opacity = '1';
    nextBtn.disabled = false;
    finishBtn.style.display = 'none';
  }
  // Refresh chapter buttons
  document.querySelectorAll('[id^="reader-ch-btn-"]').forEach((btn, i) => {
    btn.style.background = i === readerCurrentChapter ? '#353232' : 'transparent';
    btn.style.color = i === readerCurrentChapter ? 'white' : '#797979';
  });
}

function goToReaderChapter(idx) {
  readerCurrentChapter = idx;
  renderReaderChapter();
}

// ===== READER: KELUAR & SELESAI =====
function readerTryClose() {
  if (!readerCurrentBook) { closeModal('reader-modal'); return; }
  const total = readerCurrentBook.chapters.length;
  const isFinished = readerCurrentChapter === total - 1;
  if (isFinished) {
    // Bab terakhir: langsung tutup saja
    closeModal('reader-modal');
  } else {
    // Belum selesai: tampilkan popup konfirmasi
    const popup = document.getElementById('reader-exit-popup');
    popup.style.display = 'flex';
  }
}

function readerExitConfirm() {
  document.getElementById('reader-exit-popup').style.display = 'none';
  closeModal('reader-modal');
}

function readerExitCancel() {
  document.getElementById('reader-exit-popup').style.display = 'none';
}

function readerSelesai() {
  if (!readerCurrentBook || !currentUser) return;
  const bookId = Object.keys(bookContent).find(k => bookContent[k] === readerCurrentBook) || currentBookId;
  const book = books.find(b => b.id === bookId);
  // Tandai selesai
  const entry = (currentUser.riwayat || []).find(r => r.bookId === bookId);
  if (entry) { entry.status = 'selesai'; entry.progres = 100; entry.chapter = 0; }
  currentUser.aktivitas = currentUser.aktivitas || [];
  currentUser.aktivitas.unshift({
    tipe: 'selesai',
    judul: 'Buku Selesai Dibaca',
    deskripsi: `Anda telah menyelesaikan "${book ? book.title : ''}"`,
    waktu: 'BARU SAJA'
  });
  saveCurrentUser();
  // Tampilkan popup selamat
  document.getElementById('reader-done-text').textContent =
    `Anda telah menyelesaikan "${book ? book.title : 'buku ini'}". Hebat!`;
  const popup = document.getElementById('reader-done-popup');
  popup.style.display = 'flex';
}

function readerDoneClose() {
  document.getElementById('reader-done-popup').style.display = 'none';
  closeModal('reader-modal');
  goTo('dashboard');
}

function readerDoneStay() {
  document.getElementById('reader-done-popup').style.display = 'none';
  closeModal('reader-modal');
}

function readerNext() {
  if (!readerCurrentBook) return;
  if (readerCurrentChapter < readerCurrentBook.chapters.length - 1) {
    readerCurrentChapter++;
    renderReaderChapter();
  }
}

function readerPrev() {
  if (readerCurrentChapter > 0) {
    readerCurrentChapter--;
    renderReaderChapter();
  }
}

function changeFont(delta) {
  readerFontSize = Math.max(14, Math.min(26, readerFontSize + delta));
  const ch = readerCurrentBook?.chapters[readerCurrentChapter];
  if (ch) {
    const contentDiv = document.querySelector('#reader-content > div > div:last-child');
    if (contentDiv) contentDiv.style.fontSize = readerFontSize + 'px';
  }
}

// ===== INIT =====
function initApp() {
  filteredBooks = [...books];
  renderBooks(filteredBooks);
  updateNavbar();
  updateBottomNav('beranda');
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

(function(){
var C={"lentera":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%2306101F%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g1%22%20cx%3D%2250%25%22%20cy%3D%2240%25%22%20r%3D%2240%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FFF3C4%22%20stop-opacity%3D%220.9%22%2F%3E%3Cstop%20offset%3D%2240%25%22%20stop-color%3D%22%23F0A500%22%20stop-opacity%3D%220.4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2306101F%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22url%28%23g1%29%22%2F%3E%3Ccircle%20cx%3D%2240%22%20cy%3D%2255%22%20r%3D%221.5%22%20fill%3D%22white%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%2285%22%20cy%3D%2228%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22195%22%20cy%3D%2248%22%20r%3D%222%22%20fill%3D%22white%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%2275%22%20r%3D%221.5%22%20fill%3D%22white%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22118%22%20cy%3D%2218%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%22248%22%20cy%3D%22125%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%2228%22%20cy%3D%22118%22%20r%3D%221.5%22%20fill%3D%22white%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22168%22%20cy%3D%2238%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22285%22%20cy%3D%2255%22%20r%3D%221%22%20fill%3D%22white%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2293%22%20x2%3D%22150%22%20y2%3D%22141%22%20stroke%3D%22%23CCBBAA%22%20stroke-width%3D%221.5%22%2F%3E%3Crect%20x%3D%22135%22%20y%3D%22141%22%20width%3D%2230%22%20height%3D%2238%22%20rx%3D%223%22%20fill%3D%22%23D4A020%22%20stroke%3D%22%23CCBBAA%22%20stroke-width%3D%221%22%2F%3E%3Crect%20x%3D%22137%22%20y%3D%22144%22%20width%3D%2226%22%20height%3D%2229%22%20rx%3D%222%22%20fill%3D%22%23FFF3C4%22%20opacity%3D%220.75%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22153%22%20r%3D%2210%22%20fill%3D%22%23F0A500%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%22179%22%20width%3D%2220%22%20height%3D%228%22%20rx%3D%223%22%20fill%3D%22%23B8881A%22%2F%3E%3Cellipse%20cx%3D%2282%22%20cy%3D%22318%22%20rx%3D%2242%22%20ry%3D%2220%22%20fill%3D%22%230A1820%22%20opacity%3D%220.7%22%2F%3E%3Cellipse%20cx%3D%22212%22%20cy%3D%22338%22%20rx%3D%2258%22%20ry%3D%2224%22%20fill%3D%22%230A1820%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23060E1A%22%2F%3E%3Cline%20x1%3D%2228%22%20y1%3D%22306%22%20x2%3D%22272%22%20y2%3D%22306%22%20stroke%3D%22%234A3A18%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22338%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFF3C4%22%3ELentera%20di%20Ujung%20Malam%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23F0A500%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%236A5820%22%20font-style%3D%22italic%22%3Efiksi%20-%20sastra%3C%2Ftext%3E%3C%2Fsvg%3E","garis":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A0A2E%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%2275%22%20x2%3D%22300%22%20y2%3D%2275%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22135%22%20x2%3D%22300%22%20y2%3D%22135%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22195%22%20x2%3D%22300%22%20y2%3D%22195%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22255%22%20x2%3D%22300%22%20y2%3D%22255%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%2275%22%20r%3D%229%22%20fill%3D%22%239A6AC0%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%22145%22%20cy%3D%22135%22%20r%3D%227%22%20fill%3D%22%237A4AB0%22%20opacity%3D%220.75%22%2F%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%2275%22%20r%3D%2211%22%20fill%3D%22%23BA8AD0%22%20opacity%3D%220.65%22%2F%3E%3Ccircle%20cx%3D%2295%22%20cy%3D%22195%22%20r%3D%228%22%20fill%3D%22%238A5AB0%22%20opacity%3D%220.85%22%2F%3E%3Ccircle%20cx%3D%22205%22%20cy%3D%22195%22%20r%3D%2210%22%20fill%3D%22%23AA7AC0%22%20opacity%3D%220.75%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%22255%22%20r%3D%226%22%20fill%3D%22%236A3A90%22%20opacity%3D%220.65%22%2F%3E%3Ccircle%20cx%3D%22255%22%20cy%3D%22255%22%20r%3D%229%22%20fill%3D%22%239A6AC0%22%20opacity%3D%220.8%22%2F%3E%3Cline%20x1%3D%2255%22%20y1%3D%2275%22%20x2%3D%22145%22%20y2%3D%22135%22%20stroke%3D%22%237A5AA0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22145%22%20y1%3D%22135%22%20x2%3D%2295%22%20y2%3D%22195%22%20stroke%3D%22%237A5AA0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%2295%22%20y1%3D%22195%22%20x2%3D%22205%22%20y2%3D%22195%22%20stroke%3D%22%239A6AC0%22%20stroke-width%3D%221.5%22%2F%3E%3Cline%20x1%3D%22205%22%20y1%3D%22195%22%20x2%3D%22255%22%20y2%3D%22255%22%20stroke%3D%22%237A5AA0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22225%22%20y1%3D%2275%22%20x2%3D%22205%22%20y2%3D%22195%22%20stroke%3D%22%236A4A90%22%20stroke-width%3D%220.9%22%20stroke-dasharray%3D%224%2C3%22%2F%3E%3Cline%20x1%3D%22145%22%20y1%3D%22135%22%20x2%3D%22225%22%20y2%3D%2275%22%20stroke%3D%22%235A3A80%22%20stroke-width%3D%220.7%22%20stroke-dasharray%3D%223%2C4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230E0618%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%235A3A7A%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22336%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2214%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0A0E0%22%3EGaris%20Waktu%20Peradaban%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%237A5AA0%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22380%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%234A2A60%22%20font-style%3D%22italic%22%3Esejarah%20peradaban%3C%2Ftext%3E%3C%2Fsvg%3E","tenang":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23E8F4F0%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22300%22%20height%3D%22205%22%20fill%3D%22%23C5E8DE%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22212%22%20rx%3D%22145%22%20ry%3D%2258%22%20fill%3D%22%23A8D8CB%22%20opacity%3D%220.5%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22206%22%20rx%3D%22115%22%20ry%3D%2240%22%20fill%3D%22%237EC8B5%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22204%22%20x2%3D%22300%22%20y2%3D%22204%22%20stroke%3D%22%235BB5A0%22%20stroke-width%3D%221.5%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%220%22%20y1%3D%22216%22%20x2%3D%22300%22%20y2%3D%22216%22%20stroke%3D%22%235BB5A0%22%20stroke-width%3D%221%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%2272%22%20cy%3D%22128%22%20rx%3D%2220%22%20ry%3D%2258%22%20fill%3D%22%23B8DDCF%22%20opacity%3D%220.5%22%2F%3E%3Cellipse%20cx%3D%22228%22%20cy%3D%22148%22%20rx%3D%2216%22%20ry%3D%2248%22%20fill%3D%22%23B8DDCF%22%20opacity%3D%220.4%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22118%22%20r%3D%2240%22%20fill%3D%22white%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22118%22%20r%3D%2228%22%20fill%3D%22white%22%20opacity%3D%220.4%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22126%22%20text-anchor%3D%22middle%22%20font-family%3D%22serif%22%20font-size%3D%2224%22%20fill%3D%22%231D6B5A%22%3E%26%2324687%3B%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23F0FAF7%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%237EC8B5%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22335%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%230D4A3A%22%3EKetenangan%20di%20Era%20Bising%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22356%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%232D8A74%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22378%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%233A9A80%22%20font-style%3D%22italic%22%3Emindfulness%3C%2Ftext%3E%3C%2Fsvg%3E","logika":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A1A2E%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2232%22%20x2%3D%22150%22%20y2%3D%22272%22%20stroke%3D%22%234A4A8A%22%20stroke-width%3D%220.5%22%20stroke-dasharray%3D%224%2C4%22%2F%3E%3Cline%20x1%3D%2232%22%20y1%3D%22152%22%20x2%3D%22268%22%20y2%3D%22152%22%20stroke%3D%22%234A4A8A%22%20stroke-width%3D%220.5%22%20stroke-dasharray%3D%224%2C4%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2285%22%20fill%3D%22none%22%20stroke%3D%22%236060B0%22%20stroke-width%3D%221%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2258%22%20fill%3D%22none%22%20stroke%3D%22%235050A0%22%20stroke-width%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%2232%22%20fill%3D%22none%22%20stroke%3D%22%23404080%22%20stroke-width%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22152%22%20r%3D%229%22%20fill%3D%22%236060B0%22%2F%3E%3Cpath%20d%3D%22M150%2067%20L232%20207%20L68%20207%20Z%22%20fill%3D%22none%22%20stroke%3D%22%239090D0%22%20stroke-width%3D%221.3%22%2F%3E%3Cpath%20d%3D%22M150%20237%20L68%2097%20L232%2097%20Z%22%20fill%3D%22none%22%20stroke%3D%22%237070C0%22%20stroke-width%3D%220.8%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%2292%22%20text-anchor%3D%22middle%22%20font-family%3D%22monospace%22%20font-size%3D%2212%22%20fill%3D%22%239090D0%22%3E%26%238704%3Bx%20%26%238707%3By%3C%2Ftext%3E%3Ctext%20x%3D%22232%22%20y%3D%22162%22%20text-anchor%3D%22start%22%20font-family%3D%22monospace%22%20font-size%3D%2210%22%20fill%3D%22%237070B0%22%3E%26%23172%3BP%26%238594%3BQ%3C%2Ftext%3E%3Ctext%20x%3D%2245%22%20y%3D%22215%22%20text-anchor%3D%22start%22%20font-family%3D%22monospace%22%20font-size%3D%2210%22%20fill%3D%22%237070B0%22%3EP%26%238743%3BQ%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22254%22%20text-anchor%3D%22middle%22%20font-family%3D%22monospace%22%20font-size%3D%2218%22%20fill%3D%22%239090D0%22%3E%26%238734%3B%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%2312122A%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%235050A0%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22335%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2216%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0C0FF%22%3ELogika%20%26amp%3B%20Paradoks%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%237070B0%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22380%22%20text-anchor%3D%22middle%22%20font-family%3D%22monospace%22%20font-size%3D%229%22%20fill%3D%22%235050A0%22%3E%26%238756%3B%20%26%238757%3B%20%26%238853%3B%20%26%238855%3B%3C%2Ftext%3E%3C%2Fsvg%3E","bayang":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231C1410%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22148%22%20height%3D%22400%22%20fill%3D%22%23111010%22%2F%3E%3Cellipse%20cx%3D%22165%22%20cy%3D%22178%22%20rx%3D%2294%22%20ry%3D%22124%22%20fill%3D%22%232A1F15%22%20opacity%3D%220.7%22%2F%3E%3Cellipse%20cx%3D%22158%22%20cy%3D%22172%22%20rx%3D%2264%22%20ry%3D%2288%22%20fill%3D%22%233A2A1A%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%22105%22%20y%3D%2286%22%20width%3D%2266%22%20height%3D%228%22%20rx%3D%223%22%20fill%3D%22%231A1410%22%2F%3E%3Crect%20x%3D%22115%22%20y%3D%2288%22%20width%3D%2246%22%20height%3D%2290%22%20rx%3D%222%22%20fill%3D%22%231A1410%22%2F%3E%3Cellipse%20cx%3D%22138%22%20cy%3D%2297%22%20rx%3D%2221%22%20ry%3D%2225%22%20fill%3D%22%231A1410%22%2F%3E%3Cellipse%20cx%3D%22138%22%20cy%3D%2291%22%20rx%3D%2216%22%20ry%3D%2218%22%20fill%3D%22%23232018%22%2F%3E%3Cellipse%20cx%3D%22131%22%20cy%3D%2289%22%20rx%3D%225%22%20ry%3D%227%22%20fill%3D%22%234A3A2A%22%20opacity%3D%220.8%22%2F%3E%3Cellipse%20cx%3D%22145%22%20cy%3D%2289%22%20rx%3D%225%22%20ry%3D%227%22%20fill%3D%22%234A3A2A%22%20opacity%3D%220.8%22%2F%3E%3Cellipse%20cx%3D%22131%22%20cy%3D%2289%22%20rx%3D%222.5%22%20ry%3D%223.5%22%20fill%3D%22%231A1410%22%2F%3E%3Cellipse%20cx%3D%22145%22%20cy%3D%2289%22%20rx%3D%222.5%22%20ry%3D%223.5%22%20fill%3D%22%231A1410%22%2F%3E%3Cpath%20d%3D%22M42%20148%20Q78%20161%20102%20153%20Q124%20146%20134%20157%22%20fill%3D%22none%22%20stroke%3D%22%232A2018%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M42%20167%20Q78%20180%20102%20172%20Q124%20165%20134%20176%22%20fill%3D%22none%22%20stroke%3D%22%23241E14%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23100C08%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%236A4A28%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22337%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%23D4B896%22%3EBayang%20Terakhir%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238A6A50%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%235A3A20%22%20font-style%3D%22italic%22%3Ethriller%20psikologis%3C%2Ftext%3E%3C%2Fsvg%3E","arsitektur":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23EEF2F8%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%2245%22%20width%3D%22250%22%20height%3D%2226%22%20rx%3D%224%22%20fill%3D%22%23D0DBF0%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%2278%22%20width%3D%22190%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%23E0E8F5%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%22102%22%20width%3D%22220%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%23E0E8F5%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%22126%22%20width%3D%22160%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%23E0E8F5%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%22154%22%20width%3D%22210%22%20height%3D%2222%22%20rx%3D%223%22%20fill%3D%22%23C8D8F0%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%22182%22%20width%3D%2285%22%20height%3D%2215%22%20rx%3D%222%22%20fill%3D%22%23D8E5F5%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%22182%22%20width%3D%2285%22%20height%3D%2215%22%20rx%3D%222%22%20fill%3D%22%23D8E5F5%22%2F%3E%3Crect%20x%3D%2275%22%20y%3D%22204%22%20width%3D%2265%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23E5EEFA%22%2F%3E%3Crect%20x%3D%2275%22%20y%3D%22223%22%20width%3D%2265%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23E5EEFA%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%22204%22%20width%3D%2265%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23E5EEFA%22%2F%3E%3Cline%20x1%3D%22107%22%20y1%3D%22197%22%20x2%3D%22107%22%20y2%3D%22204%22%20stroke%3D%22%239AAED0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22200%22%20y1%3D%22197%22%20x2%3D%22200%22%20y2%3D%22204%22%20stroke%3D%22%239AAED0%22%20stroke-width%3D%221.2%22%2F%3E%3Cline%20x1%3D%22107%22%20y1%3D%22215%22%20x2%3D%22107%22%20y2%3D%22223%22%20stroke%3D%22%239AAED0%22%20stroke-width%3D%221.2%22%2F%3E%3Crect%20x%3D%2225%22%20y%3D%22248%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%233B5BA5%22%20opacity%3D%220.85%22%2F%3E%3Crect%20x%3D%2293%22%20y%3D%22248%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%234A7AC5%22%20opacity%3D%220.75%22%2F%3E%3Crect%20x%3D%22161%22%20y%3D%22248%22%20width%3D%2260%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%235A9AE5%22%20opacity%3D%220.65%22%2F%3E%3Crect%20x%3D%22229%22%20y%3D%22248%22%20width%3D%2246%22%20height%3D%2244%22%20rx%3D%224%22%20fill%3D%22%237ABAF5%22%20opacity%3D%220.55%22%2F%3E%3Ctext%20x%3D%2255%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3ENav%3C%2Ftext%3E%3Ctext%20x%3D%22123%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3EContent%3C%2Ftext%3E%3Ctext%20x%3D%22191%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3ESearch%3C%2Ftext%3E%3Ctext%20x%3D%22252%22%20y%3D%22275%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22white%22%3EMeta%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231E3A7A%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%233A5A9A%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22333%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0D0F0%22%3EArsitektur%20Informasi%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22352%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20fill%3D%22%23C0D0F0%22%3EDigital%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22374%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%237090C0%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","arsip":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%232C1E05%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22155%22%20rx%3D%22108%22%20ry%3D%22108%22%20fill%3D%22%235C3D0A%22%20opacity%3D%220.28%22%2F%3E%3Cpath%20d%3D%22M55%20116%20Q78%2072%20150%2065%20Q222%2072%20245%20116%20L245%20284%20Q202%20305%20150%20310%20Q98%20305%2055%20284%20Z%22%20fill%3D%22%238B6520%22%20opacity%3D%220.28%22%2F%3E%3Cpath%20d%3D%22M75%20126%20Q150%2090%20225%20126%20L225%20275%20Q150%20290%2075%20275%20Z%22%20fill%3D%22%23A07830%22%20opacity%3D%220.22%22%2F%3E%3Cpath%20d%3D%22M75%20198%20Q88%20191%20101%20198%20Q114%20205%20127%20198%20Q140%20191%20153%20198%20Q166%20205%20179%20198%20Q192%20191%20205%20198%20Q218%20205%20225%20198%22%20fill%3D%22none%22%20stroke%3D%22%23A07830%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M75%20218%20Q88%20211%20101%20218%20Q114%20225%20127%20218%20Q140%20211%20153%20218%20Q166%20225%20179%20218%20Q192%20211%20205%20218%20Q218%20225%20225%20218%22%20fill%3D%22none%22%20stroke%3D%22%23A07830%22%20stroke-width%3D%220.9%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M75%20238%20Q88%20231%20101%20238%20Q114%20245%20127%20238%20Q140%20231%20153%20238%20Q166%20245%20179%20238%20Q192%20231%20205%20238%20Q218%20245%20225%20238%22%20fill%3D%22none%22%20stroke%3D%22%23A07830%22%20stroke-width%3D%220.7%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%22250%22%20r%3D%225%22%20fill%3D%22%23C89840%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22255%22%20r%3D%226%22%20fill%3D%22%23C89840%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22225%22%20cy%3D%22250%22%20r%3D%225%22%20fill%3D%22%23C89840%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A0E00%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238B6520%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22337%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20font-weight%3D%22bold%22%20fill%3D%22%23C89840%22%3EArsip%20Nusantara%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238B6520%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%236A4810%22%20font-style%3D%22italic%22%3Esejarah%20%26amp%3B%20warisan%20budaya%3C%2Ftext%3E%3C%2Fsvg%3E","terang":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23FFFBF0%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2272%22%20fill%3D%22%23FFF5D0%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2250%22%20fill%3D%22%23FFE88A%22%20opacity%3D%220.7%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2232%22%20fill%3D%22%23FFD740%22%20opacity%3D%220.9%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22150%22%20r%3D%2216%22%20fill%3D%22%23FFC000%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%2252%22%20x2%3D%22150%22%20y2%3D%2270%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22150%22%20y1%3D%22230%22%20x2%3D%22150%22%20y2%3D%22248%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2252%22%20y1%3D%22150%22%20x2%3D%2270%22%20y2%3D%22150%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22230%22%20y1%3D%22150%22%20x2%3D%22248%22%20y2%3D%22150%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%2278%22%20x2%3D%2292%22%20y2%3D%2290%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22208%22%20y1%3D%22208%22%20x2%3D%22220%22%20y2%3D%22220%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%22220%22%20y1%3D%2278%22%20x2%3D%22208%22%20y2%3D%2290%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22220%22%20x2%3D%2292%22%20y2%3D%22208%22%20stroke%3D%22%23FFB000%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A1200%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%236A5010%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22337%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2220%22%20font-weight%3D%22bold%22%20fill%3D%22%23FFD740%22%3EMelihat%20Terang%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22360%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238A7030%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22382%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%235A4010%22%20font-style%3D%22italic%22%3Efilsafat%20%26amp%3B%20kebijaksanaan%3C%2Ftext%3E%3C%2Fsvg%3E","empat":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230D1520%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22222%22%20width%3D%22300%22%20height%3D%22178%22%20fill%3D%22%23080F18%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%22240%22%20width%3D%228%22%20height%3D%2260%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2234%22%20y%3D%22255%22%20width%3D%228%22%20height%3D%2245%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2252%22%20y%3D%22235%22%20width%3D%228%22%20height%3D%2265%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2270%22%20y%3D%22248%22%20width%3D%228%22%20height%3D%2252%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22230%22%20width%3D%228%22%20height%3D%2270%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22106%22%20y%3D%22260%22%20width%3D%228%22%20height%3D%2240%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22124%22%20y%3D%22242%22%20width%3D%228%22%20height%3D%2258%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22160%22%20y%3D%22245%22%20width%3D%228%22%20height%3D%2255%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22178%22%20y%3D%22235%22%20width%3D%228%22%20height%3D%2265%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22196%22%20y%3D%22252%22%20width%3D%228%22%20height%3D%2248%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22214%22%20y%3D%22238%22%20width%3D%228%22%20height%3D%2262%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22232%22%20y%3D%22248%22%20width%3D%228%22%20height%3D%2252%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22250%22%20y%3D%22260%22%20width%3D%228%22%20height%3D%2240%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22268%22%20y%3D%22244%22%20width%3D%228%22%20height%3D%2256%22%20fill%3D%22%231A2A3A%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22dw%22%20cx%3D%2250%25%22%20cy%3D%22100%25%22%20r%3D%2272%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FF6B20%22%20stop-opacity%3D%220.48%22%2F%3E%3Cstop%20offset%3D%2235%25%22%20stop-color%3D%22%23CC3A00%22%20stop-opacity%3D%220.18%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230D1520%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%22122%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22url%28%23dw%29%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22125%22%20text-anchor%3D%22middle%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%2256%22%20font-weight%3D%22bold%22%20fill%3D%22%23E8E0D0%22%20opacity%3D%220.92%22%3E04%3A59%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22152%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%229%22%20fill%3D%22%238090A0%22%20letter-spacing%3D%224%22%3Esebelum%20fajar%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23060C14%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%231E3050%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22340%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2222%22%20font-weight%3D%22bold%22%20fill%3D%22%23C8D8F0%22%3E04%3A59%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22365%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%234A6080%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22385%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%233A5070%22%20font-style%3D%22italic%22%3Efiksi%20-%20drama%3C%2Ftext%3E%3C%2Fsvg%3E","ruang":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A2830%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22150%22%20rx%3D%2280%22%20ry%3D%2280%22%20fill%3D%22%232A4050%22%20opacity%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22165%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2270%22%20fill%3D%22%235A8AAA%22%20opacity%3D%220.4%22%3E%26%238220%3B%26%238221%3B%3C%2Ftext%3E%3Cline%20x1%3D%2260%22%20y1%3D%22195%22%20x2%3D%22240%22%20y2%3D%22195%22%20stroke%3D%22%234A7A90%22%20stroke-width%3D%220.8%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2280%22%20y1%3D%22210%22%20x2%3D%22220%22%20y2%3D%22210%22%20stroke%3D%22%234A7A90%22%20stroke-width%3D%220.6%22%20opacity%3D%220.4%22%2F%3E%3Cline%20x1%3D%22100%22%20y1%3D%22222%22%20x2%3D%22200%22%20y2%3D%22222%22%20stroke%3D%22%234A7A90%22%20stroke-width%3D%220.5%22%20opacity%3D%220.3%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A2830%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238ABCCC%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%238ABCCC%22%3ERuang%20di%20Antara%20Kata%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238ABCCC%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","pulang":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A2010%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22150%22%20rx%3D%2290%22%20ry%3D%2290%22%20fill%3D%22%232A4020%22%20opacity%3D%220.4%22%2F%3E%3Cpath%20d%3D%22M110%20170%20L150%20110%20L190%20170%20L175%20170%20L175%20200%20L125%20200%20L125%20170%20Z%22%20fill%3D%22%234A7A50%22%20opacity%3D%220.6%22%2F%3E%3Cellipse%20cx%3D%22150%22%20cy%3D%22105%22%20rx%3D%2215%22%20ry%3D%2215%22%20fill%3D%22%233A6A40%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2260%22%20y1%3D%22205%22%20x2%3D%22240%22%20y2%3D%22205%22%20stroke%3D%22%234A7A50%22%20stroke-width%3D%221%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A2010%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%238ABC90%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%238ABC90%22%3EPulang%20ke%20Tanah%20Asing%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238ABC90%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","kode":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230A1020%22%2F%3E%3Crect%20x%3D%2255%22%20y%3D%2265%22%20width%3D%22190%22%20height%3D%22130%22%20rx%3D%226%22%20fill%3D%22%231A2A40%22%20opacity%3D%220.7%22%2F%3E%3Crect%20x%3D%2265%22%20y%3D%2275%22%20width%3D%22170%22%20height%3D%22110%22%20rx%3D%224%22%20fill%3D%22%230A1830%22%2F%3E%3Ctext%20x%3D%2280%22%20y%3D%22100%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%2360CC90%22%3Edef%20solve%28n%29%3A%3C%2Ftext%3E%3Ctext%20x%3D%2290%22%20y%3D%22115%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%2388BBFF%22%3E%20%20if%20n%20%3D%3D%200%3A%3C%2Ftext%3E%3Ctext%20x%3D%22100%22%20y%3D%22130%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%23FFCC60%22%3E%20%20%20%20return%201%3C%2Ftext%3E%3Ctext%20x%3D%2290%22%20y%3D%22145%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%2388BBFF%22%3E%20%20return%20n%20%2A%3C%2Ftext%3E%3Ctext%20x%3D%22100%22%20y%3D%22160%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%229%22%20fill%3D%22%23FFCC60%22%3E%20%20%20%20solve%28n-1%29%3C%2Ftext%3E%3Crect%20x%3D%2265%22%20y%3D%2275%22%20width%3D%22170%22%20height%3D%228%22%20rx%3D%222%22%20fill%3D%22%231A2A40%22%2F%3E%3Ccircle%20cx%3D%2276%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23FF6060%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%2288%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%23FFCC60%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%2279%22%20r%3D%223%22%20fill%3D%22%2360CC60%22%20opacity%3D%220.8%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230A1020%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%2360A0CC%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%2360A0CC%22%3EKode%20di%20Balik%20Layar%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%2360A0CC%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","laut":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%2305152A%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22lr%22%20cx%3D%2250%25%22%20cy%3D%2260%25%22%20r%3D%2255%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231A6A9A%22%20stop-opacity%3D%220.6%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%2305152A%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22300%22%20height%3D%22295%22%20fill%3D%22url%28%23lr%29%22%2F%3E%3Cellipse%20cx%3D%2280%22%20cy%3D%22220%22%20rx%3D%2230%22%20ry%3D%2212%22%20fill%3D%22%232A7AAA%22%20opacity%3D%220.3%22%2F%3E%3Cellipse%20cx%3D%22180%22%20cy%3D%22240%22%20rx%3D%2240%22%20ry%3D%2215%22%20fill%3D%22%232A7AAA%22%20opacity%3D%220.25%22%2F%3E%3Cellipse%20cx%3D%22130%22%20cy%3D%22180%22%20rx%3D%2250%22%20ry%3D%2218%22%20fill%3D%22%233A8ABB%22%20opacity%3D%220.2%22%2F%3E%3Cpath%20d%3D%22M50%20100%20Q75%2060%20100%2080%20Q130%2095%20150%2070%20Q170%2050%20195%2075%20Q215%2095%20240%2085%20Q255%2078%20270%2090%22%20fill%3D%22none%22%20stroke%3D%22%235AB0D0%22%20stroke-width%3D%221.2%22%20opacity%3D%220.5%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%2305152A%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%235AB0D0%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%235AB0D0%22%3ELaut%20yang%20Tidak%20Kita%20Tahu%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%235AB0D0%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","gelap":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23100808%22%2F%3E%3Crect%20x%3D%22140%22%20y%3D%2260%22%20width%3D%224%22%20height%3D%22160%22%20rx%3D%222%22%20fill%3D%22%238A5050%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%22125%22%20y%3D%2280%22%20width%3D%224%22%20height%3D%22140%22%20rx%3D%222%22%20fill%3D%22%237A4040%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%22158%22%20y%3D%2275%22%20width%3D%224%22%20height%3D%22150%22%20rx%3D%222%22%20fill%3D%22%237A4040%22%20opacity%3D%220.4%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22gr%22%20cx%3D%2250%25%22%20cy%3D%2270%25%22%20r%3D%2250%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23D0A080%22%20stop-opacity%3D%220.4%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23100808%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22300%22%20height%3D%22295%22%20fill%3D%22url%28%23gr%29%22%2F%3E%3Ccircle%20cx%3D%22142%22%20cy%3D%22218%22%20r%3D%2218%22%20fill%3D%22%23C08888%22%20opacity%3D%220.3%22%2F%3E%3Ccircle%20cx%3D%22142%22%20cy%3D%22218%22%20r%3D%2210%22%20fill%3D%22%23C08888%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23100808%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23C08888%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23C08888%22%3EDi%20Mana%20Gelap%20Berhenti%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23C08888%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","peta":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%231A1408%22%2F%3E%3Crect%20x%3D%2245%22%20y%3D%2255%22%20width%3D%22210%22%20height%3D%22175%22%20rx%3D%223%22%20fill%3D%22%232A2010%22%20opacity%3D%220.6%22%2F%3E%3Cline%20x1%3D%2245%22%20y1%3D%2295%22%20x2%3D%22255%22%20y2%3D%2295%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2245%22%20y1%3D%22135%22%20x2%3D%22255%22%20y2%3D%22135%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%2245%22%20y1%3D%22175%22%20x2%3D%22255%22%20y2%3D%22175%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22105%22%20y1%3D%2255%22%20x2%3D%22105%22%20y2%3D%22230%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22165%22%20y1%3D%2255%22%20x2%3D%22165%22%20y2%3D%22230%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Cline%20x1%3D%22225%22%20y1%3D%2255%22%20x2%3D%22225%22%20y2%3D%22230%22%20stroke%3D%22%238A7040%22%20stroke-width%3D%220.6%22%20opacity%3D%220.5%22%2F%3E%3Ccircle%20cx%3D%22128%22%20cy%3D%22115%22%20r%3D%226%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.8%22%2F%3E%3Ccircle%20cx%3D%22192%22%20cy%3D%22158%22%20r%3D%228%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.7%22%2F%3E%3Cline%20x1%3D%22128%22%20y1%3D%22115%22%20x2%3D%22192%22%20y2%3D%22158%22%20stroke%3D%22%23C8A060%22%20stroke-width%3D%221%22%20stroke-dasharray%3D%224%2C3%22%20opacity%3D%220.6%22%2F%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2282%22%20r%3D%225%22%20fill%3D%22none%22%20stroke%3D%22%23C8A060%22%20stroke-width%3D%221.2%22%20opacity%3D%220.6%22%2F%3E%3Ctext%20x%3D%2275%22%20y%3D%2286%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%226%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.8%22%3E%3F%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%231A1408%22%20opacity%3D%220.95%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%23C8A060%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22334%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%23C8A060%22%3EPeta%20yang%20Tidak%20Ada%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22354%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%23C8A060%22%20opacity%3D%220.7%22%20letter-spacing%3D%221.5%22%3EWILBERT%3C%2Ftext%3E%3C%2Fsvg%3E","detik":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%230D1520%22%2F%3E%3Crect%20x%3D%220%22%20y%3D%22222%22%20width%3D%22300%22%20height%3D%22178%22%20fill%3D%22%23080F18%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%22240%22%20width%3D%228%22%20height%3D%2260%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2234%22%20y%3D%22255%22%20width%3D%228%22%20height%3D%2245%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2252%22%20y%3D%22235%22%20width%3D%228%22%20height%3D%2265%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2270%22%20y%3D%22248%22%20width%3D%228%22%20height%3D%2252%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%22230%22%20width%3D%228%22%20height%3D%2270%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22106%22%20y%3D%22260%22%20width%3D%228%22%20height%3D%2240%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22124%22%20y%3D%22242%22%20width%3D%228%22%20height%3D%2258%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22160%22%20y%3D%22245%22%20width%3D%228%22%20height%3D%2255%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22178%22%20y%3D%22235%22%20width%3D%228%22%20height%3D%2265%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22196%22%20y%3D%22252%22%20width%3D%228%22%20height%3D%2248%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22214%22%20y%3D%22238%22%20width%3D%228%22%20height%3D%2262%22%20fill%3D%22%231A2A3A%22%2F%3E%3Crect%20x%3D%22232%22%20y%3D%22248%22%20width%3D%228%22%20height%3D%2252%22%20fill%3D%22%231A2A3A%22%2F%3E%3Cdefs%3E%3CradialGradient%20id%3D%22dw2%22%20cx%3D%2250%25%22%20cy%3D%22100%25%22%20r%3D%2272%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FF6B20%22%20stop-opacity%3D%220.48%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230D1520%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%220%22%20y%3D%22122%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22url%28%23dw2%29%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22165%22%20text-anchor%3D%22middle%22%20font-family%3D%22Courier%20New%2Cmonospace%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22%23E8E0D0%22%20opacity%3D%220.85%22%3E04%3A59%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22190%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%238090A0%22%20letter-spacing%3D%223%22%3ESatu%20Detik%20Sebelum%20Subuh%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%23060C14%22%2F%3E%3Cline%20x1%3D%2225%22%20y1%3D%22305%22%20x2%3D%22275%22%20y2%3D%22305%22%20stroke%3D%22%231E3050%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22335%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2212%22%20font-weight%3D%22bold%22%20fill%3D%22%23C8D8F0%22%3ESatu%20Detik%20Sebelum%20Subuh%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22358%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%234A6080%22%20letter-spacing%3D%222%22%3EWILBERT%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22380%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%228%22%20fill%3D%22%233A5070%22%20font-style%3D%22italic%22%3Efiksi%20-%20drama%3C%2Ftext%3E%3C%2Fsvg%3E","generic":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20width%3D%22300%22%20height%3D%22400%22%20fill%3D%22%23101C2E%22%2F%3E%3Crect%20x%3D%2228%22%20y%3D%2258%22%20width%3D%22244%22%20height%3D%223%22%20fill%3D%22%233A5A90%22%20opacity%3D%220.6%22%2F%3E%3Crect%20x%3D%2228%22%20y%3D%2278%22%20width%3D%22185%22%20height%3D%222%22%20fill%3D%22%233A5A90%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%2228%22%20y%3D%2294%22%20width%3D%22215%22%20height%3D%222%22%20fill%3D%22%233A5A90%22%20opacity%3D%220.4%22%2F%3E%3Crect%20x%3D%2228%22%20y%3D%22110%22%20width%3D%22162%22%20height%3D%222%22%20fill%3D%22%233A5A90%22%20opacity%3D%220.3%22%2F%3E%3Crect%20x%3D%2228%22%20y%3D%22178%22%20width%3D%22244%22%20height%3D%22120%22%20rx%3D%224%22%20fill%3D%22%231A2E48%22%20opacity%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22248%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2238%22%20fill%3D%22%234A7AAA%22%20opacity%3D%220.4%22%3EBuku%3C%2Ftext%3E%3Crect%20x%3D%220%22%20y%3D%22295%22%20width%3D%22300%22%20height%3D%22105%22%20fill%3D%22%230A1424%22%2F%3E%3Cline%20x1%3D%2228%22%20y1%3D%22305%22%20x2%3D%22272%22%20y2%3D%22305%22%20stroke%3D%22%232A4A70%22%20stroke-width%3D%220.5%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22340%22%20text-anchor%3D%22middle%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2213%22%20font-weight%3D%22bold%22%20fill%3D%22%239AAAC0%22%3EWLibra%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22362%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%228%22%20fill%3D%22%234A6A90%22%20letter-spacing%3D%222%22%3EKOLEKSI%20DIGITAL%3C%2Ftext%3E%3C%2Fsvg%3E"};
function g(id){return C[id]||C['generic'];}
function run(){
  document.querySelectorAll('img').forEach(function(img){
    if(!img.src||img.src.indexOf('lh3.googleusercontent')===-1)return;
    var el=img.parentElement,id=null;
    for(var i=0;i<7;i++){
      if(!el)break;
      var oc=el.getAttribute('onclick')||'';
      var m=oc.match(/goToDetail\(['"]([^'"]+)['"]\)/);
      if(m){id=m[1];break;}
      el=el.parentElement;
    }
    if(!id){
      var alt=(img.getAttribute('alt')||'').toLowerCase();
      if(alt.indexOf('lentera')!==-1)id='lentera';
      else if(alt.indexOf('garis')!==-1)id='garis';
      else if(alt.indexOf('ketenangan')!==-1||alt.indexOf('bising')!==-1)id='tenang';
      else if(alt.indexOf('logika')!==-1)id='logika';
      else if(alt.indexOf('bayang')!==-1)id='bayang';
      else if(alt.indexOf('arsitektur')!==-1)id='arsitektur';
      else if(alt.indexOf('arsip')!==-1)id='arsip';
      else if(alt.indexOf('terang')!==-1)id='terang';
    }
    img.src=g(id);
  });
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
setTimeout(run,200);setTimeout(run,600);
})();

// ===== REAL-TIME CATEGORY COUNT =====

// Mapping dari id kartu kategori ke genre di array books
const CATEGORY_GENRE_MAP = {
  'Fiksi':      ['Fiksi'],
  'Non-Fiksi':  ['Non-Fiksi'],
  'Teknologi':  ['Teknologi', 'Sains'],
  'Sejarah':    ['Sejarah'],
  'Bisnis':     ['Bisnis'],
  'Seni':       ['Seni'],
};

function updateCategoryCount() {
  Object.entries(CATEGORY_GENRE_MAP).forEach(([catId, genres]) => {
    const el = document.getElementById('cat-count-' + catId);
    if (!el) return;
    const count = books.filter(b => genres.includes(b.genre)).length;
    // Animasi angka berubah
    const prev = el.dataset.prev || '0';
    const countStr = count.toLocaleString('id-ID');
    if (prev !== countStr) {
      el.style.transition = 'color 0.2s, transform 0.2s';
      el.style.color = '#EB6F2D';
      el.style.transform = 'scale(1.15)';
      setTimeout(() => {
        el.style.color = '';
        el.style.transform = '';
      }, 400);
    }
    el.textContent = countStr + ' JUDUL';
    el.dataset.prev = countStr;
  });
}

document.querySelectorAll('.category-card[tabindex="0"]').forEach(card => {
  card.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
  });
});

// ===== WLibra reveal + hero glow =====
(function(){
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('will-reveal');
  const io = (!reduced && 'IntersectionObserver' in window) ? new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('is-visible'); io.unobserve(en.target);} });
  }, {threshold:0.12}) : null;
  window.wlibraObserveReveal = function(root){
    const scope = root || document;
    scope.querySelectorAll('.reveal').forEach(el=>{
      if(!io){ el.classList.add('is-visible'); return; }
      if(!el.classList.contains('is-visible')) io.observe(el);
    });
  };
  window.wlibraObserveReveal(document);

  // hero cursor glow (mouse only)
  const hero = document.getElementById('hero-beranda');
  const glow = document.getElementById('hero-glow');
  if(hero && glow && window.matchMedia('(pointer:fine)').matches && !reduced){
    hero.addEventListener('mousemove', (e)=>{
      const r = hero.getBoundingClientRect();
      glow.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
      glow.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
    });
  }
})();

// Panggil saat halaman pertama dimuat
document.addEventListener('DOMContentLoaded', function() {
  updateCategoryCount();
  if (window.wlibraObserveReveal) window.wlibraObserveReveal(document);
});
// Fallback jika DOM sudah siap
if (document.readyState !== 'loading') { updateCategoryCount(); if (window.wlibraObserveReveal) window.wlibraObserveReveal(document); }

// ===== TAMBAH BUKU =====
function tambahBuku() {
  const judul   = document.getElementById('tb-judul').value.trim();
  const penulis = document.getElementById('tb-penulis').value.trim();
  const genre   = document.getElementById('tb-genre').value;
  const tahun   = parseInt(document.getElementById('tb-tahun').value) || new Date().getFullYear();
  const halaman = parseInt(document.getElementById('tb-halaman').value) || 0;
  const desc    = document.getElementById('tb-desc').value.trim();

  if (!judul)   { showToast('Judul buku wajib diisi', 'warning'); return; }
  if (!penulis) { showToast('Nama penulis wajib diisi', 'warning'); return; }
  if (!genre)   { showToast('Pilih kategori / genre', 'warning'); return; }

  // Buat ID unik dari judul
  const id = 'buku-' + Date.now();

  // Warna latar cover berdasarkan genre
  const coverColors = {
    'Fiksi':'%2306101F', 'Non-Fiksi':'%231A2E1A', 'Teknologi':'%23EEF2F8',
    'Sejarah':'%231A0A2E', 'Bisnis':'%23101820', 'Seni':'%23200A1A',
    'Psikologi':'%23E8F4F0', 'Filsafat':'%231A1A2E'
  };
  const textColors = {
    'Fiksi':'%23FFF3C4', 'Non-Fiksi':'%23A0E0A0', 'Teknologi':'%23C0D0F0',
    'Sejarah':'%23C0A0E0', 'Bisnis':'%23C0D0E0', 'Seni':'%23E0A0C0',
    'Psikologi':'%230D4A3A', 'Filsafat':'%23C0C0FF'
  };
  const bg = coverColors[genre] || '%23101010';
  const tx = textColors[genre]  || '%23FFFFFF';
  // Buat SVG cover sederhana
  const titleEnc = encodeURIComponent(judul.length > 20 ? judul.substring(0,20)+'…' : judul);
  const authorEnc = encodeURIComponent(penulis.toUpperCase());
  const img = `data:image/svg+xml,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' viewBox%3D'0 0 300 400'%3E%3Crect width%3D'300' height%3D'400' fill%3D'${bg}'%2F%3E%3Crect x%3D'0' y%3D'295' width%3D'300' height%3D'105' fill%3D'rgba(0%2C0%2C0%2C0.5)'%2F%3E%3Ctext x%3D'150' y%3D'338' text-anchor%3D'middle' font-family%3D'Georgia%2Cserif' font-size%3D'14' font-weight%3D'bold' fill%3D'${tx}'%3E${titleEnc}%3C%2Ftext%3E%3Ctext x%3D'150' y%3D'360' text-anchor%3D'middle' font-family%3D'Arial%2Csans-serif' font-size%3D'8' fill%3D'${tx}' letter-spacing%3D'2' opacity%3D'0.7'%3E${authorEnc}%3C%2Ftext%3E%3C%2Fsvg%3E`;

  const newBook = { id, title: judul, author: penulis, genre, rating: 4.0, reviews: 0,
                    tahun, bahasa: 'Indonesia', halaman, desc: desc || `Buku ${genre} karya ${penulis}.`, img };
  books.push(newBook);

  // Reset form
  ['tb-judul','tb-penulis','tb-tahun','tb-halaman','tb-desc'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('tb-genre').value = '';

  // Perbarui hitungan kategori secara real-time
  updateCategoryCount();

  // Refresh daftar buku jika katalog sedang terbuka
  if (document.querySelector('[data-page="katalog"]')?.classList.contains('active')) {
    filteredBooks = [...books];
    renderBooks(filteredBooks);
  }

  closeModal('tambah-buku-modal');
  showToast(`"${judul}" berhasil ditambahkan ke ${genre}!`, 'check_circle');
}
