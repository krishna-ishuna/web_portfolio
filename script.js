
// -------------------- DATA STATIS PORTOFOLIO --------------------

const DATA_KEAHLIAN = [
  {
    kategori: 'Full Stack Web Development',
    deskripsi: 'Membangun Website dan Aplikasi Web secara utuh meliputi Frontend dan Backend dengan tampilan responsive dan mudah digunakan.',
    item: ['Tailwind CSS', 'PHP', 'JavaScript', 'React.js', 'REST API', 'Node.js', 'MySQL', 'PostgreSQL']
  },
  {
    kategori: 'Mobile App Development',
    deskripsi: 'Pengembangan aplikasi mobile untuk Android dan iOS dengan tampilan responsive dan mudah digunakan.',
    item: ['React Native', 'Flutter', 'Firebase', 'REST API']
  },
  {
    kategori: 'Quality Assurance',
    deskripsi: 'Melakukan pengujian pada aplikasi mobile dan web untuk memastikan kualitas dan performa.',
    item: ['Manual Testing', 'Automated Testing', 'Performance Testing', 'Security Testing', 'Test Case Design', 'Documentation']
  },
  {
    kategori: 'Data & Document Management',
    deskripsi: 'Melakukan pengolahan data dan dokumen untuk memastikan kualitas dan keakuratan data.',
    item: ['Microsoft Office', 'Google Workspace', 'PDF Creation', 'Document Management']
  },
  {
    kategori: 'Network Engineering',
    deskripsi: 'Melakukan konfigurasi pada perangkat jaringan untuk memastikan kualitas dan performa.',
    item: ['Cisco IOS', 'Mikrotik RouterOS', 'Linux Basic Commands', 'Network Security', 'Network Monitoring']
  },
  {
    kategori: 'IT Support & Helpdesk',
    deskripsi: 'Melakukan pengujian pada perangkat hardware dan software untuk memastikan kualitas dan performa.',
    item: ['Hardware Troubleshooting', 'Software Installation', 'Handtools & Power Tools', 'User Support']
  }

];

const DATA_PROYEK = [
  {
    id: 1,
    judul: 'Aplikasi Pencatatan Data Proyek Lapangan (Quality Control)',
    kategori: 'Web App',
    ringkasan: 'Aplikasi pencatatan data proyek berbasis browser dengan sistem olah dan ekspor data (PDF/Excel).',
    deskripsi:
      'Aplikasi web dinamis untuk membantu pelaksana proyek lapangan mencatat data proyek, mengelola progres proyek, serta fitur cetak dokumen (PDF/Excel) secara instan.',
    teknologi: ['HTML5', 'Bootstrap', 'JavaScript', 'PHP', 'MySQL'],
    tahun: '2026',
    demoUrl: 'https://sapphireqc.ct.ws/',
    repoUrl: 'index2.html'
  },
  {
    id: 2,
    judul: 'Website Berita Kegiatan dan Promosi Produk FalakTV',
    kategori: 'Landing Page',
    ringkasan: 'Website untuk menampilkan dokumentasi kegiatan dan berita terkini terkait produk FalakTV',
    deskripsi:
      'Website dinamis untuk menampung kegiatan dan berita terkait FalakTV yang dapat diakses oleh publik, menggunakan framework modern dengan kecepatan akses yang baik.',
    teknologi: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Typescript', 'MySQL', 'Next.js', 'Node.js'],
    tahun: '2026',
    demoUrl: 'https://falaktv.org',
    repoUrl: 'index2.html'
  },
  {
    id: 3,
    judul: 'Website Profile Produk FalakTV',
    kategori: 'Landing Page',
    ringkasan: 'Menampilkan halaman informasi umum terkait produk FalakTV yang dapat diakses oleh publik.',
    deskripsi:
      'Website dinamis untuk menampung informasi umum seputar produk, harga, spesifikasi, dan lainnya dari FalakTV, menggunakan teknologi native agar lebih mudah diakses di berbagai perangkat browser.',
    teknologi: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    tahun: '2026',
    demoUrl: 'https://falaktv.id',
    repoUrl: 'index2.html'
  },
  {
    id: 4,
    judul: 'Website Profile Panti Asuhan',
    kategori: 'Landing Page',
    ringkasan: 'Portal informasi Panti Asuhan untuk menampung informasi umum terkait panti asuhan sekaligus pencatatan donasi.',
    deskripsi:
      'Merupakan project pertama author saat mengikuti kerja praktik di Panti Asuhan Yatim Putra Muhammadiyah Slawi. Dibuat secara manual dengan teknologi sederhana mengikuti kebutuhan dan kemampuan instansi mitra.',
    teknologi: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    tahun: '2025',
    demoUrl: 'https://paymuhslawi.com',
    repoUrl: 'index2.html'
  }
];

