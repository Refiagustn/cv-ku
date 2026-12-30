/* ===================================================
   REFI AGUSTIAN MUHAMMAD — Portfolio CV
   JavaScript: Bilingual i18n, Interactions & Effects
   =================================================== */

'use strict';

// =====================================================
// 1. BILINGUAL TRANSLATIONS (ID / EN)
// =====================================================
const translations = {
  id: {
    pageTitle: 'Refi Agustian Muhammad | Portfolio & CV',
    typedPhrases: [
      'Mahasiswa Telekomunikasi Digital',
      'Pengembang IoT',
      'Mobile Developer',
      'Antusias TinyML',
      'Tech Explorer'
    ],
    'nav.about': 'Tentang',
    'nav.skills': 'Keahlian',
    'nav.projects': 'Proyek',
    'nav.experience': 'Pengalaman',
    'nav.certifications': 'Sertifikasi',
    'nav.contact': 'Kontak',

    'hero.badge': 'Terbuka untuk Peluang',
    'hero.taglinePrefix': 'Saya seorang ',
    'hero.sub': 'D4 Jaringan Telekomunikasi Digital @ <span class="highlight">Polinema</span> · Membangun sistem cerdas di titik temu <span class="highlight">IoT</span> &amp; <span class="highlight">AI</span>',
    'hero.downloadBtn': 'Unduh CV',
    resumeFile: 'CV_Refi_Agustian_Muhammad_ID.pdf',
    toastDownload: '📄 Mengunduh CV ATS (PDF)...',
    'hero.scrollHint': 'Gulir untuk menjelajahi',

    'about.tag': 'Profil Singkat',
    'about.title': 'Tentang <span class="accent">Saya</span>',
    'about.lead': 'Saya adalah mahasiswa <strong>D4 Jaringan Telekomunikasi Digital</strong> di <strong>Politeknik Negeri Malang (Polinema)</strong> dengan passion yang kuat di bidang Artificial Intelligence of Things (AIoT).',
    'about.body1': 'Fokus utama saya terletak pada pengembangan solusi <strong>mobile development</strong> berbasis Kotlin &amp; Jetpack Compose, serta implementasi <strong>machine learning di edge devices</strong> menggunakan TinyML dan TensorFlow Lite. Saya percaya bahwa kecerdasan buatan tidak harus berjalan di cloud — ia bisa hidup di perangkat kecil di lapangan.',
    'about.body2': 'Saat ini saya sedang menjalankan program <strong>magang di Dinas Komunikasi dan Informatika (Diskominfo) Kabupaten Lamongan</strong>, memperdalam pemahaman saya tentang infrastruktur digital pemerintahan dan transformasi digital.',
    'about.statProjects': 'Proyek',
    'about.statExperiences': 'Pengalaman',
    'about.statCertifications': 'Sertifikasi',
    'about.info.institutionLabel': 'Institusi',
    'about.info.programLabel': 'Program Studi',
    'about.info.programValue': 'D4 Jaringan Telekomunikasi Digital',
    'about.info.locationLabel': 'Lokasi',
    'about.info.currentLabel': 'Aktivitas Saat Ini',
    'about.info.currentValue': 'Magang @ Diskominfo Lamongan',
    'about.info.focusLabel': 'Fokus Bidang',

    'skills.tag': 'Teknologi yang Dipakai',
    'skills.title': 'Tech <span class="accent">Stack</span>',
    'skills.cat.software': 'Perangkat Lunak & Mobile',
    'skills.cat.hardware': 'Perangkat Keras & IoT',
    'skills.cat.ml': 'Machine Learning',
    'skills.cat.tools': 'Tools & DevOps',

    'projects.tag': 'Karya Pilihan',
    'projects.title': 'Portofolio <span class="accent">Proyek</span>',
    'proj.viewCode': 'Lihat Kode',

    'proj.aiot.title': 'Klasifikasi Kualitas Air Berbasis AIoT',
    'proj.aiot.desc': 'Sistem klasifikasi kualitas air kolam ikan air tawar berbasis <strong>TinyML</strong> yang diimplementasikan langsung pada mikrokontroler <strong>ESP32</strong>. Model machine learning berjalan sepenuhnya di edge tanpa memerlukan koneksi cloud, memungkinkan deteksi real-time dengan konsumsi daya minimal.',
    'proj.aiot.metric': 'Inferensi Edge · ESP32 Offline',

    'proj.phone.title': 'Prediksi Harga Smartphone Bekas',
    'proj.phone.desc': 'Aplikasi mobile Android yang mengintegrasikan model <strong>machine learning</strong> untuk memprediksi harga pasar smartphone bekas secara akurat. Dibangun menggunakan <strong>Kotlin</strong> dan <strong>Jetpack Compose</strong> dengan antarmuka yang intuitif, membantu pengguna dalam keputusan jual-beli.',
    'proj.phone.metric': 'ML On-Device · Jetpack Compose',

    'proj.sikum.title': 'SI-KUM / SILADIKUM — Sistem Produk Hukum',
    'proj.sikum.desc': 'Aplikasi web layanan pengajuan dan disposisi produk hukum berbasis <strong>Laravel 13</strong> untuk <strong>Bagian Hukum Setda Kabupaten Lamongan</strong>. Dilengkapi pelacakan 7 tahap SOP &amp; SLA otomatis, asisten analisis draf berbasis <strong>Google Gemini AI</strong>, serta verifikasi keaslian SK publik menggunakan hash <strong>SHA-256</strong>.',
    'proj.sikum.metric': '7 Tahap SOP · Gemini AI · Verifikasi SHA-256',

    'exp.tag': 'Perjalanan Saya',
    'exp.title': 'Pengalaman &amp; <span class="accent">Wirausaha</span>',
    'exp.type.internship': 'Magang',
    'exp.type.entrepreneur': 'Wirausaha',

    'exp.diskominfo.role': 'Magang IT & Infrastruktur Digital',
    'exp.diskominfo.period': '2026 – Sekarang',
    'exp.diskominfo.desc': 'Menjalankan program magang di Dinas Komunikasi dan Informatika Kabupaten Lamongan. Berkontribusi dalam mendukung pengelolaan <strong>infrastruktur digital pemerintahan</strong>, pemeliharaan jaringan telekomunikasi, serta inisiatif <strong>transformasi digital</strong> layanan publik.',
    'exp.diskominfo.h1': 'Dukungan Infrastruktur Digital Pemerintahan',
    'exp.diskominfo.h2': 'Pemeliharaan Jaringan Telekomunikasi',
    'exp.diskominfo.h3': 'Dukungan Transformasi Digital Layanan Publik',

    'exp.sambal.role': 'Co-Founder & Manajer Operasional',
    'exp.sambal.period': '2024 – Sekarang',
    'exp.sambal.desc': 'Membangun dan mengelola bisnis sambal rumahan dari nol. Bertanggung jawab atas seluruh rantai produksi mulai dari <strong>pemilihan bahan baku</strong> berkualitas, proses pengolahan, <strong>packaging</strong> yang menarik, hingga strategi distribusi dan penjualan ke pasar. Mengembangkan brand awareness lokal dan memperluas jaringan pelanggan secara organik.',
    'exp.sambal.h1': 'Manajemen Rantai Pasok',
    'exp.sambal.h2': 'Pengembangan Produk & Branding',
    'exp.sambal.h3': 'Strategi Penjualan & Ekspansi Pasar',

    'exp.bomthing.role': 'Co-Founder & Strategis Bisnis',
    'exp.bomthing.period': '2024 – Sekarang',
    'exp.bomthing.desc': 'Berkolaborasi dalam tim untuk membangun brand <strong>donat premium</strong> dari awal. Terlibat dalam pengambilan keputusan strategis terkait pengembangan produk, identitas merek, serta koordinasi operasional tim. Membuktikan kemampuan manajemen kolaboratif dalam membangun bisnis kuliner yang kompetitif.',
    'exp.bomthing.h1': 'Kolaborasi & Kepemimpinan Tim',
    'exp.bomthing.h2': 'Pengembangan Identitas Merek',
    'exp.bomthing.h3': 'Strategi & Perencanaan Bisnis',

    'cert.tag': 'Kredensial',
    'cert.title': 'Sertifi<span class="accent">kasi</span>',
    'cert.ic3.issuer': 'Certiport / IC3 · Sertifikasi Internasional',
    'cert.ic3.period': '2025 · Terverifikasi',
    'cert.ic3.desc': 'Sertifikasi literasi digital internasional yang diakui secara global, mencakup kompetensi computing fundamentals, key applications, dan living online. Membuktikan kecakapan digital yang terstandarisasi secara internasional.',
    'cert.wireshark.issuer': 'Udemy · David Bombal & Chris Greer',
    'cert.wireshark.period': '12 Nov 2024 · 7 Jam · ID: UC-2b5d8369-718c-4a86-b88b-7bc567d66ff3',
    'cert.wireshark.desc': 'Kursus praktik langsung analisis paket jaringan menggunakan Wireshark, mencakup inspeksi lalu lintas TCP/IP, troubleshooting jaringan, serta analisis performa protokol komunikasi.',
    'cert.verify': 'Lihat Sertifikat',
    'cert.mun.issuer': 'Economics Faculty English Club (EFEC) · FEB Universitas Riau',
    'cert.mun.period': 'Sep 2024 · Peserta · No: 034/SRTF/F2/COE-WEBINARMUN/EFECFEB-UNRI/KE/IX/2024',
    'cert.mun.desc': 'Berpartisipasi dalam webinar Model United Nations (MUN) bertema "Winning Committee: Strategies for Success in MUN" oleh Economics Faculty English Club (EFEC) FEB Universitas Riau, mengasah komunikasi bahasa Inggris, public speaking, dan strategi diplomasi forum.',

    'contact.tag': 'Hubungi Saya',
    'contact.title': 'Mari <span class="accent">Terhubung</span>',
    'contact.subtitle': 'Ada proyek menarik? Mari berkolaborasi — saya selalu terbuka untuk kesempatan baru.',
    'contact.emailLabel': 'Email',
    'contact.locationLabel': 'Lokasi',
    'contact.form.firstName': 'Nama Depan',
    'contact.form.firstNamePh': 'Budi',
    'contact.form.lastName': 'Nama Belakang',
    'contact.form.lastNamePh': 'Santoso',
    'contact.form.email': 'Alamat Email',
    'contact.form.emailPh': 'budi@example.com',
    'contact.form.subject': 'Subjek',
    'contact.form.subjectPh': 'Kolaborasi Proyek',
    'contact.form.message': 'Pesan',
    'contact.form.messagePh': 'Ceritakan tentang proyek atau kebutuhan Anda...',
    'contact.form.submit': 'Kirim Pesan',
    'contact.form.sending': 'Mengirim...',

    'footer.tagline': 'Mahasiswa Jaringan Telekomunikasi Digital<br/>IoT &amp; Mobile Developer · Lamongan, Jawa Timur',
    'footer.copy': '© 2026 Refi Agustian Muhammad. Dibuat dengan ❤️ &amp; kode.',

    toastSuccess: '✅ Pesan berhasil terkirim! Saya akan segera membalas.',
    toastMailto: '📧 Membuka aplikasi email Anda untuk mengirim pesan.',
    toastError: '❌ Terjadi kesalahan. Silakan coba lagi.',
    toastPrint: '📄 Membuka dialog cetak / Simpan sebagai PDF...'
  },

  en: {
    pageTitle: 'Refi Agustian Muhammad | Portfolio & CV',
    typedPhrases: [
      'Telecommunication Engineer',
      'IoT Developer',
      'Mobile Developer',
      'TinyML Enthusiast',
      'Tech Explorer'
    ],
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.certifications': 'Certifications',
    'nav.contact': 'Contact',

    'hero.badge': 'Available for Opportunities',
    'hero.taglinePrefix': "I'm a ",
    'hero.sub': 'B.A.Sc. in Digital Telecommunication Networks @ <span class="highlight">Polinema</span> · Building intelligent systems at the intersection of <span class="highlight">IoT</span> &amp; <span class="highlight">AI</span>',
    'hero.downloadBtn': 'Download Resume',
    resumeFile: 'CV_Refi_Agustian_Muhammad_EN.pdf',
    toastDownload: '📄 Downloading ATS Resume (PDF)...',
    'hero.scrollHint': 'Scroll to explore',

    'about.tag': 'Who I Am',
    'about.title': 'About <span class="accent">Me</span>',
    'about.lead': 'I am a <strong>Digital Telecommunication Networks</strong> (D4) student at <strong>State Polytechnic of Malang (Polinema)</strong> with a strong passion for Artificial Intelligence of Things (AIoT).',
    'about.body1': 'My main focus lies in building <strong>mobile development</strong> solutions with Kotlin &amp; Jetpack Compose, as well as deploying <strong>machine learning on edge devices</strong> using TinyML and TensorFlow Lite. I believe AI does not have to live in the cloud — it can run directly on compact field devices.',
    'about.body2': 'I am currently completing an <strong>internship at the Department of Communication and Informatics (Diskominfo) of Lamongan Regency</strong>, deepening my experience in government digital infrastructure and digital transformation.',
    'about.statProjects': 'Projects',
    'about.statExperiences': 'Experiences',
    'about.statCertifications': 'Certifications',
    'about.info.institutionLabel': 'Institution',
    'about.info.programLabel': 'Program',
    'about.info.programValue': 'D4 Digital Telecommunication Networks',
    'about.info.locationLabel': 'Location',
    'about.info.currentLabel': 'Currently',
    'about.info.currentValue': 'Intern @ Diskominfo Lamongan',
    'about.info.focusLabel': 'Focus Area',

    'skills.tag': 'What I Use',
    'skills.title': 'Tech <span class="accent">Stack</span>',
    'skills.cat.software': 'Software & Mobile',
    'skills.cat.hardware': 'Hardware & IoT',
    'skills.cat.ml': 'Machine Learning',
    'skills.cat.tools': 'Tools & DevOps',

    'projects.tag': "What I've Built",
    'projects.title': 'Projects <span class="accent">Portfolio</span>',
    'proj.viewCode': 'View Code',

    'proj.aiot.title': 'AIoT Water Quality Classification',
    'proj.aiot.desc': 'A freshwater fishpond water quality classification system powered by <strong>TinyML</strong> running directly on an <strong>ESP32</strong> microcontroller. The ML model executes entirely at the edge without cloud connectivity, enabling real-time detection with minimal power consumption.',
    'proj.aiot.metric': 'Edge Inference · Offline ESP32',

    'proj.phone.title': 'Used Smartphone Price Prediction',
    'proj.phone.desc': 'An Android mobile app integrating a <strong>machine learning</strong> model to accurately predict used smartphone market prices. Built with <strong>Kotlin</strong> and <strong>Jetpack Compose</strong> with an intuitive interface to help users make smarter buying and selling decisions.',
    'proj.phone.metric': 'On-Device ML · Jetpack Compose',

    'proj.sikum.title': 'SI-KUM / SILADIKUM — Digital Legal Product System',
    'proj.sikum.desc': 'A <strong>Laravel 13</strong> web platform for submitting and tracking regional legal product workflows for the <strong>Legal Division of Lamongan Regency</strong>. Features 7-stage SOP &amp; automated working-day SLA tracking, a <strong>Google Gemini AI</strong> draft feasibility assistant, and public decree verification via <strong>SHA-256</strong> hashing.',
    'proj.sikum.metric': '7-Stage SOP · Gemini AI · SHA-256 Verification',

    'exp.tag': 'My Journey',
    'exp.title': 'Experience &amp; <span class="accent">Entrepreneurship</span>',
    'exp.type.internship': 'Internship',
    'exp.type.entrepreneur': 'Entrepreneurship',

    'exp.diskominfo.role': 'IT & Digital Infrastructure Intern',
    'exp.diskominfo.period': '2026 – Present',
    'exp.diskominfo.desc': 'Completing an internship at the Department of Communication and Informatics (Diskominfo) of Lamongan Regency. Contributing to <strong>government digital infrastructure</strong> support, telecommunication network maintenance, and public service <strong>digital transformation</strong> initiatives.',
    'exp.diskominfo.h1': 'Government Digital Infrastructure Support',
    'exp.diskominfo.h2': 'Telecommunication Network Maintenance',
    'exp.diskominfo.h3': 'Public Service Digital Transformation Support',

    'exp.sambal.role': 'Co-Founder & Operations Manager',
    'exp.sambal.period': '2024 – Present',
    'exp.sambal.desc': 'Built and managed a homemade chili sauce business from scratch. Oversaw the full production pipeline from quality <strong>raw material sourcing</strong>, processing, and attractive <strong>packaging</strong> to distribution and sales strategy, growing local brand awareness and organic customer reach.',
    'exp.sambal.h1': 'Supply Chain Management',
    'exp.sambal.h2': 'Product Development & Branding',
    'exp.sambal.h3': 'Sales Strategy & Market Expansion',

    'exp.bomthing.role': 'Co-Founder & Business Strategist',
    'exp.bomthing.period': '2024 – Present',
    'exp.bomthing.desc': 'Collaborated in a team to build a <strong>premium donut</strong> brand from the ground up. Involved in strategic decisions on product development, brand identity, and team operational coordination, demonstrating collaborative management in a competitive culinary market.',
    'exp.bomthing.h1': 'Team Collaboration & Leadership',
    'exp.bomthing.h2': 'Brand Identity Development',
    'exp.bomthing.h3': 'Business Strategy & Planning',

    'cert.tag': 'Credentials',
    'cert.title': 'Certifi<span class="accent">cations</span>',
    'cert.ic3.issuer': 'Certiport / IC3 · International Certification',
    'cert.ic3.period': '2025 · Verified',
    'cert.ic3.desc': 'Globally recognized international digital literacy certification covering computing fundamentals, key applications, and living online — validating standardized digital proficiency.',
    'cert.wireshark.issuer': 'Udemy · David Bombal & Chris Greer',
    'cert.wireshark.period': 'Nov 12, 2024 · 7 Hours · ID: UC-2b5d8369-718c-4a86-b88b-7bc567d66ff3',
    'cert.wireshark.desc': 'Hands-on network packet analysis course using Wireshark, covering TCP/IP traffic inspection, network troubleshooting, and communication protocol performance analysis.',
    'cert.verify': 'Verify Certificate',
    'cert.mun.issuer': 'Economics Faculty English Club (EFEC) · Faculty of Economics & Business, University of Riau',
    'cert.mun.period': 'Sep 2024 · Participant · No: 034/SRTF/F2/COE-WEBINARMUN/EFECFEB-UNRI/KE/IX/2024',
    'cert.mun.desc': 'Participated in the Model United Nations (MUN) webinar "Winning Committee: Strategies for Success in MUN" hosted by the Economics Faculty English Club (EFEC) at the University of Riau, strengthening English communication, public speaking, and diplomatic strategy skills.',

    'contact.tag': 'Get In Touch',
    'contact.title': "Let's <span class=\"accent\">Connect</span>",
    'contact.subtitle': "Have an interesting project? Let's collaborate — I'm always open to new opportunities.",
    'contact.emailLabel': 'Email',
    'contact.locationLabel': 'Location',
    'contact.form.firstName': 'First Name',
    'contact.form.firstNamePh': 'John',
    'contact.form.lastName': 'Last Name',
    'contact.form.lastNamePh': 'Doe',
    'contact.form.email': 'Email Address',
    'contact.form.emailPh': 'john@example.com',
    'contact.form.subject': 'Subject',
    'contact.form.subjectPh': 'Project Collaboration',
    'contact.form.message': 'Message',
    'contact.form.messagePh': 'Tell me about your project or opportunity...',
    'contact.form.submit': 'Send Message',
    'contact.form.sending': 'Sending...',

    'footer.tagline': 'Telecommunication Engineering Student<br/>IoT &amp; Mobile Developer · Lamongan, East Java',
    'footer.copy': '© 2026 Refi Agustian Muhammad. Crafted with ❤️ &amp; code.',

    toastSuccess: "✅ Message sent! I'll get back to you soon.",
    toastMailto: '📧 Opening your email app to send the message.',
    toastError: '❌ Something went wrong. Please try again.',
    toastPrint: '📄 Opening Print / Save as PDF dialog...'
  }
};

