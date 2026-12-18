/* ============================================================
   1) PENGATURAN UMUM — ubah teks, nomor WA, sosmed di sini
   ============================================================ */
const CONFIG = {
  siteName: 'e-Gift',
  tagline:  'Template Web Ucapan Premium — Mudah, Cepat, Berkesan.',
  logoPath: 'img/logo.png',          // logo bulat (taruh di folder img/)
  waNumber: '628892250711',          // format 62xxxx

  hero: {
    kicker:   'untuk seseorang yang istimewa',
    title:    'Hadiahkan Momen yang Tak Terlupakan',
    subtitle: 'Template web ucapan dengan animasi, musik, dan foto — dirangkai penuh rasa, siap pakai dalam hitungan menit.',
  },

  // value: 'auto' = otomatis menghitung jumlah template di bawah
  stats: [
    { value: 'auto', suffix: '+',  label: 'Template Aktif'  },
    { value: '100',  suffix: '+',  label: 'Pelanggan Puas'  },
    { value: '13',   suffix: 'rb', label: 'Mulai Dari'      },
  ],

  freeNote: ['teks', 'foto', 'lagu'],   // "Gratis ganti teks, foto, lagu" — kosongkan [] untuk menyembunyikan

  // Isi link lengkap (https://...) agar ikon muncul; kosongkan '' untuk menyembunyikan
  social: { instagram: '', tiktok: 'https://www.tiktok.com/@egiftweb.co' },

  defaultTheme: 'gelap',   // 'gelap' atau 'terang' (atau nama tema buatanmu sendiri)
  themeToggle:  true,      // tombol ganti tema terang/gelap untuk pengunjung

  orderMessage: (nama, harga) =>
    `Halo e-Gift! Saya ingin pesan ${nama} (${harga}) 🎉\n\nMohon info lebih lanjut ya, terima kasih!`,
};

/* ============================================================
   2) WARNA / TEMA — 7 warna saja, semuanya diambil dari logo.
   Warna lain (garis, teks redup, glow) dihitung otomatis.

   bg          latar halaman
   surface     latar kartu
   text        warna teks utama
   accent      warna tombol & badge utama (pink logo)
   accentText  warna aksen untuk teks/ikon (harus kontras dgn bg)
   onAccent    warna teks di atas tombol aksen
   secondary   warna pendamping (slate logo) untuk badge & glow

   Tips: buka halaman ini dengan tambahan  ?edit  di URL
   (contoh: index.html?edit) untuk memilih warna lewat color picker
   lalu klik "Salin konfigurasi" dan tempel ke sini.
   Mau tema baru? Salin satu blok, ganti namanya, ubah warnanya.
   ============================================================ */
const THEMES = {
  gelap: {
    bg:'#262b32', surface:'#313741', text:'#eef0f3',
    accent:'#ffadad', accentText:'#ffadad', onAccent:'#3f434a', secondary:'#7d8693',
  },
  terang: {
    bg:'#f1f2f4', surface:'#ffffff', text:'#3f434a',
    accent:'#ffadad', accentText:'#b5495a', onAccent:'#3f434a', secondary:'#7d8693',
  },
};

/* ============================================================
   3) DATA TEMPLATE — tambah web baru cukup salin satu blok.
   Wajib: name, desc, price, demo.
   Opsional: icon, emoji, thumb, badge, featured (badge warna aksen)
   ============================================================ */
