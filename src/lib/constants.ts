import type { Localized } from "@/lib/i18n";

export const PROFILE = {
  name: "Bagas Sandrianto Siregar",
  nickname: "Bagas",
  role: {
    id: "Vibe Coder & Mahasiswa Teknik Informatika",
    en: "Vibe Coder & Informatics Student",
  } satisfies Localized,
  location: {
    id: "Bojonegoro, Jawa Timur, Indonesia",
    en: "Bojonegoro, East Java, Indonesia",
  } satisfies Localized,
  email: "sandriantosiregar07@gmail.com",
  whatsapp: "628817020813",
  whatsappDisplay: "08817020813",
  website: "https://sandronn.vercel.app/",
  greeting: {
    id: "HALO, SAYA",
    en: "HELLO, I'M",
  } satisfies Localized,
  description: {
    id: "Saya membangun website, sistem informasi, dan desain visual yang menghubungkan kebutuhan manusia dengan solusi teknologi.",
    en: "I build websites, information systems, and visual designs that connect human needs with technology solutions.",
  } satisfies Localized,
  about: {
    id: `Saya adalah mahasiswa Teknik Informatika berusia 21 tahun di Universitas Nahdlatul Ulama Sunan Giri Bojonegoro dan saat ini sedang menempuh semester 7.

Saya memiliki ketertarikan pada web development, desain grafis, dan teknologi digital. Saya senang mengubah ide menjadi website yang fungsional serta membuat desain visual yang sederhana dan menarik.

Melalui proyek akademik, proyek pribadi, dan pengalaman nyata, saya terus belajar dan mengembangkan kemampuan sambil mengeksplorasi teknologi serta berbagai kemungkinan kreatif baru.`,
    en: `I am a 21-year-old Informatics Engineering student at Universitas Nahdlatul Ulama Sunan Giri Bojonegoro, currently in my 7th semester.

I have a strong interest in web development, graphic design, and digital technology. I enjoy turning ideas into functional websites and creating simple, engaging visual designs.

Through academic projects, personal projects, and real-world experience, I continue to learn and sharpen my skills while exploring new technologies and creative possibilities.`,
  } satisfies Localized,
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/saans.ajaaa/" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/bagas-sandrianto-5a135643b/" },
    { name: "GitHub", url: "https://github.com/sandrianto07" },
  ],
};

export const SKILL_GROUPS: { title: Localized; skills: string[] }[] = [
  {
    title: { id: "Pengembangan Frontend", en: "Frontend Development" },
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: { id: "Pengembangan Backend", en: "Backend Development" },
    skills: ["PHP", "CodeIgniter", "MySQL", "Supabase", "REST API"],
  },
  {
    title: { id: "Tools & Lainnya", en: "Tools & Other" },
    skills: ["Git", "GitHub", "Python", "Flutter", "Firebase", "Figma"],
  },
];

export const EXPERIENCES: {
  role: Localized;
  organization: Localized;
  period: Localized;
  description: Localized;
}[] = [
  {
    role: { id: "Web Developer & Webmaster", en: "Web Developer & Webmaster" },
    organization: "PPTQ Al Lathifiyah Marzuqi",
    period: { id: "2024 — Sekarang", en: "2024 — Present" },
    description: {
      id: "Mengembangkan website dan sistem informasi sekaligus merawat, memperbarui, serta menjaga kestabilan dan keamanan seluruh situs lembaga.",
      en: "Developing websites and information systems while maintaining, updating, and ensuring the stability and security of the institution's websites.",
    },
  },
  {
    role: { id: "Desainer Grafis", en: "Graphic Designer" },
    organization: "PPTQ Al Lathifiyah Marzuqi",
    period: { id: "2022 — Sekarang", en: "2022 — Present" },
    description: {
      id: "Merancang materi visual, publikasi digital, dan kebutuhan desain grafis untuk kegiatan serta media pesantren.",
      en: "Designing visual materials, digital publications, and graphic assets for institutional events and media.",
    },
  },
  {
    role: { id: "Pembina Ekstrakurikuler Robotik", en: "Robotics Extracurricular Mentor" },
    organization: "MTs Tahfidz Al Lathifiyah",
    period: { id: "2025 — Sekarang", en: "2025 — Present" },
    description: {
      id: "Membimbing siswa dalam pengenalan dasar elektronika, logika pemrograman, dan perakitan proyek robotik.",
      en: "Mentoring students in basic electronics, programming logic, and building robotics projects.",
    },
  },
  {
    role: { id: "Pengembang Proyek IT & Digital", en: "IT & Digital Project Developer" },
    organization: { id: "Proyek Independen", en: "Independent Projects" },
    period: { id: "2024 — Sekarang", en: "2024 — Present" },
    description: {
      id: "Mengerjakan proyek website, sistem informasi, desain digital, serta eksplorasi teknologi IoT.",
      en: "Building websites, information systems, digital designs, and exploring IoT technologies.",
    },
  },
];

const SYAKUR_ADDRESS: Localized = {
  id: "Jl. Raya Kalitidu Ngasem Km. 07, Dsn. Nglingi, Ds. Bareng, Kec. Ngasem, Kab. Bojonegoro, Jawa Timur",
  en: "Jl. Raya Kalitidu Ngasem Km. 07, Dsn. Nglingi, Ds. Bareng, Ngasem, Bojonegoro, East Java",
};

export const EDUCATION: {
  institution: Localized;
  degree: Localized;
  period: Localized;
  current?: boolean;
  npsn?: string;
  address: Localized;
  description?: Localized;
}[] = [
  {
    institution: "SD IT Syakur Al Marzuqi",
    degree: { id: "Sekolah Dasar (SD)", en: "Elementary School" },
    period: "2011 — 2017",
    npsn: "20577738",
    address: SYAKUR_ADDRESS,
  },
  {
    institution: "SMP IT Syakur Al Marzuqi",
    degree: { id: "Sekolah Menengah Pertama (SMP)", en: "Junior High School" },
    period: "2017 — 2020",
    npsn: "20554814",
    address: SYAKUR_ADDRESS,
  },
  {
    institution: "SMA IT Syakur Al Marzuqi",
    degree: { id: "Jurusan Matematika dan IPA", en: "Mathematics and Natural Sciences" },
    period: "2020 — 2023",
    npsn: "20577741",
    address: SYAKUR_ADDRESS,
  },
  {
    institution: "Universitas Nahdlatul Ulama Sunan Giri Bojonegoro",
    degree: { id: "S1 Teknik Informatika", en: "B.Sc. in Informatics Engineering" },
    period: { id: "2023 — Sekarang", en: "2023 — Present" },
    current: true,
    address: {
      id: "Jl. Jend. Ahmad Yani No. 10, Jambean, Sukorejo, Kec. Bojonegoro, Kab. Bojonegoro, Jawa Timur",
      en: "Jl. Jend. Ahmad Yani No. 10, Jambean, Sukorejo, Bojonegoro, East Java",
    },
    description: {
      id: "Fakultas Sains dan Teknologi — Jurusan Teknik Informatika.",
      en: "Faculty of Science and Technology — Informatics Engineering.",
    },
  },
];