let currentLang = localStorage.getItem('cv_lang');
if (currentLang !== 'id' && currentLang !== 'en') {
  currentLang = 'id';
}

// =====================================================
// 2. TYPED TEXT ANIMATION (HERO TAGLINE)
// =====================================================
const typedEl = document.getElementById('typedText');
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingTimeout;

function typeEffect() {
  const phrases = translations[currentLang].typedPhrases;
  const currentPhrase = phrases[phraseIdx % phrases.length];

  if (isDeleting) {
    charIdx--;
  } else {
    charIdx++;
  }

  if (typedEl) {
    typedEl.textContent = currentPhrase.substring(0, charIdx);
  }

  let delay = isDeleting ? 50 : 90;

  if (!isDeleting && charIdx === currentPhrase.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }

  typingTimeout = setTimeout(typeEffect, delay);
}

function restartTyping() {
  clearTimeout(typingTimeout);
  phraseIdx = 0;
  charIdx = 0;
  isDeleting = false;
  if (typedEl) typedEl.textContent = '';
  typingTimeout = setTimeout(typeEffect, 300);
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('cv_lang', lang);
  document.documentElement.lang = lang;
  document.title = translations[lang].pageTitle;

  const dict = translations[lang];

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  const downloadLink = document.getElementById('downloadBtn');
  if (downloadLink && dict.resumeFile) {
    downloadLink.setAttribute('href', dict.resumeFile);
    downloadLink.setAttribute('download', dict.resumeFile);
  }

  restartTyping();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    if (lang && lang !== currentLang) {
      setLanguage(lang);
    }
  });
});