const DATA_PENGALAMAN = [
  {
    periode: 'November 2026 — Sekarang',
    peran: 'IT Staff Freelance',
    instansi: 'Kantor Notaris & PPAT Ratna Kuswati, S.H., M.Kn',
    deskripsi:
      'Melakukan dukungan teknis terkait perangkat hardware, software, dan jaringan pada sistem operasional kantor notaris dan PPAT.'
  },
  {
    periode: 'September 2026 — Oktober 2026',
    peran: 'Management Control System Intern',
    instansi: 'PT Sapphire Grup',
    deskripsi:
      'Melakukan pengawasan internal pada sistem manajemen proyek, memastikan kelengkapan dan keakuratan data pada aplikasi pencatatan proyek lapangan.'
  },
  {
    periode: 'Juni 2026 — Agustus 2026',
    peran: 'Software Engineer Intern',
    instansi: 'PT Teknindo Unggul Madani',
    deskripsi:
      'Menyusun strategi digital marketing produk FalakTV melalui pengembangan website dan dokumentasi digital berbagai kegiatan sosial keagamaan.',
  },
  {
    periode: 'Juli 2025 — Agustus 2025',
    peran: 'IT Support Intern',
    instansi: 'Pemerintah Desa Kalisabuk',
    deskripsi:
      'Melakukan pendataan Rumah Tidak Layak Huni (RTLH) dan pemutakhiran data penduduk di Desa Kalisabuk, serta memberikan dukungan IT harian bagi perangkat desa.'
  },
  {
    periode: 'April 2025 — Juni 2025',
    peran: 'Software Developer Intern',
    instansi: 'Panti Asuhan Yatim Putra Muhammadiyah Slawi',
    deskripsi:
      'Membantu panti asuhan dalam pengembangan website untuk menampung informasi umum terkait panti asuhan.'
  },
  {
    periode: 'September 2022 — Juli 2026',
    peran: 'S1 Teknik Informatika',
    instansi: 'Universitas Muhammadiyah Purwokerto',
    deskripsi:
      'Mempelajari rekayasa perangkat lunak, algoritma, struktur data, serta pengembangan web berbasis standar terbuka.'
  }
];

// -------------------- FUNGSI BANTU PROSEDURAL --------------------

function buatElemen(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) {
    el.className = kelas;
  }
  if (typeof teks === 'string') {
    el.textContent = teks;
  }
  return el;
}

// -------------------- RENDER BAGIAN KEAHLIAN --------------------

function renderKeahlian() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = '';

  for (let i = 0; i < DATA_KEAHLIAN.length; i++) {
    const grup = DATA_KEAHLIAN[i];

    const kartu = buatElemen(
      'article',
      'p-6 rounded-2xl bg-hitamKartu border-2 border-biruTua flex flex-col justify-between gap-5 hover:border-biruMuda transition-colors'
    );

    const header = buatElemen('div', 'space-y-2');
    const judul = buatElemen('h3', 'text-lg font-bold text-putih', grup.kategori);
    const deskripsi = buatElemen('p', 'text-sm text-abuTeks leading-relaxed', grup.deskripsi);
    header.appendChild(judul);
    header.appendChild(deskripsi);

    const daftarTag = buatElemen('div', 'flex flex-wrap gap-2 pt-2');
    for (let j = 0; j < grup.item.length; j++) {
      const badge = buatElemen(
        'span',
        'px-3 py-1.5 rounded-lg bg-biruTua text-biruMuda text-xs font-semibold border border-biruMuda/30',
        grup.item[j]
      );
      daftarTag.appendChild(badge);
    }

    kartu.appendChild(header);
    kartu.appendChild(daftarTag);
    container.appendChild(kartu);
  }
}

