export type Lang = "id" | "en";

/** Teks bisa berupa string biasa, atau { id, en } untuk dua bahasa. */
export type Localized = string | { id: string; en: string };
export const pick = (v: Localized, lang: Lang) =>
  typeof v === "string" ? v : v[lang];

const id = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    projects: "Proyek",
    skills: "Keahlian",
    experience: "Perjalanan",
    certificates: "Sertifikat",
    contact: "Kontak",
    talk: "Ayo Ngobrol",
    toggleMenu: "Buka atau tutup menu",
    language: "Bahasa",
  },
  hero: {
    badge: "Terbuka untuk Kolaborasi",
    role: "Vibe Coder",
    explore: "Lihat Karya",
    contact: "Hubungi Saya",
    hint: "Gerakkan kursor untuk memutar scene.",
    scroll: "Gulir",
    photoAlt: "Foto Bagas Sandrianto Siregar",
  },
  about: {
    title: "Profil & Latar Belakang",
    desc: "Mengenal perjalanan, minat, dan hal-hal yang saya kerjakan di dunia teknologi.",
    connect: "Mari terhubung",
    viewCv: "Lihat CV",
    cards: [
      { title: "Pendidikan", value: "S1 Teknik Informatika", detail: "Universitas Nahdlatul Ulama Sunan Giri" },
      { title: "Minat Utama", value: "Pengembangan Web & Sistem", detail: "Membangun produk digital yang bermanfaat" },
      { title: "Berdomisili di", value: "Bojonegoro, Indonesia", detail: "Jawa Timur" },
    ],
  },
  projects: {
    title: "Portofolio & Proyek Pilihan",
    desc: "Arahkan kursor ke folder untuk mengintip isinya, lalu klik untuk membukanya.",
    open: "Klik untuk membuka",
    close: "Klik untuk menutup",
    openAria: (n: string) => `Buka folder ${n}`,
    closeAria: (n: string) => `Tutup folder ${n}`,
    closeBtn: "Tutup folder",
    visit: "Kunjungi Proyek",
    count: (n: number) => `${n} proyek`,
  },
  skills: {
    title: "Keahlian & Teknologi",
    desc: "Teknologi dan tools yang saya gunakan dalam proses pengembangan.",
  },
  experience: {
    title: "Pendidikan & Pengalaman",
    desc: "Perjalanan pendidikan dan pengalaman dalam membangun solusi digital.",
    exp: "Pengalaman",
    edu: "Pendidikan",
  },
  certificates: {
    title: "Sertifikasi & Lisensi",
    desc: "Sertifikat, pelatihan, dan pencapaian yang mendukung perjalanan profesional.",
    folderTitle: "Sertifikat",
    folderDesc: "Sertifikat dan pelatihan yang mendukung karier saya.",
    empty: "Buka folder sertifikat untuk melihat isinya.",
    view: "Lihat Detail",
    count: (n: number) => `${n} sertifikat`,
    open: "Klik untuk membuka",
    close: "Klik untuk menutup",
    openAria: "Buka folder sertifikat",
    closeAria: "Tutup folder sertifikat",
  },
  contact: {
    title1: "Mari Berkolaborasi",
    title2: "Wujudkan Proyek Anda.",
    desc: "Punya ide, proyek, atau peluang kolaborasi? Hubungi saya langsung melalui WhatsApp, email, atau media sosial di bawah ini.",
    whatsappCta: "Hubungi via WhatsApp",
    emailCta: "Kirim Email",
  },
  footer: {
    rights: "Hak cipta dilindungi.",
    create: "Ayo buat sesuatu",
    made: "Dibuat dengan",
    by: "oleh Bagas",
  },
  notFound: {
    label: "Halaman tidak ditemukan",
    desc: "Alamat yang kamu buka tidak ada atau sudah dipindahkan.",
    back: "Kembali ke beranda",
  },
};

export type Dict = typeof id;

const en: Dict = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    skills: "Skills",
    experience: "Journey",
    certificates: "Certificates",
    contact: "Contact",
    talk: "Let's Talk",
    toggleMenu: "Toggle menu",
    language: "Language",
  },
  hero: {
    badge: "Available for Projects",
    role: "Vibe Coder",
    explore: "Explore My Work",
    contact: "Contact Me",
    hint: "Move your cursor to rotate the scene.",
    scroll: "Scroll",
    photoAlt: "Photo of Bagas Sandrianto Siregar",
  },
  about: {
    title: "Profile & Background",
    desc: "Get to know my journey, my interests, and what I work on in the world of technology.",
    connect: "Let's connect",
    viewCv: "View CV",
    cards: [
      { title: "Education", value: "B.Sc. in Informatics Engineering", detail: "Universitas Nahdlatul Ulama Sunan Giri" },
      { title: "Main Interest", value: "Web & System Development", detail: "Building useful digital products" },
      { title: "Based In", value: "Bojonegoro, Indonesia", detail: "East Java" },
    ],
  },
  projects: {
    title: "Portfolio & Selected Projects",
    desc: "Hover over a folder to peek inside, then click to open it.",
    open: "Click to open",
    close: "Click to close",
    openAria: (n: string) => `Open folder ${n}`,
    closeAria: (n: string) => `Close folder ${n}`,
    closeBtn: "Close folder",
    visit: "Visit Project",
    count: (n: number) => `${n} ${n === 1 ? "project" : "projects"}`,
  },
  skills: {
    title: "Skills & Tech Stack",
    desc: "The technologies and tools I use throughout the development process.",
  },
  experience: {
    title: "Education & Experience",
    desc: "My education and experience in building digital solutions.",
    exp: "Experience",
    edu: "Education",
  },
  certificates: {
    title: "Certifications & Credentials",
    desc: "Certificates, trainings, and achievements that support my professional journey.",
    folderTitle: "Certificates",
    folderDesc: "Certificates and trainings that support my career.",
    empty: "Open the certificates folder to see what's inside.",
    view: "View Details",
    count: (n: number) => `${n} ${n === 1 ? "certificate" : "certificates"}`,
    open: "Click to open",
    close: "Click to close",
    openAria: "Open certificates folder",
    closeAria: "Close certificates folder",
  },
  contact: {
    title1: "Let's Collaborate",
    title2: "Bring Your Project to Life.",
    desc: "Got an idea, a project, or a collaboration in mind? Reach out directly via WhatsApp, email, or the social links below.",
    whatsappCta: "Chat on WhatsApp",
    emailCta: "Send Email",
  },
  footer: {
    rights: "All rights reserved.",
    create: "Let's create something",
    made: "Made with",
    by: "by Bagas",
  },
  notFound: {
    label: "Page not found",
    desc: "The address you opened doesn't exist or has been moved.",
    back: "Back to home",
  },
};

export const DICT: Record<Lang, Dict> = { id, en };
