(() => {
  'use strict';

  // Tandai JS aktif agar reveal progresif tetap aman jika JS dimatikan
  document.documentElement.classList.add('js-ready');

  // -----------------------------------------------------------------------
  // 1. DATA PROYEK
  //    - images   : array 1–5 path gambar di assets/img/. Gambar pertama dipakai
  //                 untuk card proyek; semua gambar tampil sebagai stack yang bisa
  //                 diklik di preview modal "Lihat Detail". Array kosong [] = placeholder.
  //    - role, year, impact, repoUrl, repoLabel : data detail di modal.
  // -----------------------------------------------------------------------
  const PROJECTS = {
    '01': {
      index: '01',
      categoryLabel: 'Web & Full-Stack',
      title: 'Sistem Informasi HMPWK UBB (hmpwk-system)',
      description: 'Aplikasi web modular untuk digitalisasi administrasi dan publikasi Himpunan Mahasiswa Perencanaan Wilayah dan Kota Universitas Bangka Belitung dengan 4 hak akses (Non-Anggota, Anggota, Sekretaris, dan Kominfo/Pupdok). Melakukan deployment ke Linux VPS (Ubuntu 24.04) dengan Nginx, PHP 8.3-FPM, MySQL, UFW firewall, serta pengelolaan domain via SSH & cPanel.',
      tagsLabel: 'Tech Stack',
      tags: ['PHP Native', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Ubuntu 24.04', 'Nginx', 'UFW'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: ['assets/img/highlight-hmpwk.jpeg', 'assets/img/highlight-hmpwk.jpeg'],
      imageHint: 'PROJECTS[\'01\'].images (1–5 gambar), mis. assets/img/proyek-01-hmpwk.jpeg (1280×800 px)',
      repoUrl: 'https://github.com/Only-Vegy/hmpwk-system.git',
      repoLabel: 'Buka GitHub ↗'
    },
    '02': {
      index: '02',
      categoryLabel: 'Mobile & Desktop',
      title: 'Aplikasi SIPENCAK (tugasbesarkelompok7)',
      description: 'Aplikasi mobile Android untuk pencatatan administrasi KUA (data penghulu, jadwal pernikahan, dan bimbingan pranikah) yang terintegrasi dengan REST API backend.',
      tagsLabel: 'Tech Stack',
      tags: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit', 'PHP Native', 'MySQL (db_kua)'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: ['assets/img/highlight-sipencak.jpeg'],
      imageHint: 'Isi PROJECTS[\'02\'].images (1–5 gambar), mis. assets/img/proyek-02-sipencak.jpeg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Repositori / Demo]'
    },
    '03': {
      index: '03',
      categoryLabel: 'Web & Full-Stack',
      title: 'Citra Elektronik',
      description: 'Website e-commerce toko elektronik dengan katalog produk, slider promosi, fitur unggah bukti pembayaran QRIS, dan dashboard admin untuk CRUD produk serta verifikasi pesanan.',
      tagsLabel: 'Tech Stack',
      tags: ['PHP Native', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: ['assets/img/highlight-citra.jpeg'],
      imageHint: 'Isi PROJECTS[\'03\'].images (1–5 gambar), mis. assets/img/proyek-03-citra.jpeg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Repositori / Demo]'
    },
    '04': {
      index: '04',
      categoryLabel: 'Mobile & Desktop',
      title: 'Aplikasi Desktop Manajemen Pembelian & Inventaris',
      description: 'Aplikasi desktop berbasis OOP untuk pengelolaan data master (Admin, Produk/Barang, Supplier) dan transaksi pembelian, dikemas menjadi file eksekusi Windows (.exe).',
      tagsLabel: 'Tech Stack',
      tags: ['Java', 'Java Swing', 'NetBeans GUI Builder', 'MVC/DAO', 'MySQL', 'Creator Pro'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: [], // isi 1–5 path, mis. ['assets/img/proyek-04-inventaris.jpg']
      imageHint: 'Isi PROJECTS[\'04\'].images (1–5 gambar), mis. assets/img/proyek-04-inventaris.jpg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Repositori / Demo]'
    },
    '05': {
      index: '05',
      categoryLabel: 'Web & Full-Stack',
      title: 'KimiAsik',
      description: 'Website edukasi kimia interaktif berisi 5 modul materi, galeri visual 10 gambar, dan validasi form di sisi klien.',
      tagsLabel: 'Tech Stack',
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: [], // isi 1–5 path, mis. ['assets/img/proyek-05-kimiasik.jpg']
      imageHint: 'Isi PROJECTS[\'05\'].images (1–5 gambar), mis. assets/img/proyek-05-kimiasik.jpg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Demo / Repositori]'
    },
    '06': {
      index: '06',
      categoryLabel: 'UI/UX',
      title: 'Desain UI/UX — Sistem Informasi HMPWK UBB',
      description: 'Perancangan antarmuka dan alur pengguna untuk halaman publik, autentikasi, serta dashboard peran Anggota, Sekretaris, dan Kominfo agar navigasi informasi organisasi rapi dan mudah digunakan.',
      tagsLabel: 'Fokus',
      tags: ['Information Architecture', 'User Flow', 'Responsive UI Design'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: [], // isi 1–5 path, mis. ['assets/img/proyek-06-uiux-hmpwk.jpg']
      imageHint: 'Isi PROJECTS[\'06\'].images (1–5 gambar), mis. assets/img/proyek-06-uiux-hmpwk.jpg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Prototipe Figma]'
    },
    '07': {
      index: '07',
      categoryLabel: 'UI/UX',
      title: 'Desain UI/UX — MyGriya (Web Kos)',
      description: 'Perancangan pengalaman pengguna platform pencarian dan manajemen kos (MyGriya), berfokus pada kemudahan eksplorasi kamar, kejelasan informasi fasilitas dan harga, serta alur pemesanan yang intuitif.',
      tagsLabel: 'Fokus',
      tags: ['User Experience', 'Wireframing', 'UI Design'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: [], // isi 1–5 path, mis. ['assets/img/proyek-07-mygriya.jpg']
      imageHint: 'Isi PROJECTS[\'07\'].images (1–5 gambar), mis. assets/img/proyek-07-mygriya.jpg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Prototipe Figma]'
    },
    '08': {
      index: '08',
      categoryLabel: 'QC / Testing',
      title: 'Software Testing & Quality Control (QC) — hmpwk-system',
      description: 'Pelaksanaan pengujian fungsional menggunakan metode Black-Box Testing pada keempat level pengguna serta validasi kesesuaian fitur terhadap kebutuhan organisasi melalui User Acceptance Testing (UAT).',
      tagsLabel: 'Metode',
      tags: ['Black-Box Testing', 'User Acceptance Testing (UAT)'],
      role: '[GANTI: Peran Anda]',
      year: '[GANTI: Tahun]',
      impact: '[GANTI: Hasil / Dampak]',
      images: [], // isi 1–5 path, mis. ['assets/img/proyek-08-qc-hmpwk.jpg']
      imageHint: 'Isi PROJECTS[\'08\'].images (1–5 gambar), mis. assets/img/proyek-08-qc-hmpwk.jpg (1280×800 px)',
      repoUrl: null,
      repoLabel: '[GANTI: URL Dokumen Laporan QC]'
    }
  };

  // -----------------------------------------------------------------------
  // 1b. GAMBAR PROYEK — satu sumber dari PROJECTS[id].images (1–5 gambar)
  //     images[0] dipakai untuk cover card; semua gambar untuk stack modal detail.
  // -----------------------------------------------------------------------
  function createProjectImage(data, src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Pratinjau proyek ${data.title}`;
    img.decoding = 'async';
    return img;
  }

  document.querySelectorAll('.project-card[data-project-id]').forEach((card) => {
    const data = PROJECTS[card.dataset.projectId];
    const frame = card.querySelector('.mockup-frame');
    const cover = data && Array.isArray(data.images) ? data.images[0] : null;
    if (!cover || !frame) return;

    const img = createProjectImage(data, cover);
    img.loading = 'lazy';
    // Placeholder/wireframe tetap tampil sampai gambar berhasil dimuat
    img.addEventListener('load', () => frame.classList.add('has-image'));
    img.addEventListener('error', () => img.remove());
    frame.appendChild(img);
  });

  // -----------------------------------------------------------------------
  // 2. TOAST HELPER
  // -----------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  // -----------------------------------------------------------------------
  // 3. STICKY HEADER BORDER ON SCROLL
  // -----------------------------------------------------------------------
  const header = document.getElementById('site-header');
  function updateHeaderScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  // -----------------------------------------------------------------------
  // 4. MOBILE MENU TOGGLE
  // -----------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function closeMobileMenu() {
    mobileDrawer.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && mobileDrawer.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  // -----------------------------------------------------------------------
  // 5. ACTIVE NAVIGATION LINK TRACKER (rAF-throttled scroll resolver)
  // -----------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-pill'));
  const trackedSections = ['tentang', 'keahlian', 'portofolio', 'kontak']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNav(activeId) {
    navLinks.forEach((link) => {
      if (activeId && link.getAttribute('href') === `#${activeId}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function resolveActiveNav() {
    if (!trackedSections.length) return;

    const scrollTop = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    // Bila sudah berada di paling bawah halaman, aktifkan Kontak
    if (maxScroll > 0 && scrollTop >= maxScroll - 40) {
      setActiveNav('kontak');
      return;
    }

    const headerHeight = header ? header.offsetHeight : 76;
    const triggerY = Math.min(headerHeight + 140, window.innerHeight * 0.35);

    // Urutkan sesuai posisi vertikal aktual di layar
    const sorted = trackedSections
      .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }))
      .sort((a, b) => a.top - b.top);

    // Kosongkan indikator saat masih berada di area Hero
    if (sorted[0].top > triggerY) {
      setActiveNav(null);
      return;
    }

    let currentId = sorted[0].id;
    for (const item of sorted) {
      if (item.top <= triggerY) {
        currentId = item.id;
      } else {
        break;
      }
    }
    setActiveNav(currentId);
  }

  let navRafPending = false;
  function scheduleActiveNav() {
    if (navRafPending) return;
    navRafPending = true;
    requestAnimationFrame(() => {
      navRafPending = false;
      resolveActiveNav();
    });
  }

  resolveActiveNav();
  window.addEventListener('load', resolveActiveNav);
  window.addEventListener('hashchange', scheduleActiveNav);
  window.addEventListener('scroll', scheduleActiveNav, { passive: true });
  window.addEventListener('resize', scheduleActiveNav, { passive: true });

  // -----------------------------------------------------------------------
  // 6. CATEGORY FILTER PILLS
  // -----------------------------------------------------------------------
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const projectCount = document.getElementById('project-count');
  const emptyState = document.getElementById('empty-state');
  const totalProjects = projectCards.length;

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;

      filterPills.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === pill));
      });

      let visibleCount = 0;

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.remove('is-filtering-in');

        if (match) {
          card.classList.remove('is-hidden');
          card.classList.add('is-in'); // pastikan tetap terlihat meski belum ter-observe
          // Force reflow singkat untuk transisi fade halus
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
          visibleCount += 1;
        } else {
          card.classList.add('is-hidden');
        }
      });

      projectCount.textContent = `Menampilkan ${visibleCount} dari ${totalProjects} proyek`;
      emptyState.hidden = visibleCount > 0;
    });
  });

  // -----------------------------------------------------------------------
  // 7. NATIVE <dialog> PROJECT DETAIL MODAL
  // -----------------------------------------------------------------------
  const dialog = document.getElementById('project-dialog');
  const dialogCategory = document.getElementById('dialog-category');
  const dialogIndex = document.getElementById('dialog-index');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogDesc = document.getElementById('dialog-desc');
  const dialogRole = document.getElementById('dialog-role');
  const dialogYear = document.getElementById('dialog-year');
  const dialogImpact = document.getElementById('dialog-impact');
  const dialogPreview = document.getElementById('dialog-preview');
  const dialogTagsLabel = document.getElementById('dialog-tags-label');
  const dialogTags = document.getElementById('dialog-tags');
  const dialogActionSlot = document.getElementById('dialog-action-slot');
  const dialogCloseBtn = document.getElementById('dialog-close-btn');
  const dialogDismissBtn = document.getElementById('dialog-dismiss-btn');

  let lastTriggerBtn = null;

  function renderDialogTitle(targetEl, titleText) {
    targetEl.textContent = '';
    const tokenPattern = /(\((hmpwk-system|tugasbesarkelompok7)\)|(hmpwk-system|tugasbesarkelompok7))/g;
    let lastIndex = 0;
    let match;
    while ((match = tokenPattern.exec(titleText)) !== null) {
      if (match.index > lastIndex) {
        targetEl.appendChild(document.createTextNode(titleText.slice(lastIndex, match.index)));
      }
      if (match[2]) {
        const wrap = document.createElement('span');
        wrap.style.whiteSpace = 'nowrap';
        wrap.appendChild(document.createTextNode('('));
        const codeEl = document.createElement('code');
        codeEl.textContent = match[2];
        wrap.appendChild(codeEl);
        wrap.appendChild(document.createTextNode(')'));
        targetEl.appendChild(wrap);
      } else {
        const codeEl = document.createElement('code');
        codeEl.textContent = match[3];
        targetEl.appendChild(codeEl);
      }
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < titleText.length) {
      targetEl.appendChild(document.createTextNode(titleText.slice(lastIndex)));
    }
  }

  function renderDialogPlaceholder(hintText) {
    if (!dialogPreview) return;
    dialogPreview.classList.remove('has-image');
    dialogPreview.innerHTML = '';

    const icon = document.createElement('span');
    icon.className = 'placeholder-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="m21 16-5-5-4 4-2-2-7 7"></path></svg>';

    const label = document.createElement('p');
    label.className = 'placeholder-label';
    label.textContent = '[GANTI: Screenshot Detail Proyek]';

    const hint = document.createElement('p');
    hint.className = 'placeholder-hint';
    hint.textContent = hintText;

    dialogPreview.append(icon, label, hint);
  }

  function syncDialogDeck(deck, data) {
    if (!dialogPreview || !deck.isConnected) return;

    const cards = Array.from(deck.querySelectorAll('.dialog-deck-card'));
    cards.forEach((card, i) => {
      card.dataset.pos = String(i);
    });

    if (!cards.length) {
      dialogPreview.style.removeProperty('--stack-depth');
      renderDialogPlaceholder(data.imageHint);
      return;
    }

    dialogPreview.classList.add('has-image');
    dialogPreview.style.setProperty('--stack-depth', String(cards.length - 1));
    deck.classList.toggle('is-single', cards.length < 2);
    deck.setAttribute(
      'aria-label',
      cards.length > 1
        ? `Klik untuk ganti gambar proyek (${cards.length} gambar)`
        : `Gambar proyek ${data.title}`
    );
  }

  function renderDialogPreview(data) {
    if (!dialogPreview) return;
    const images = Array.isArray(data.images) ? data.images.slice(0, 5) : [];
    dialogPreview.style.removeProperty('--stack-depth');
    if (!images.length) {
      renderDialogPlaceholder(data.imageHint);
      return;
    }

    dialogPreview.classList.remove('has-image');
    dialogPreview.innerHTML = '';

    const deck = document.createElement('button');
    deck.type = 'button';
    deck.className = 'dialog-deck';
    dialogPreview.appendChild(deck);

    images.forEach((src, index) => {
      const cardEl = document.createElement('span');
      cardEl.className = 'dialog-deck-card';
      const img = createProjectImage(data, src);
      img.alt = `Gambar ${index + 1} dari ${images.length} — ${data.title}`;
      img.addEventListener('error', () => {
        cardEl.remove();
        syncDialogDeck(deck, data);
      });
      cardEl.appendChild(img);
      deck.appendChild(cardEl);
    });

    // Klik area kartu: kartu depan pindah ke belakang, kartu belakang maju ke depan
    deck.addEventListener('click', () => {
      const cards = Array.from(deck.querySelectorAll('.dialog-deck-card'));
      if (cards.length < 2) return;
      cards.forEach((card) => {
        const pos = Number(card.dataset.pos) || 0;
        card.dataset.pos = String((pos - 1 + cards.length) % cards.length);
      });
    });

    syncDialogDeck(deck, data);
  }

  function openProjectModal(projectId, triggerBtn) {
    const data = PROJECTS[projectId];
    if (!data || !dialog) return;

    lastTriggerBtn = triggerBtn || null;

    dialogCategory.textContent = data.categoryLabel;
    dialogIndex.textContent = data.index;
    renderDialogTitle(dialogTitle, data.title);
    dialogDesc.textContent = data.description;
    dialogRole.textContent = data.role;
    dialogYear.textContent = data.year;
    dialogImpact.textContent = data.impact;
    renderDialogPreview(data);
    dialogTagsLabel.textContent = data.tagsLabel;

    dialogTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.className = 'mini-tag';
      li.textContent = tag;
      dialogTags.appendChild(li);
    });

    dialogActionSlot.innerHTML = '';
    if (data.repoUrl) {
      const link = document.createElement('a');
      link.href = data.repoUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'pill pill-dark card-btn';
      link.textContent = data.repoLabel;
      dialogActionSlot.appendChild(link);
    } else {
      const span = document.createElement('span');
      span.className = 'card-link-muted';
      span.textContent = data.repoLabel;
      dialogActionSlot.appendChild(span);
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    document.body.style.overflow = '';
    if (lastTriggerBtn) {
      lastTriggerBtn.focus();
      lastTriggerBtn = null;
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.openModal, btn);
    });
  });

  dialogCloseBtn.addEventListener('click', closeProjectModal);
  dialogDismissBtn.addEventListener('click', closeProjectModal);

  // Tutup saat klik di luar area kotak dialog (backdrop click)
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (isOutside) {
      closeProjectModal();
    }
  });

  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (lastTriggerBtn) {
      lastTriggerBtn.focus();
      lastTriggerBtn = null;
    }
  });

  // -----------------------------------------------------------------------
  // 8. COPY EMAIL BUTTON (with file:// fallback)
  // -----------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.copy || 'vegygy13@gmail.com';
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(temp);
      }

      showToast(copied ? `Disalin: ${email}` : `Silakan salin manual: ${email}`);
    });
  }

  // -----------------------------------------------------------------------
  // 9. HERO PORTRAIT DECK — klik ganti kartu depan, tilt 3D ikut kursor
  // -----------------------------------------------------------------------
  const portraitStage = document.getElementById('portrait-stage');
  const portraitDeck = document.getElementById('portrait-deck');

  if (portraitStage && portraitDeck) {
    const portraitCards = Array.from(portraitDeck.querySelectorAll('.portrait-card'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canTilt = !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function layoutPortraitDeck() {
      const active = portraitCards.filter((card) => !card.classList.contains('is-hidden'));
      active.forEach((card, i) => {
        card.dataset.pos = String(i);
      });
    }

    // Kartu yang gambarnya gagal dimuat (mis. foto ke-3 belum ada) disembunyikan
    portraitCards.forEach((card) => {
      const img = card.querySelector('img');
      if (!img) {
        card.classList.add('is-hidden');
        return;
      }
      const hideCard = () => {
        card.classList.add('is-hidden');
        layoutPortraitDeck();
      };
      img.addEventListener('error', hideCard);
      if (img.complete && img.naturalWidth === 0) hideCard();
    });
    layoutPortraitDeck();

    // Klik / Enter / Space: kartu belakang maju ke depan, kartu depan ke belakang
    portraitDeck.addEventListener('click', () => {
      const active = portraitCards.filter((card) => !card.classList.contains('is-hidden'));
      if (active.length < 2) return;
      active.forEach((card) => {
        const pos = Number(card.dataset.pos) || 0;
        card.dataset.pos = String((pos - 1 + active.length) % active.length);
      });
    });

    if (canTilt) {
      portraitStage.addEventListener('pointermove', (event) => {
        const rect = portraitStage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (event.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        portraitDeck.classList.add('is-tilting');
        portraitDeck.style.setProperty('--tilt-x', (nx * 2).toFixed(3));
        portraitDeck.style.setProperty('--tilt-y', (ny * 2).toFixed(3));
      });

      portraitStage.addEventListener('pointerleave', () => {
        portraitDeck.classList.remove('is-tilting');
        portraitDeck.style.setProperty('--tilt-x', '0');
        portraitDeck.style.setProperty('--tilt-y', '0');
      });
    }
  }

  // -----------------------------------------------------------------------
  // 10. SHOWCASE 3D COVERFLOW — highlight utama bertumpuk dalam 3D
  // -----------------------------------------------------------------------
  const showcaseCoverflow = document.getElementById('showcase-coverflow');
  const showcaseCards = Array.from(document.querySelectorAll('.showcase-card'));

  if (showcaseCoverflow && showcaseCards.length) {
    const totalSlides = showcaseCards.length;
    let activeSlide = 0;

    function setShowcaseSlide(index) {
      activeSlide = (index + totalSlides) % totalSlides;
      showcaseCards.forEach((card) => {
        const slide = Number(card.dataset.slide);
        const offset = (slide - activeSlide + totalSlides) % totalSlides;
        // 0 = depan/tengah, 1 = kartu di kanan, 2 = kartu di kiri
        const pos = offset === 0 ? 0 : offset === 1 ? 2 : 1;
        card.dataset.pos = String(pos);
        if (pos === 0) {
          card.setAttribute('aria-current', 'true');
        } else {
          card.removeAttribute('aria-current');
        }
      });
    }

    // Klik kartu samping = kartu itu maju ke tengah; klik kartu tengah = lanjut berikutnya
    showcaseCards.forEach((card) => {
      card.addEventListener('click', () => {
        const slide = Number(card.dataset.slide);
        setShowcaseSlide(slide === activeSlide ? activeSlide + 1 : slide);
      });
    });

    showcaseCoverflow.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setShowcaseSlide(activeSlide - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setShowcaseSlide(activeSlide + 1);
      }
    });

    setShowcaseSlide(0);
  }

  // -----------------------------------------------------------------------
  // 11. LIGHTWEIGHT REVEAL (Never leaves jumped-over elements hidden)
  // -----------------------------------------------------------------------
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    revealItems.forEach((el) => el.classList.add('is-in'));
  } else {
    let revealObserver = null;

    function revealVisibleAndPassed() {
      const thresholdY = window.innerHeight * 1.05;
      revealItems.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        if (el.getBoundingClientRect().top < thresholdY) {
          el.classList.add('is-in');
          if (revealObserver) revealObserver.unobserve(el);
        }
      });
    }

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -2% 0px', threshold: 0 }
      );

      revealItems.forEach((el) => revealObserver.observe(el));
    }

    let revealRafPending = false;
    function scheduleRevealCheck() {
      if (revealRafPending) return;
      revealRafPending = true;
      requestAnimationFrame(() => {
        revealRafPending = false;
        revealVisibleAndPassed();
      });
    }

    revealVisibleAndPassed();
    window.addEventListener('load', revealVisibleAndPassed);
    window.addEventListener('hashchange', scheduleRevealCheck);
    window.addEventListener('scroll', scheduleRevealCheck, { passive: true });
    window.addEventListener('resize', scheduleRevealCheck, { passive: true });
  }
})();