// -------------------- RENDER & FILTER PROYEK --------------------

function renderProyek(kategoriAktif) {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = '';

  const proyekTersaring = [];
  for (let i = 0; i < DATA_PROYEK.length; i++) {
    if (kategoriAktif === 'Semua' || DATA_PROYEK[i].kategori === kategoriAktif) {
      proyekTersaring.push(DATA_PROYEK[i]);
    }
  }

  if (proyekTersaring.length === 0) {
    const kosong = buatElemen(
      'p',
      'col-span-full text-center py-10 text-abuTeks bg-hitamKartu rounded-2xl border border-biruTua',
      'Belum ada proyek pada kategori ini.'
    );
    container.appendChild(kosong);
    return;
  }

  for (let i = 0; i < proyekTersaring.length; i++) {
    const proyek = proyekTersaring[i];

    const kartu = buatElemen(
      'article',
      'p-6 rounded-2xl bg-hitamKartu border-2 border-biruTua flex flex-col justify-between gap-5 hover:border-biruMuda transition-colors'
    );

    const bagianAtas = buatElemen('div', 'space-y-3');

    // Baris kategori & tahun
    const metaBar = buatElemen('div', 'flex items-center justify-between gap-2');
    const katBadge = buatElemen(
      'span',
      'px-3 py-1 rounded-md bg-biruTua text-biruMuda text-xs font-semibold',
      proyek.kategori
    );
    const tahunText = buatElemen('span', 'font-mono text-xs text-abuTeks', proyek.tahun);
    metaBar.appendChild(katBadge);
    metaBar.appendChild(tahunText);

    const judul = buatElemen('h3', 'text-xl font-bold text-putih', proyek.judul);
    const ringkasan = buatElemen('p', 'text-sm text-abuTeks leading-relaxed', proyek.ringkasan);

    bagianAtas.appendChild(metaBar);
    bagianAtas.appendChild(judul);
    bagianAtas.appendChild(ringkasan);

    // Tag teknologi & tombol aksi
    const bagianBawah = buatElemen('div', 'space-y-4 pt-2');
    const techList = buatElemen('div', 'flex flex-wrap gap-1.5');
    for (let j = 0; j < proyek.teknologi.length; j++) {
      const tag = buatElemen(
        'span',
        'px-2.5 py-1 rounded bg-hitam border border-biruTua text-putih text-xs font-mono',
        proyek.teknologi[j]
      );
      techList.appendChild(tag);
    }

    const tombolDetail = buatElemen(
      'button',
      'w-full py-2.5 px-4 rounded-lg bg-biruTua text-putih font-semibold text-sm border border-biruMuda/40 hover:bg-biruMuda hover:text-hitam transition-colors',
      'Lihat Detail Proyek'
    );
    tombolDetail.type = 'button';
    tombolDetail.addEventListener('click', function () {
      bukaModalProyek(proyek.id);
    });

    bagianBawah.appendChild(techList);
    bagianBawah.appendChild(tombolDetail);

    kartu.appendChild(bagianAtas);
    kartu.appendChild(bagianBawah);
    container.appendChild(kartu);
  }
}

function inisialisasiFilterProyek() {
  const daftarTombol = document.querySelectorAll('.filter-btn');
  if (!daftarTombol.length) return;

  for (let i = 0; i < daftarTombol.length; i++) {
    daftarTombol[i].addEventListener('click', function () {
      const kategori = this.getAttribute('data-filter') || 'Semua';

      // Perbarui tampilan tombol aktif secara solid
      for (let j = 0; j < daftarTombol.length; j++) {
        daftarTombol[j].classList.remove('bg-biruMuda', 'text-hitam');
        daftarTombol[j].classList.add('bg-biruTua', 'text-putih', 'hover:bg-biruTuaHover');
      }
      this.classList.remove('bg-biruTua', 'text-putih', 'hover:bg-biruTuaHover');
      this.classList.add('bg-biruMuda', 'text-hitam');

      renderProyek(kategori);
    });
  }
}

// -------------------- MODAL DETAIL PROYEK --------------------