const TEMPLATES = [
  { name:'Web #1', icon:'fa-heart', emoji:'💖',
    desc:'Romantis dengan musik latar, galeri foto, dan animasi lembut yang menyentuh hati.',
    price:'Rp 13.000', badge:'Populer', thumb:'img/thumb1.jpg',
    demo:'https://web1-icebearweb.vercel.app/' },

  { name:'Web #2', icon:'fa-birthday-cake', emoji:'🎂',
    desc:'Ulang tahun interaktif dengan animasi meriah, slideshow foto, dan kejutan spesial.',
    price:'Rp 13.000', badge:'⭐ Best Seller', featured:true, thumb:'img/thumb2.jpg',
    demo:'https://web2-icebearweb.vercel.app/' },

  { name:'Web #3', icon:'fa-star', emoji:'🎁',
    desc:'Hadiah digital unik untuk sahabat, pasangan, atau keluarga tersayang.',
    price:'Rp 13.000', thumb:'img/thumb3.jpg',
    demo:'https://web3-icebearweb.vercel.app/' },

  { name:'Web #4', icon:'fa-gem', emoji:'✨',
    desc:'Foto kenangan, lagu favorit, dan pesan spesial dalam satu halaman elegan.',
    price:'Rp 15.000', thumb:'img/thumb4.jpg',
    demo:'https://web4-icebearweb.vercel.app/' },

  { name:'Web #5', icon:'fa-crown', emoji:'🎉',
    desc:'Versi premium dengan animasi cinematic, efek partikel, dan desain yang mewah.',
    price:'Rp 20.000', badge:'Premium', thumb:'img/thumb5.jpg',
    demo:'https://web5-icebearweb.vercel.app/' },

  { name:'Web #6', icon:'fa-gem', emoji:'✨',
    desc:'Ucapan Birthday dengan foto kenangan, lagu favorit, dan pesan spesial dalam satu halaman.',
    price:'Rp 20.000', thumb:'img/thumb6.jpg',
    demo:'https://web6-icebearweb.vercel.app/' },

  { name:'Web #7', icon:'fa-heart', emoji:'🌙',
    desc:'Rayakan ulang tahun dengan cara yang seru! Pecahkan balon untuk membuka pesan kejutan, lalu nikmati galeri foto, musik, dan ucapan penuh makna.',
    price:'Rp 20.000', badge:'Baru', thumb:'img/thumb7.jpg',
    demo:'https://web7-icebearweb.vercel.app/' },

  { name:'Web #8', icon:'fa-heart', emoji:'🌙',
    desc:'Rayakan ulang tahun dengan cara yang seru! Masukkan kode PIN, lalu nikmati galeri foto, musik, dan ucapan penuh makna.',
    price:'Rp 20.000', badge:'Baru', thumb:'img/thumb8.png',
    demo:'https://web8-icebearweb.vercel.app/' },

  { name:'Web #9', icon:'fa-gem', emoji:'✨',
    desc:'Foto kenangan, lagu favorit, dan pesan spesial dalam satu halaman elegan.',
    price:'Rp 20.000', badge:'Baru', thumb:'img/thumb9.png',
    demo:'https://web9-icebearweb.vercel.app/' },

  { name:'Web #10', icon:'fa-crown', emoji:'🎉',
    desc:'Rayakan hari spesial dengan e-gift yang manis dan interaktif! Buka bunga untuk menemukan ucapan ulang tahun, pesan penuh makna, dan kejutan kecil yang dibuat khusus untukmu.',
    price:'Rp 20.000', badge:'Premium', thumb:'img/thumb10.png',
    demo:'https://web10-egift.vercel.app/' },

   { name:'Web #11', icon:'fa-crown', emoji:'🎉',
    desc:'Kado ulang tahun digital: amplop yang dibuka, surat personal dengan fotomu, dan botol catatan yang bisa dikocok. Lengkap dengan musik pilihanmu. Pesan sekarang, jadi dalam sekejap!',
    price:'Rp 13.000', badge:'Baru', thumb:'img/thumb11.png',
    demo:'https://web11-egift.vercel.app/' },

  // ➕ Tambah template baru di atas baris ini
];

/* ============================================================
   MESIN HALAMAN — bagian di bawah ini tidak perlu diubah
   ============================================================ */
const $ = id => document.getElementById(id);
const WA_BASE = `https://wa.me/${CONFIG.waNumber}`;
const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
let activeTheme = CONFIG.defaultTheme;

