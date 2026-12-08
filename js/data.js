/**
 * DATA PORTOFOLIO & RESUME — AHMAD QOTHRUL GHOITS
 * ------------------------------------------------------------
 * Seluruh data disesuaikan dengan CV, pengalaman Prakerin,
 * proyek nyata, dan 7 sertifikat resmi.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Ghoits",
    fullName: "Ahmad Qothrul Ghoits",
    role: "IT Support & Web Application",
    availability: "Siap Bekerja · Penuh Waktu (Onsite / Hybrid)",
    isAvailable: true,
    headline:
      "Menjaga perangkat kerja Windows, koneksi IP jaringan lokal (LAN), dan sistem operasional web berjalan stabil setiap hari.",
    summary:
      "Lulusan SMK Plus Pelita Nusantara (2026) dengan pengalaman Praktik Kerja Lapangan (PRAKERIN) di PT Dharma Karyatama Mulia. Terampil menangani instalasi & perbaikan driver perangkat Windows, setup serta troubleshooting printer jaringan, pengaturan IP Address pada jaringan lokal (LAN), serta membangun website responsif berbasis PHP, HTML, CSS, dan JavaScript. Disiplin, tepat waktu, cepat beradaptasi, dan terbiasa bekerja kolaboratif dalam tim.",
    location: "Depok, Jawa Barat",
    address: "Perumahan Pesona Laguna, Cilangkap, Blok B7 No. 2, Depok",
    email: "Khusus.hasbi75@gmail.com",
    phone: "0896-0272-3951",
    whatsapp: "6289602723951",
    linkedin: "",
    github: "",
    languages: "Bahasa Indonesia (Aktif), Bahasa Inggris (Pasif / Teknis)",
    workPreference: "Onsite / Hybrid (Area Depok, Jabodetabek & Sekitarnya)"
  },

  metrics: [
    {
      label: "Fokus Utama",
      value: "Hardware, Jaringan LAN & Helpdesk",
      detail:
        "Penanganan driver perangkat Windows, setup & troubleshooting printer jaringan, serta pengaturan dan pengecekan IP pada jaringan lokal (LAN)."
    },
    {
      label: "Sistem Operasi",
      value: "Windows 10 & Windows 11 Pro",
      detail:
        "Instalasi bersih OS Windows, konfigurasi aplikasi perkantoran, serta pemeliharaan kesiapan perangkat kerja pengguna sehari-hari."
    },
    {
      label: "Nilai Tambah",
      value: "Otomasi Tools Operasional Web",
      detail:
        "Mampu membangun website responsif dan aplikasi operasional (PHP, HTML, CSS, JavaScript, IndexedDB) untuk mempermudah kerja tim."
    }
  ],

  skills: [
    {
      index: "01",
      category: "Troubleshooting Driver & Printer",
      items: [
        "Instalasi, pembaruan, & perbaikan driver perangkat keras pada Windows",
        "Setup, sharing, & troubleshooting printer jaringan antar-komputer kantor",
        "Penanganan kendala spooler cetak & koneksi printer berbasis IP",
        "Pendataan inventaris unit kerja & pelaporan kendala teknis terstruktur"
      ]
    },
    {
      index: "02",
      category: "Jaringan Lokal (IP & LAN)",
      items: [
        "Pengaturan & pengecekan IP Address (statis/otomatis) di jaringan lokal (LAN)",
        "Identifikasi & penyelesaian konflik alamat IP antar-PC maupun printer",
        "Pengujian konektivitas jaringan dasar menggunakan ping & ipconfig",
        "Pemetaan daftar IP perangkat kerja agar koneksi kantor tetap tertib"
      ]
    },
    {
      index: "03",
      category: "Sistem Operasi & Dukungan Kerja",
      items: [
        "Instalasi bersih & penyiapan perangkat kerja Windows 10 / 11 Pro",
        "Konfigurasi akun pengguna & paket aplikasi produktivitas kantor",
        "Administrasi Microsoft 365 & Google Workspace untuk operasional harian",
        "Backup data lokal & pemeliharaan keamanan dasar perangkat kerja"
      ]
    },
    {
      index: "04",
      category: "Pengembangan Web & Etos Kerja",
      items: [
        "Pembuatan website responsif menggunakan PHP, HTML, CSS, & JavaScript",
        "Analisis masalah pada program & perancangan alur kerja terstruktur",
        "Pengembangan aplikasi internal offline-first (IndexedDB & JSON backup)",
        "Disiplin, tepat waktu, cepat belajar, & kolaboratif dalam tim"
      ]
    }
  ],

  experience: [
    {
      period: "Okt 2024 — 28 Mar 2025",
      location: "Praktik Kerja Lapangan (PRAKERIN)",
      role: "Peserta Praktik Kerja Lapangan (PRAKERIN)",
      company: "PT Dharma Karyatama Mulia (DKM)",
      highlights: [
        "Menyelesaikan program PRAKERIN resmi selama 6 bulan (Oktober 2024 – 28 Maret 2025) dengan catatan kedisiplinan dan ketepatan waktu sesuai standar perusahaan.",
        "Mendukung operasional teknis harian di lingkungan kerja, termasuk penyiapan perangkat Windows, pemasangan driver, dan kelancaran penggunaan perangkat cetak kantor.",
        "Berkoordinasi aktif dengan tim pembimbing untuk menyelesaikan tugas harian secara akurat dan cepat beradaptasi terhadap alur kerja perusahaan."
      ]
    },
    {
      period: "2023 — 2026",
      location: "SMK Plus Pelita Nusantara, Kab. Bogor",
      role: "Anggota Devaccto & Pengembang Proyek Web",
      company: "Devaccto (Development Acceleration Troops) & Proyek Mandiri",
      highlights: [
        "Aktif di Devaccto (Development Acceleration Troops) dalam melatih analisis pemecahan masalah program dan pembuatan website responsif berbasis PHP, HTML, CSS, dan JavaScript.",
        "Terlibat dalam perancangan Website Jam Masjid Digital serta membangun aplikasi manajemen operasional Aqua Spartan Swimming Club.",
        "Mengikuti pengayaan wawasan teknologi melalui webinar Cloud Computing (STT Terpadu Nurul Fikri), Capture the Flag (ID-Networkers), serta seminar Artificial Intelligence."
      ]
    }
  ],

  projects: [
    {
      id: "aqua-spartan",
      index: "P-01",
      previewType: "dashboard",
      title: "Aqua Spartan — Aplikasi Manajemen Atlet, Pembayaran & Kartu Digital",
      category: "Sistem Operasional & Otomasi",
      year: "2026",
      summary:
        "Aplikasi manajemen klub renang terpadu yang berjalan offline-first sebagai aplikasi desktop Windows maupun browser lokal untuk menggantikan pencatatan manual.",
      impact:
        "Mempercepat pencatatan pembayaran SPP, presensi latihan, cetak kuitansi ber-QR Code, dan rekap data tanpa ketergantungan koneksi internet.",
      stack: ["HTML5 / CSS3", "JavaScript", "IndexedDB", "Node.js", "Windows App Mode"],
      details: {
        problem:
          "Pencatatan data murid, status iuran bulanan, kuitansi manual, dan absensi latihan sebelumnya rentan selisih data serta memakan waktu lama saat rekap bulanan.",
        solution:
          "Membangun aplikasi terpadu dengan dashboard real-time, pencatatan SPP & generator kuitansi PNG ber-QR Code offline, modul presensi 1-klik, export CSV Excel, integrasi pesan WhatsApp, serta Backup/Restore JSON.",
        deliverables: [
          "Dashboard metrik & tabel status tagihan bulanan",
          "Generator Kartu Anggota Digital & Kuitansi HD siap cetak",
          "Penyimpanan ganda (localStorage + IndexedDB) & fitur Backup/Restore JSON",
          "Launcher desktop Windows (Buka_Aplikasi.bat) & dukungan akses jaringan lokal (LAN)"
        ]
      }
    },
    {
      id: "jam-masjid",
      index: "P-02",
      previewType: "clock",
      title: "Website Jam Masjid Digital & Informasi Jadwal Sholat",
      category: "Pengembangan Website",
      year: "2025",
      summary:
        "Proyek pembuatan website jam masjid digital responsif untuk menampilkan waktu real-time, jadwal sholat harian, serta informasi pengumuman di layar monitor.",
      impact:
        "Menyajikan jadwal ibadah dan informasi masjid secara rapi, kontras, dan mudah terbaca dari jarak jauh.",
      stack: ["PHP", "HTML5 / CSS3", "JavaScript", "Responsive Web"],
      details: {
        problem:
          "Tampilan informasi jadwal sholat dan pengumuman membutuhkan antarmuka layar yang tertata rapi, tidak berantakan di berbagai ukuran layar, dan mudah dibaca.",
        solution:
          "Mengembangkan halaman web jam digital berbasis PHP, HTML, CSS, dan JavaScript yang menampilkan waktu berjalan, jadwal sholat, dan panel pengumuman dengan tata letak responsif.",
        deliverables: [
          "Tampilan jam digital real-time dengan hierarki teks yang jelas",
          "Tata letak web responsif untuk layar monitor maupun browser desktop",
          "Struktur kode terorganisir menggunakan PHP, HTML, CSS, dan JavaScript"
        ]
      }
    },
    {
      id: "lan-driver-printer",
      index: "P-03",
      previewType: "terminal",
      title: "Standardisasi Setup Driver, Printer Jaringan & Penataan IP LAN",
      category: "IT Support & Jaringan Lokal",
      year: "2025",
      summary:
        "Penyusunan alur pengecekan driver perangkat Windows, koneksi printer jaringan berbasis IP statis, serta pendataan alamat IP agar tidak terjadi konflik di LAN.",
      impact:
        "Memudahkan identifikasi perangkat yang gagal cetak atau putus koneksi dan mencegah bentrok alamat IP di jaringan lokal.",
      stack: ["Windows 10/11", "Driver Management", "Printer Jaringan", "IP Addressing"],
      details: {
        problem:
          "Kendala driver setelah penyiapan perangkat Windows baru dan bentrok alamat IP pada printer jaringan sering menghambat kelancaran kerja pengguna.",
        solution:
          "Menyusun checklist pemasangan driver resmi, pemetaan alamat IP tetap untuk printer bersama, serta pengujian konektivitas cepat menggunakan perintah ping dan ipconfig.",
        deliverables: [
          "Checklist penyiapan Windows, aplikasi kerja, driver, dan printer",
          "Daftar alokasi IP perangkat PC & printer jaringan",
          "Panduan cepat penanganan antrean cetak (spooler) dan cek ping IP"
        ]
      }
    }
  ],

  education: [
    {
      period: "2023 — 2026",
      institution: "SMK Plus Pelita Nusantara",
      degree: "Sekolah Menengah Kejuruan (Kab. Bogor)",
      notes: "Aktif di Devaccto (Development Acceleration Troops) dan perwakilan O2SN Cabang Renang.",
      isPrimary: true
    },
    {
      period: "2020 — 2023",
      institution: "SMP IT Al Fadl",
      degree: "Sekolah Menengah Pertama",
      notes: ""
    },
    {
      period: "2014 — 2020",
      institution: "SD IT Daarul Fudlola",
      degree: "Sekolah Dasar",
      notes: ""
    },
    {
      period: "2012 — 2014",
      institution: "TK IT Daarul Jannah",
      degree: "Taman Kanak-Kanak",
      notes: ""
    }
  ],

  certifications: [
    {
      year: "Okt 2024 — Mar 2025",
      category: "industri",
      categoryLabel: "Industri & IT",
      title: "Sertifikat Praktik Kerja Lapangan (PRAKERIN)",
      issuer: "PT Dharma Karyatama Mulia (DKM)",
      credentialNo: ""
    },
    {
      year: "Maret 2026",
      category: "industri",
      categoryLabel: "Industri & IT",
      title: "Webinar \"Kiat Sukses Rekrutmen Bersama BUMN (RBB) 2026\"",
      issuer: "PT. Yapindo Jaya Abadi & SimbusPTN",
      credentialNo: ""
    },
    {
      year: "22 Okt 2025",
      category: "industri",
      categoryLabel: "Industri & IT",
      title: "Webinar \"Pemanfaatan Cloud Computing di Sektor Pendidikan\"",
      issuer: "LPPM STT Terpadu Nurul Fikri (di SMK Plus Pelita Nusantara)",
      credentialNo: "1164/SERT/LPPM/STTNF/X/2025"
    },
    {
      year: "02 Agt 2025",
      category: "industri",
      categoryLabel: "Industri & IT",
      title: "Webinar \"Introduction to Capture the Flag\"",
      issuer: "ID-Networkers (IDN.ID)",
      credentialNo: ""
    },
    {
      year: "26 Apr 2025",
      category: "prestasi",
      categoryLabel: "Prestasi Olahraga",
      title: "Juara 3 — 100M Gaya Bebas KU I & Senior Putra (Bogor Ngojay 8)",
      issuer: "Dispora & Akuatik Indonesia Kota Bogor",
      credentialNo: ""
    },
    {
      year: "12–13 Jun 2024",
      category: "prestasi",
      categoryLabel: "Prestasi Olahraga",
      title: "Peserta O2SN SMK Tingkat Provinsi Jawa Barat (Renang Putra)",
      issuer: "Dinas Pendidikan Provinsi Jawa Barat",
      credentialNo: "23757/PK.03.03.01/PSMK"
    },
    {
      year: "17–18 Mei 2024",
      category: "prestasi",
      categoryLabel: "Prestasi Olahraga",
      title: "Juara 1 Renang Putra O2SN SMK Tingkat Cabang Dinas Wilayah I",
      issuer: "Cabang Dinas Pendidikan Wilayah I Prov. Jawa Barat",
      credentialNo: "2412/TU.01.02/Cadisdik.Wil.1/V/2024"
    }
  ]
};