// Initialize language on load
setLanguage(currentLang);

// =====================================================
// 3. CURSOR GLOW EFFECT
// =====================================================
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  if (cursorGlow) {
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

// =====================================================
// 4. NAVBAR — SCROLL & MOBILE TOGGLE
// =====================================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle?.classList.remove('open');
    navLinks?.classList.remove('open');
  });
});

// =====================================================
// 5. ACTIVE NAV LINK (INTERSECTION OBSERVER)
// =====================================================
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link[data-section]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinkEls.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

sections.forEach(s => sectionObserver.observe(s));

// =====================================================
// 6. REVEAL ON SCROLL (INTERSECTION OBSERVER)
// =====================================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement?.querySelectorAll('.reveal');
      let delay = 0;
      if (siblings) {
        const siblingsArr = Array.from(siblings);
        const idx = siblingsArr.indexOf(entry.target);
        delay = Math.min(idx * 120, 400);
      }
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// =====================================================
// 7. COUNTER ANIMATION (ABOUT STATS)
// =====================================================
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  };
  requestAnimationFrame(step);
}

const counterEls = document.querySelectorAll('.stat-number[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.target, 10);
      animateCounter(entry.target, target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counterEls.forEach(el => counterObserver.observe(el));

// =====================================================
// 8. FLOATING PARTICLES (HERO)
// =====================================================
const heroParticles = document.getElementById('heroParticles');

function createParticle() {
  if (!heroParticles) return;
  const particle = document.createElement('div');
  particle.classList.add('particle');

  const size = Math.random() * 4 + 2;
  const xPos = Math.random() * 100;
  const duration = Math.random() * 15 + 10;
  const delay = Math.random() * 5;

  const colors = [
    'rgba(124, 58, 237, 0.6)',
    'rgba(6, 214, 160, 0.5)',
    'rgba(59, 130, 246, 0.5)',
    'rgba(245, 158, 11, 0.4)',
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];

  particle.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${xPos}%;
    background: ${color};
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    box-shadow: 0 0 ${size * 2}px ${color};
  `;

  heroParticles.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, (duration + delay) * 1000);
}

setInterval(createParticle, 600);
for (let i = 0; i < 15; i++) {
  setTimeout(createParticle, i * 300);
}

// =====================================================
// 9. SMOOTH SCROLL & PROJECT INQUIRY LINKS
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#' || href === '#resume') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

document.querySelectorAll('[data-inquiry]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const inquiryTitle = link.getAttribute('data-inquiry') || '';
    const contactSection = document.getElementById('contact');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (subjectInput) {
      subjectInput.value = inquiryTitle;
    }
    if (messageInput) {
      setTimeout(() => messageInput.focus({ preventScroll: true }), 450);
    }
  });
});

// =====================================================
// 10. CONTACT FORM SUBMISSION (FORMSPREE / MAILTO)
// =====================================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

function renderSubmitButtonIdle() {
  if (!submitBtn) return;
  submitBtn.disabled = false;
  submitBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
    <span data-i18n="contact.form.submit">${translations[currentLang]['contact.form.submit']}</span>
  `;
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formAction = contactForm.getAttribute('action');
    const isFormspree = formAction && formAction.includes('formspree.io') && !formAction.includes('YOUR_FORM_ID');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite">
          <path d="M21 12a9 9 0 11-6.219-8.56"/>
        </svg>
        <span>${translations[currentLang]['contact.form.sending']}</span>
      `;
    }

    if (isFormspree) {
      try {
        const formData = new FormData(contactForm);
        const response = await fetch(formAction, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          showToast(translations[currentLang].toastSuccess, 'success');
          contactForm.reset();
        } else {
          showToast(translations[currentLang].toastError, 'error');
        }
      } catch (err) {
        showToast(translations[currentLang].toastError, 'error');
      }
    } else {
      const firstName = (document.getElementById('firstName')?.value || '').trim();
      const lastName = (document.getElementById('lastName')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const subject = (document.getElementById('subject')?.value || 'Portfolio Inquiry').trim();
      const message = (document.getElementById('message')?.value || '').trim();

      const fullName = `${firstName} ${lastName}`.trim();
      const bodyLines = [
        `Name: ${fullName}`,
        `Email: ${email}`,
        '',
        message
      ];
      const mailtoUrl = `mailto:refiagustian767@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      window.location.href = mailtoUrl;
      showToast(translations[currentLang].toastMailto, 'success');
      contactForm.reset();
    }

    renderSubmitButtonIdle();
  });
}