function cariProyekById(id) {
  for (let i = 0; i < DATA_PROYEK.length; i++) {
    if (DATA_PROYEK[i].id === id) {
      return DATA_PROYEK[i];
    }
  }
  return null;
}

function bukaModalProyek(id) {
  const proyek = cariProyekById(id);
  const modal = document.getElementById('project-modal');
  if (!proyek || !modal) return;

  document.getElementById('modal-category').textContent = proyek.kategori + ' • ' + proyek.tahun;
  document.getElementById('modal-title').textContent = proyek.judul;
  document.getElementById('modal-description').textContent = proyek.deskripsi;
  document.getElementById('modal-demo-link').href = proyek.demoUrl;
  document.getElementById('modal-repo-link').href = proyek.repoUrl;

  const tagsContainer = document.getElementById('modal-tags');
  tagsContainer.innerHTML = '';
  for (let i = 0; i < proyek.teknologi.length; i++) {
    const tag = buatElemen(
      'span',
      'px-3 py-1 rounded-lg bg-biruTua text-biruMuda text-xs font-mono font-semibold',
      proyek.teknologi[i]
    );
    tagsContainer.appendChild(tag);
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}

function tutupModalProyek() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');
}

function inisialisasiModalProyek() {
  const modal = document.getElementById('project-modal');
  const tombolTutup = document.getElementById('btn-close-modal');
  if (!modal || !tombolTutup) return;

  tombolTutup.addEventListener('click', tutupModalProyek);

  // Tutup modal ketika klik area luar kartu
  modal.addEventListener('click', function (event) {
    if (event.target === modal) {
      tutupModalProyek();
    }
  });

  // Tutup modal dengan tombol Escape
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      tutupModalProyek();
    }
  });
}

// -------------------- RENDER PENGALAMAN --------------------

function renderPengalaman() {
  const container = document.getElementById('experience-container');
  if (!container) return;

  container.innerHTML = '';

  for (let i = 0; i < DATA_PENGALAMAN.length; i++) {
    const item = DATA_PENGALAMAN[i];

    const baris = buatElemen(
      'article',
      'p-6 rounded-2xl bg-hitamKartu border-l-4 border-biruMuda border-t border-r border-b border-t-biruTua border-r-biruTua border-b-biruTua grid grid-cols-1 md:grid-cols-12 gap-4 items-start'
    );

    const kolomWaktu = buatElemen('div', 'md:col-span-3');
    const periode = buatElemen(
      'span',
      'inline-block px-3 py-1 rounded-md bg-biruTua text-biruMuda font-mono text-xs font-semibold',
      item.periode
    );
    kolomWaktu.appendChild(periode);

    const kolomDetail = buatElemen('div', 'md:col-span-9 space-y-1.5');
    const peran = buatElemen('h3', 'text-lg font-bold text-putih', item.peran);
    const instansi = buatElemen('p', 'text-sm font-semibold text-biruMuda', item.instansi);
    const deskripsi = buatElemen('p', 'text-sm text-abuTeks leading-relaxed pt-1', item.deskripsi);

    kolomDetail.appendChild(peran);
    kolomDetail.appendChild(instansi);
    kolomDetail.appendChild(deskripsi);

    baris.appendChild(kolomWaktu);
    baris.appendChild(kolomDetail);
    container.appendChild(baris);
  }
}

// -------------------- NAVIGASI MOBILE --------------------

function inisialisasiMenuMobile() {
  const tombolMenu = document.getElementById('btn-mobile-menu');
  const panelMenu = document.getElementById('mobile-menu');
  const ikonBuka = document.getElementById('icon-menu-open');
  const ikonTutup = document.getElementById('icon-menu-close');
  const tautanMobile = document.querySelectorAll('.mobile-nav-link');

  if (!tombolMenu || !panelMenu) return;

  function aturStatusMenu(terbuka) {
    if (terbuka) {
      panelMenu.classList.remove('hidden');
      ikonBuka.classList.add('hidden');
      ikonTutup.classList.remove('hidden');
      tombolMenu.setAttribute('aria-expanded', 'true');
    } else {
      panelMenu.classList.add('hidden');
      ikonBuka.classList.remove('hidden');
      ikonTutup.classList.add('hidden');
      tombolMenu.setAttribute('aria-expanded', 'false');
    }
  }

  tombolMenu.addEventListener('click', function () {
    const sedangTerbuka = !panelMenu.classList.contains('hidden');
    aturStatusMenu(!sedangTerbuka);
  });

  // Tutup otomatis setelah tautan menu mobile diklik
  for (let i = 0; i < tautanMobile.length; i++) {
    tautanMobile[i].addEventListener('click', function () {
      aturStatusMenu(false);
    });
  }
}