/* ---------- Tema ---------- */
function applyTheme(name) {
  const t = THEMES[name];
  if (!t) return;
  activeTheme = name;
  const root = document.documentElement;
  Object.entries(t).forEach(([k, v]) => root.style.setProperty('--' + kebab(k), v));
  root.dataset.theme = name;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = t.bg;
  const btn = $('themeBtn');
  if (btn) {
    const toLight = name !== 'terang';
    btn.querySelector('i').className = 'fas ' + (toLight ? 'fa-sun' : 'fa-moon');
    btn.title = toLight ? 'Ganti ke tema terang' : 'Ganti ke tema gelap';
  }
  const panel = $('editPanel');
  if (panel) syncEditPanel();
}

function initTheme() {
  let name = CONFIG.defaultTheme;
  try { name = localStorage.getItem('egift-theme') || name; } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get('theme');
  if (fromUrl && THEMES[fromUrl]) name = fromUrl;
  if (!THEMES[name]) name = Object.keys(THEMES)[0];
  applyTheme(name);

  const btn = $('themeBtn');
  if (CONFIG.themeToggle && THEMES.gelap && THEMES.terang) {
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const next = activeTheme === 'terang' ? 'gelap' : 'terang';
      applyTheme(next);
      try { localStorage.setItem('egift-theme', next); } catch (e) {}
    });
  }
}

/* ---------- Isi konten dari CONFIG ---------- */
function applyConfig() {
  const c = CONFIG;
  document.title = `${c.siteName} — ${c.tagline.split(' — ')[0]}`;
  ['navSiteName', 'footerSiteName'].forEach(id => $(id).textContent = c.siteName);
  ['navLogo', 'heroLogo', 'footerLogo'].forEach(id => $(id).src = c.logoPath);
  $('favicon').href = c.logoPath;
  $('heroLogo').alt = `Logo ${c.siteName}`;

  $('heroKicker').textContent = c.hero.kicker;
  $('heroTitle').textContent  = c.hero.title;
  $('heroSub').textContent    = c.hero.subtitle;
  $('heroWa').href = WA_BASE;
  $('demoWa').href = WA_BASE;
  $('footerTagline').textContent = c.tagline;
  $('sectionNote').textContent = `${TEMPLATES.length} template siap pakai`;

  $('heroStats').innerHTML = c.stats.map(s => {
    const val = s.value === 'auto' ? TEMPLATES.length : s.value;
    return `<div class="stat"><dt>${val}<span>${s.suffix || ''}</span></dt><dd>${s.label}</dd></div>`;
  }).join('');

  const socials = [];
  if (c.social.instagram) socials.push(`<a href="${c.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>`);
  if (c.social.tiktok)    socials.push(`<a href="${c.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok"><i class="fab fa-tiktok" aria-hidden="true"></i></a>`);
  socials.push(`<a href="${WA_BASE}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp" aria-hidden="true"></i></a>`);
  $('footerSocials').innerHTML = socials.join('');

  $('footerCopy').innerHTML = `© ${new Date().getFullYear()} ${c.siteName} Web Store · Dibuat dengan <span>♥</span> di Indonesia`;
}

/* ---------- Kartu template ---------- */
function waLink(t) {
  return `${WA_BASE}?text=${encodeURIComponent(CONFIG.orderMessage(t.name, t.price))}`;
}