function showToast(message, type = 'success') {
  const toast = createToast(message, type);
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}

function createToast(message, type) {
  const toast = document.createElement('div');
  const isSuccess = type === 'success';
  const isInfo = type === 'info';
  const bg = isInfo ? 'rgba(124, 58, 237, 0.14)' : (isSuccess ? 'rgba(6, 214, 160, 0.12)' : 'rgba(239, 68, 68, 0.12)');
  const border = isInfo ? 'rgba(124, 58, 237, 0.45)' : (isSuccess ? 'rgba(6, 214, 160, 0.4)' : 'rgba(239, 68, 68, 0.4)');
  const color = isInfo ? '#c4b5fd' : (isSuccess ? '#06d6a0' : '#f87171');

  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    right: 32px;
    z-index: 9999;
    background: ${bg};
    border: 1px solid ${border};
    color: ${color};
    padding: 16px 24px;
    border-radius: 14px;
    font-size: 0.9rem;
    font-weight: 500;
    backdrop-filter: blur(12px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    animation: toastIn 0.4s cubic-bezier(0.4,0,0.2,1);
    max-width: 360px;
  `;
  toast.textContent = message;
  return toast;
}

const toastStyle = document.createElement('style');
toastStyle.textContent = `
  @keyframes toastIn {
    from { opacity: 0; transform: translateY(20px) scale(0.95); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(toastStyle);

// =====================================================
// 11. DOWNLOAD RESUME BUTTON (DIRECT ATS PDF DOWNLOAD)
// =====================================================
const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    showToast(translations[currentLang].toastDownload, 'info');
  });
}

// =====================================================
// 12. SKILL PILL HOVER RIPPLE
// =====================================================
document.querySelectorAll('.skill-pill').forEach(pill => {
  pill.addEventListener('mouseenter', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: rgba(124, 58, 237, 0.15);
      transform: scale(0);
      animation: pillRipple 0.5s ease-out forwards;
      pointer-events: none;
      left: ${e.clientX - rect.left - 40}px;
      top: ${e.clientY - rect.top - 40}px;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes pillRipple {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// =====================================================
// 13. PROJECT CARD MOUSE-TILT EFFECT
// =====================================================
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// =====================================================
// 14. PAGE LOAD ANIMATION
// =====================================================
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 50);
});

// =====================================================
// 15. KEYBOARD NAVIGATION
// =====================================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navToggle?.classList.remove('open');
    navLinks?.classList.remove('open');
  }
});

console.log('%c⚡ Refi Agustian Muhammad Portfolio', 'color:#7c3aed; font-size:1.2rem; font-weight:bold;');
console.log('%cBuilt with HTML5 + CSS3 + Vanilla JS', 'color:#06d6a0; font-size:0.8rem;');