// -------------------- FORM KONTAK & SALIN EMAIL --------------------

const EMAILJS_PUBLIC_KEY = 'Wv60D0sI78NjY7rpa'
const EMAILJS_SERVICE_ID = 'service_7vsn6w2';
const EMAILJS_TEMPLATE_ID = 'template_huc3jae'

function validasiEmailSederhana(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function tampilkanStatusForm(teks, berhasil) {
  const statusEl = document.getElementById('form-status');
  if (!statusEl) return;

  statusEl.textContent = teks;
  statusEl.classList.remove('hidden', 'text-red-400', 'text-emerald-400');
  statusEl.classList.add(berhasil ? 'text-emerald-400' : 'text-red-400');
}

function inisialisasiFormKontak() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const name = document.getElementById('input-name').value.trim();
    const email = document.getElementById('input-email').value.trim();
    const subject = document.getElementById('input-subject').value.trim();
    const message = document.getElementById('input-message').value.trim();
    const tombolKirim = form.querySelector('button[type="submit"]');

    if (!name || !email || !subject || !message) {
      tampilkanStatusForm('Mohon lengkapi semua kolom sebelum mengirim.', false);
      return;
    }

    if (!validasiEmailSederhana(email)) {
      tampilkanStatusForm('Format alamat email tidak valid.', false);
      return;
    }

    if (typeof emailjs === 'undefined') {
      tampilkanStatusForm('Layanan email belum termuat. Muat ulang halaman lalu coba lagi.', false);
      return;
    }

    if (tombolKirim) {
      tombolKirim.disabled = true;
      tombolKirim.textContent = 'Mengirim...';
    }
    tampilkanStatusForm('Mengirim pesan...', true);

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      tampilkanStatusForm('Terima kasih, ' + name + '! Pesan Anda berhasil dikirim.', true);
      form.reset();
    } catch (error) {
      console.error('EmailJS error detail:', error);
      tampilkanStatusForm('Gagal mengirim pesan. Silakan coba beberapa saat lagi.', false);
    } finally {
      if (tombolKirim) {
        tombolKirim.disabled = false;
        tombolKirim.textContent = 'Kirim Pesan';
      }
    }
  });
}

function inisialisasiSalinEmail() {
  const tombolSalin = document.getElementById('btn-copy-email');
  const teksEmail = document.getElementById('email-text');
  if (!tombolSalin || !teksEmail) return;

  tombolSalin.addEventListener('click', function () {
    const alamat = teksEmail.textContent.trim();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(alamat).then(function () {
        tombolSalin.textContent = 'Tersalin!';
        setTimeout(function () {
          tombolSalin.textContent = 'Salin';
        }, 2000);
      });
    } else {
      // Fallback sederhana untuk browser lama
      const inputSementara = document.createElement('input');
      inputSementara.value = alamat;
      document.body.appendChild(inputSementara);
      inputSementara.select();
      document.execCommand('copy');
      document.body.removeChild(inputSementara);
      tombolSalin.textContent = 'Tersalin!';
      setTimeout(function () {
        tombolSalin.textContent = 'Salin';
      }, 2000);
    }
  });
}

function aturTahunFooter() {
  const tahunEl = document.getElementById('current-year');
  if (tahunEl) {
    tahunEl.textContent = String(new Date().getFullYear());
  }
}

// -------------------- INISIALISASI UTAMA --------------------

function mulaiAplikasiPortofolio() {
  aturTahunFooter();
  inisialisasiMenuMobile();
  renderKeahlian();
  renderProyek('Semua');
  inisialisasiFilterProyek();
  inisialisasiModalProyek();
  renderPengalaman();
  inisialisasiFormKontak();
  inisialisasiSalinEmail();
}

document.addEventListener('DOMContentLoaded', mulaiAplikasiPortofolio);