function renderCards() {
  const free = CONFIG.freeNote.length
    ? `<p class="free-note"><i class="fas fa-circle-check" aria-hidden="true"></i><span><b>Gratis</b> ganti ${CONFIG.freeNote.join(', ')}</span></p>` : '';

  $('cardGrid').innerHTML = TEMPLATES.map((t, i) => `
    <article class="card">
      ${t.badge ? `<div class="card-badge ${t.featured ? 'featured' : ''}">${t.badge}</div>` : ''}
      ${t.thumb ? `<img src="${t.thumb}" class="thumbnail" alt="Pratinjau ${t.name}" loading="lazy" decoding="async"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : ''}
      <div class="thumb-placeholder" ${t.thumb ? '' : 'style="display:flex"'}>${t.emoji || '🎁'}</div>
      <div class="card-content">
        <h3 class="card-title"><i class="fas ${t.icon || 'fa-gift'}" aria-hidden="true"></i> ${t.name}</h3>
        <p class="card-desc">${t.desc}</p>
        ${free}
        <div class="price">${t.price}</div>
        <div class="card-actions">
          <button class="btn-demo" type="button" data-demo="${i}"><i class="fas fa-eye" aria-hidden="true"></i> Demo</button>
          <a class="btn-order" href="${waLink(t)}" target="_blank" rel="noopener"><i class="fab fa-whatsapp" aria-hidden="true"></i> Pesan</a>
        </div>
      </div>
    </article>`).join('');
}

/* ---------- Modal live demo ---------- */
let lastFocus = null;
function openDemo(t) {
  lastFocus = document.activeElement;
  $('demoTitle').textContent = 'Live Demo — ' + t.name;
  $('demoFrame').src = t.demo;
  $('modalDemo').classList.add('active');
  document.body.style.overflow = 'hidden';
  $('demoClose').focus();
}
function closeDemo() {
  $('modalDemo').classList.remove('active');
  $('demoFrame').src = '';
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
$('cardGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-demo]');
  if (b) openDemo(TEMPLATES[b.dataset.demo]);
});
$('demoClose').addEventListener('click', closeDemo);
$('modalDemo').addEventListener('click', e => { if (e.target === $('modalDemo')) closeDemo(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDemo(); });

/* ---------- Panel edit warna (?edit) ---------- */
const COLOR_LABELS = {
  bg:'Latar halaman', surface:'Latar kartu', text:'Teks utama',
  accent:'Aksen (tombol)', accentText:'Aksen (teks/ikon)',
  onAccent:'Teks di tombol', secondary:'Sekunder (badge)',
};
function syncEditPanel() {
  $('editTheme').value = activeTheme;
  Object.keys(COLOR_LABELS).forEach(k => $('ed-' + k).value = THEMES[activeTheme][k]);
}
function initEditPanel() {
  if (!new URLSearchParams(location.search).has('edit')) return;
  const p = document.createElement('div');
  p.className = 'edit-panel'; p.id = 'editPanel';
  p.innerHTML = `
    <h3>Atur warna</h3>
    <select id="editTheme">${Object.keys(THEMES).map(n => `<option value="${n}">Tema ${n}</option>`).join('')}</select>
    ${Object.entries(COLOR_LABELS).map(([k, l]) =>
      `<div class="edit-row"><label for="ed-${k}">${l}</label><input type="color" id="ed-${k}"></div>`).join('')}
    <button type="button" id="editCopy">Salin konfigurasi</button>
    <p class="edit-hint">Tempel hasilnya ke blok THEMES di js/script.js, menggantikan blok tema yang sama.</p>`;
  document.body.appendChild(p);

  $('editTheme').addEventListener('change', e => applyTheme(e.target.value));
  Object.keys(COLOR_LABELS).forEach(k => {
    $('ed-' + k).addEventListener('input', e => {
      THEMES[activeTheme][k] = e.target.value;
      applyTheme(activeTheme);
    });
  });
  $('editCopy').addEventListener('click', () => {
    const t = THEMES[activeTheme];
    const txt = `  ${activeTheme}: {\n    ` +
      Object.entries(t).map(([k, v]) => `${k}:'${v}'`).join(', ') + `,\n  },`;
    const done = () => { $('editCopy').textContent = 'Tersalin ✓'; setTimeout(() => $('editCopy').textContent = 'Salin konfigurasi', 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => prompt('Salin teks ini:', txt));
    else prompt('Salin teks ini:', txt);
  });
  syncEditPanel();
}

/* ---------- Jalankan ---------- */
initTheme();
applyConfig();
renderCards();
initEditPanel();
