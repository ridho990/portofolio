import type { LocalizedText } from "@/data/translations";

export type ProjectCategory =
  | "All"
  | "Mobile"
  | "Industry"
  | "Redesign"
  | "Cloning"
  | "Slicing"
  | "Submission"
  | "UI/UX";

export type TechCategory = "All" | "Frontend" | "Styling" | "Design" | "Tools";

export type ExperienceCategory = "All" | "Kerja" | "Magang" | "Pelatihan";

export interface ProfileInfo {
  name: string;
  shortName: string;
  firstName: string;
  role: string;
  heroTagline: LocalizedText;
  heroIntro: LocalizedText;
  aboutHeading: LocalizedText;
  bio: LocalizedText;
  resumeUrl: string;
  email: string;
  avatar: string;
  metrics: {
    value: string;
    label: LocalizedText;
  }[];
}

export interface NavItem {
  id: string;
  key: "home" | "about" | "techStack" | "experience" | "portfolio" | "contact";
  href: string;
}

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<TechCategory, "All">;
  level: string;
  color: string;
  short: string;
}

export interface ExperienceItem {
  id: string;
  category: Exclude<ExperienceCategory, "All">;
  categoryLabel: LocalizedText;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: LocalizedText;
  degree: LocalizedText;
  gpa: string;
  honorsBadge: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  logo?: string;
  logoAlt?: string;
  highlights: LocalizedText[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: LocalizedText;
  year: string;
  period?: LocalizedText;
  category: Exclude<ProjectCategory, "All">;
  typeLabel: LocalizedText;
  organization?: string;
  description: LocalizedText;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain-light" | "contain-blue";
  url?: string;
  confidential?: boolean;
  stack: string[];
  note?: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "facebook";
  label: string;
  handle: string;
  url: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "welcome-section", key: "home", href: "#welcome-section" },
  { id: "about", key: "about", href: "#about" },
  { id: "tech-stack", key: "techStack", href: "#tech-stack" },
  { id: "experience", key: "experience", href: "#experience" },
  { id: "projects", key: "portfolio", href: "#projects" },
  { id: "contact", key: "contact", href: "#contact" },
];

export const PROFILE: ProfileInfo = {
  name: "Ridho Ahmad Fauzi",
  shortName: "Ridho AF",
  firstName: "RIDHO AF",
  role: "Web Developer",
  heroTagline: {
    en: "Frontend-focused developer experienced in building web apps, leading teams, and mentoring.",
    id: "Pengembang fokus frontend yang berpengalaman membangun aplikasi web, memimpin tim, dan mentoring.",
  },
  heroIntro: {
    en: "Informatics Engineering graduate (1st Best Graduate, University of Lampung) passionate about frontend engineering, product development, and mentoring.",
    id: "Lulusan Terbaik S1 Teknik Informatika Universitas Lampung yang berfokus pada pengembangan frontend, product development, dan mentoring.",
  },
  aboutHeading: {
    en: "Designing with Purpose, Building with Passion",
    id: "Merancang dengan Tujuan, Membangun dengan Dedikasi",
  },
  bio: {
    en: "Informatics Engineering graduate from the University of Lampung with 1st Best Graduate honors and experience in web development, mentoring, and leadership. Experienced in developing web applications, leading project teams, and mentoring 200+ university students and 25 bootcamp mentees. Passionate about frontend development, product development, and continuous personal growth.",
    id: "Lulusan S1 Teknik Informatika dari Universitas Lampung dengan predikat lulusan terbaik dan pengalaman di bidang web development, mentoring, dan leadership. Berpengalaman mengembangkan aplikasi web, memimpin tim proyek, serta membimbing 200+ mahasiswa dan 25 mentee. Memiliki ketertarikan pada frontend, product development, dan pengembangan diri secara berkelanjutan.",
  },
  resumeUrl:
    "https://drive.google.com/drive/folders/1E67BaDabCX0oZW4l4-nUFaEWZHTpftyL?usp=sharing",
  email: "fauziridho38@gmail.com",
  avatar: "/images/ridho-suit.webp",
  metrics: [
    {
      value: "3.93",
      label: { en: "GPA · 1st Best Graduate", id: "IPK · Lulusan Terbaik #1" },
    },
    {
      value: "225+",
      label: {
        en: "Students & Mentees Guided",
        id: "Mahasiswa & Mentee Dibimbing",
      },
    },
    {
      value: "12+",
      label: { en: "Web & UI/UX Projects", id: "Proyek Web & UI/UX" },
    },
    {
      value: "95%",
      label: {
        en: "Mentee Graduation Rate",
        id: "Tingkat Kelulusan Mentee",
      },
    },
  ],
};

export const TECH_CATEGORIES: TechCategory[] = [
  "All",
  "Frontend",
  "Styling",
  "Design",
  "Tools",
];

export const TECH_STACK_ROW_1: TechItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    level: "App Router",
    color: "#0F172A",
    short: "NX",
  },
  {
    id: "nuxt",
    name: "Nuxt",
    category: "Frontend",
    level: "Vue Framework",
    color: "#00DC82",
    short: "NU",
  },
  {
    id: "vuejs",
    name: "Vue.js",
    category: "Frontend",
    level: "Progressive UI",
    color: "#4FC08D",
    short: "VU",
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    level: "Component UI",
    color: "#0EA5E9",
    short: "RE",
  },
  {
    id: "react-native",
    name: "React Native",
    category: "Frontend",
    level: "Mobile Apps",
    color: "#0284C7",
    short: "RN",
  },
  {
    id: "expo",
    name: "React Native Expo",
    category: "Frontend",
    level: "Mobile Platform",
    color: "#0F172A",
    short: "EX",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    level: "Type-Safe",
    color: "#2563EB",
    short: "TS",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    level: "ES6+ / DOM",
    color: "#CA8A04",
    short: "JS",
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Frontend",
    level: "Semantic Web",
    color: "#EA580C",
    short: "H5",
  },
  {
    id: "php",
    name: "PHP",
    category: "Frontend",
    level: "Web Backend",
    color: "#475569",
    short: "PHP",
  },
];

export const TECH_STACK_ROW_2: TechItem[] = [
  {
    id: "figma",
    name: "Figma",
    category: "Design",
    level: "UI/UX Prototype",
    color: "#E11D48",
    short: "FG",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Styling",
    level: "Utility System",
    color: "#0284C7",
    short: "TW",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Styling",
    level: "Flex / Grid",
    color: "#2563EB",
    short: "C3",
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "Styling",
    level: "Responsive UI",
    color: "#1D4ED8",
    short: "BS",
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    category: "Styling",
    level: "Micro-Interaction",
    color: "#0284C7",
    short: "FM",
  },
  {
    id: "uiux",
    name: "UI / UX Design",
    category: "Design",
    level: "User-Centered",
    color: "#2563EB",
    short: "UX",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Tools",
    level: "Runtime / CLI",
    color: "#16A34A",
    short: "ND",
  },
  {
    id: "git",
    name: "Git",
    category: "Tools",
    level: "Version Control",
    color: "#EA580C",
    short: "GT",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Tools",
    level: "CI & Pages",
    color: "#0F172A",
    short: "GH",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Tools",
    level: "Deployment",
    color: "#0F172A",
    short: "VC",
  },
  {
    id: "scrum",
    name: "Scrum",
    category: "Tools",
    level: "Agile Workflow",
    color: "#009FDA",
    short: "SC",
  },
];

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  "All",
  "Kerja",
  "Magang",
  "Pelatihan",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-dicoding-mentor",
    category: "Kerja",
    categoryLabel: { en: "Part Time", id: "Part Time" },
    role: {
      en: "Mentor — Certified Independent Study Batch 7 & Coding Camp Powered By DBS Foundation 2025",
      id: "Mentor Studi Independen Bersertifikat Batch 7 & Mentor Coding Camp Powered By DBS Foundation 2025",
    },
    organization: "Dicoding Indonesia",
    period: { en: "Sep 2024 — Aug 2025", id: "Sep 2024 — Agu 2025" },
    location: { en: "Online (Remote)", id: "Daring (Online)" },
    summary: {
      en: "Mentored 25 aspiring developers across courses, submissions, and capstone projects while facilitating instructor-led sessions with high completion and satisfaction.",
      id: "Membimbing 25 mentee sepanjang rangkaian kursus, submission, dan capstone project sekaligus memfasilitasi jalannya sesi pembelajaran bersama instruktur.",
    },
    highlights: [
      {
        en: "Mentored 25 mentees in completing courses, technical submissions, and final capstone projects.",
        id: "Membimbing 25 mentee dalam menyelesaikan kursus, submission, dan capstone project.",
      },
      {
        en: "Facilitated program execution alongside instructors, including moderating live learning sessions.",
        id: "Memfasilitasi jalannya program bersama instruktur, termasuk memoderatori sesi pembelajaran.",
      },
      {
        en: "Achieved a 95% graduation rate with a 4.5/5 mentee satisfaction score throughout the mentoring period.",
        id: "Mencapai 95% graduation rate dengan mentee satisfaction score 4.5/5 selama periode mentoring.",
      },
    ],
    skills: ["Mentoring", "Frontend Web", "Code Review", "Capstone Leadership"],
  },
  {
    id: "exp-suitmedia-frontend",
    category: "Magang",
    categoryLabel: { en: "Internship", id: "Magang" },
    role: "Frontend Developer",
    organization: "PT Suitmedia Kreasi Indonesia",
    period: { en: "Feb 2024 — Jun 2024", id: "Feb 2024 — Jun 2024" },
    location: {
      en: "South Jakarta, Indonesia",
      id: "Jakarta Selatan, Indonesia",
    },
    summary: {
      en: "Contributed to production web projects covering UI/UX slicing, feature integration, bug fixing, SEO optimization, and cross-functional delivery.",
      id: "Berkontribusi pada pengembangan proyek web produksi mencakup slicing UI/UX, integrasi fitur, bug fixing, optimasi SEO, dan kolaborasi lintas divisi.",
    },
    highlights: [
      {
        en: "Contributed to 4 web projects covering UI/UX slicing, feature integration, bug fixing, and SEO optimization.",
        id: "Berkontribusi dalam pengembangan 4 proyek web yang mencakup slicing UI/UX, integrasi fitur, bug fixing, dan optimasi SEO.",
      },
      {
        en: "Developed a public production project — the company profile website for Institut Media Digital EMTEK — which went live and remains actively used.",
        id: "Berhasil mengembangkan salah satu proyek publik, yaitu website company profile Institut Media Digital EMTEK, yang telah go-live dan aktif digunakan hingga saat ini.",
      },
      {
        en: "Collaborated across divisions to ensure on-time project delivery meeting company quality standards.",
        id: "Berkolaborasi lintas divisi untuk memastikan delivery project tepat waktu sesuai standar perusahaan.",
      },
    ],
    skills: [
      "UI/UX Slicing",
      "SEO Optimization",
      "API Integration",
      "Frontend Development",
    ],
  },
  {
    id: "exp-unila-aslab",
    category: "Kerja",
    categoryLabel: { en: "Part Time", id: "Part Time" },
    role: { en: "Laboratory Assistant", id: "Asisten Laboratorium" },
    organization: {
      en: "Informatics Engineering Computer Lab — University of Lampung",
      id: "Lab Komputer Teknik Informatika Universitas Lampung",
    },
    period: { en: "Sep 2023 — Jan 2024", id: "Sep 2023 — Jan 2024" },
    location: "Bandar Lampung, Indonesia",
    summary: {
      en: "Taught and guided 200+ undergraduate students across two cohorts in four programming practicum courses.",
      id: "Mengajar dan mendampingi lebih dari 200 mahasiswa lintas dua angkatan pada empat mata kuliah praktikum pemrograman.",
    },
    highlights: [
      {
        en: "Taught and mentored 200+ students from 2 cohorts across 4 programming practicum courses.",
        id: "Mengajar dan mendampingi 200+ mahasiswa dari 2 angkatan pada 4 mata kuliah praktikum di bidang pemrograman.",
      },
      {
        en: "Guided students through practicum assignments to strengthen conceptual understanding and technical skills with strong evaluation outcomes.",
        id: "Membimbing penyelesaian tugas praktikum guna meningkatkan pemahaman konsep dan keterampilan teknis mahasiswa dengan hasil evaluasi pembelajaran yang memuaskan.",
      },
    ],
    skills: ["Teaching", "Programming Fundamentals", "Technical Mentoring"],
  },
  {
    id: "exp-sib-dicoding-batch5",
    category: "Pelatihan",
    categoryLabel: { en: "Training", id: "Pelatihan" },
    role: {
      en: "Frontend Web & Backend Developer",
      id: "Pengembang Frontend Web dan Backend",
    },
    organization: {
      en: "Certified Independent Study — Dicoding Batch 5",
      id: "Studi Independen Bersertifikat Dicoding Batch 5",
    },
    period: { en: "Aug 2023 — Dec 2023", id: "Agu 2023 — Des 2023" },
    location: { en: "Online", id: "Daring (Online)" },
    summary: {
      en: "Completed an intensive frontend and backend engineering track with top cohort recognition and Best Capstone Project leadership.",
      id: "Menyelesaikan program intensif pengembangan frontend dan backend dengan predikat peserta terbaik serta memimpin tim meraih Best Capstone Project.",
    },
    highlights: [
      {
        en: "Completed 11 frontend and backend development learning activities on schedule with an average score of 92.",
        id: "Menyelesaikan 11 aktivitas pembelajaran frontend dan backend development dengan rata-rata nilai 92 dan menyelesaikannya secara tepat waktu.",
      },
      {
        en: "Selected among the Top Participants out of 400 cohorts and led the team to win Best Capstone Project out of 100 teams.",
        id: "Terpilih sebagai salah satu peserta terbaik dari 400 peserta dan berhasil memimpin tim meraih penghargaan Best Capstone Project dari 100 tim.",
      },
    ],
    skills: ["React", "JavaScript", "Frontend & Backend", "Team Leadership"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-unila",
    institution: {
      en: "University of Lampung",
      id: "Universitas Lampung",
    },
    degree: {
      en: "Bachelor of Informatics Engineering (S1)",
      id: "Sarjana Teknik Informatika (S1)",
    },
    gpa: "3.93 / 4.00",
    honorsBadge: {
      en: "1st Best Graduate",
      id: "Lulusan Terbaik ke-1",
    },
    period: { en: "Aug 2021 — Jul 2025", id: "Agu 2021 — Jul 2025" },
    location: "Bandar Lampung, Indonesia",
    logo: "/images/unila-logo.webp",
    logoAlt: "Logo Universitas Lampung",
    highlights: [
      {
        en: "Awarded 1st Best Graduate in the Informatics Engineering Study Program.",
        id: "Meraih lulusan terbaik ke-1 pada tingkat Program Studi Teknik Informatika.",
      },
      {
        en: "Recognized as Top Participant out of 400 participants and Best Capstone Project out of 100 teams in the Certified Independent Study program.",
        id: "Meraih penghargaan sebagai Peserta Terbaik dari 400 peserta dan Capstone Project Terbaik dari 100 tim pada program Studi Independen Bersertifikat.",
      },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Mobile",
  "Industry",
  "Redesign",
  "Cloning",
  "Slicing",
  "Submission",
  "UI/UX",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "lamban-bahasa",
    index: "01",
    title: {
      en: "Lamban Bahasa — Lampung Dictionary App",
      id: "Lamban Bahasa — Kamus Bahasa Lampung",
    },
    year: "2025",
    period: { en: "Aug 2024 — Mar 2025", id: "Agt 2024 — Mar 2025" },
    category: "Mobile",
    typeLabel: {
      en: "Mobile App · React Native",
      id: "Aplikasi Mobile · React Native",
    },
    organization: "Universitas Lampung",
    description: {
      en: "Lamban Bahasa is a Lampung language dictionary mobile application developed to help users learn and translate vocabulary between Lampung and Indonesian. Built with React Native featuring a clean, approachable interface and community-based vocabulary contributions to support the preservation of Lampung language and culture.",
      id: "Lamban Bahasa merupakan aplikasi kamus Bahasa Lampung yang dikembangkan untuk membantu pengguna mempelajari dan menerjemahkan kosakata Bahasa Lampung ke Bahasa Indonesia maupun sebaliknya. Aplikasi ini dirancang menggunakan React Native dengan antarmuka yang sederhana, mudah digunakan, serta mendukung pelestarian bahasa dan budaya Lampung.",
    },
    image: "/images/lamban-bahasa.jpg",
    imageAlt: "Lamban Bahasa — Lampung Dictionary App icon",
    imageFit: "contain-blue",
    url: "https://play.google.com/store/apps/details?id=com.lambanbahasa.kamus",
    stack: ["React Native", "React Native Expo", "UI/UX", "SDLC"],
  },
  {
    id: "emtekedu-imde",
    index: "02",
    title: "EmtekEdu — Institut Media Digital EMTEK (IMDE)",
    year: "2024",
    period: { en: "Mar 2024 — Jun 2024", id: "Mar 2024 — Jun 2024" },
    category: "Industry",
    typeLabel: { en: "Company Profile · Nuxt 3", id: "Company Profile · Nuxt 3" },
    organization: "PT Suitmedia Kreasi Indonesia",
    description: {
      en: "EmtekEdu is the official company profile website of Institut Media Digital EMTEK (IMDE) built with Nuxt 3. Contributed to UI/UX interface implementation, feature integration, bug fixing, as well as SEO and application performance optimization. The site delivers official institutional profiles, study programs, admissions, news, and publications, and is actively live as IMDE's official website.",
      id: "EmtekEdu merupakan website company profile Institut Media Digital EMTEK (IMDE) yang dikembangkan menggunakan Nuxt 3. Dalam proyek ini, saya berkontribusi pada implementasi antarmuka berdasarkan desain UI/UX, integrasi fitur, bug fixing, serta optimasi SEO dan performa aplikasi. Website ini menyajikan informasi resmi mengenai profil institusi, program studi, pendaftaran, berita, dan publikasi, serta telah diimplementasikan dan digunakan sebagai website resmi IMDE.",
    },
    image: "/images/imde.webp",
    imageAlt: "Logo Institut Media Digital Emtek (IMDE) — EmtekEdu project",
    imageFit: "contain-light",
    url: "https://emtekedu.ac.id/",
    stack: ["Nuxt 3", "Front-End Development", "SEO Optimization", "Debugging"],
  },
  {
    id: "banking-corporate-portal",
    index: "03",
    title: {
      en: "Financial Institution (Banking Portal)",
      id: "Lembaga Keuangan (Bank)",
    },
    year: "2024",
    period: { en: "Feb 2024 — Mar 2024", id: "Feb 2024 — Mar 2024" },
    category: "Industry",
    typeLabel: { en: "Banking Sector · SEO", id: "Sektor Perbankan · SEO" },
    organization: "PT Suitmedia Kreasi Indonesia",
    description: {
      en: "A corporate website in the banking sector serving as an information hub for various financial products and customer services. Contributed to SEO optimization and semantic HTML implementation to improve search engine visibility, web accessibility, and page structure quality.",
      id: "Merupakan website perusahaan di sektor perbankan yang berfungsi sebagai media informasi mengenai berbagai produk dan layanan yang ditawarkan kepada nasabah. Pada proyek ini, saya berkontribusi dalam optimasi SEO dan penerapan semantic HTML untuk meningkatkan visibilitas website di mesin pencari, aksesibilitas, serta kualitas struktur halaman.",
    },
    image: "/images/bank-project.svg",
    imageAlt:
      "Illustrative mockup for confidential corporate banking website project",
    confidential: true,
    stack: ["SEO Optimization", "Semantic HTML", "Web Accessibility", "Frontend"],
  },
  {
    id: "nutrify",
    index: "04",
    title: "Nutrify",
    year: "2023",
    category: "Submission",
    typeLabel: {
      en: "Capstone Project · MSIB Batch 5",
      id: "Capstone Project · MSIB Batch 5",
    },
    organization: "Dicoding Indonesia (MSIB Batch 5)",
    description: {
      en: "Nutrify is a food recommendation website developed as a capstone project for the MSIB Batch 5 program with Dicoding. It provides nutritional information and helps users manage their daily intake of calories, carbohydrates, protein, and fat. Served as Project Manager and Developer using React.js, TypeScript, and Express.js—managing task distribution, MVP prioritization, UI design, and frontend development. Completed before the deadline and recognized as the Best Capstone Project among 100 teams. (Note: the live application server is currently offline; the link points to the project GitHub repository.)",
      id: "Nutrify adalah website rekomendasi makanan yang dikembangkan sebagai capstone project program MSIB Batch 5 bersama Dicoding. Aplikasi ini menyediakan informasi nutrisi dan membantu pengguna mengelola asupan harian kalori, karbohidrat, protein, dan lemak. Berperan sebagai Project Manager sekaligus Developer menggunakan React.js, TypeScript, dan Express.js—mengatur distribusi tugas, prioritas MVP, desain UI, dan pengembangan frontend. Selesai sebelum tenggat dan meraih penghargaan Best Capstone Project dari 100 tim. (Catatan: server aplikasi saat ini sedang mati; tautan mengarah ke repositori GitHub proyek.)",
    },
    image: "/images/nutrify.webp",
    imageAlt: "Nutrify food recommendation website showcase",
    url: "https://github.com/Nutrify-Dicoding",
    stack: ["React.js", "TypeScript", "Express.js", "Project Management"],
    note: "Best Capstone",
  },
  {
    id: "eatexplorer",
    index: "05",
    title: "EatExplorer",
    year: "2023",
    category: "Submission",
    typeLabel: {
      en: "Final Project · Frontend Expert",
      id: "Proyek Akhir · Frontend Expert",
    },
    organization: "Dicoding Indonesia (MSIB Batch 5)",
    description: {
      en: "EatExplorer is a restaurant information website developed as a final project for an expert-level course in MSIB Batch 5 at Dicoding. It allows users to explore and search for restaurants, view and submit reviews, add restaurants to favorites, and access data via API. Independently handled UI redesign, API integration, PWA, caching, accessibility, performance optimization, debugging, and testing with Jest.",
      id: "EatExplorer adalah website informasi restoran yang dikembangkan sebagai proyek akhir kelas tingkat mahir pada program MSIB Batch 5 di Dicoding. Pengguna dapat mencari dan menjelajahi restoran, melihat serta mengirim ulasan, menambahkan restoran ke daftar favorit, dan mengakses data melalui API. Dikerjakan secara mandiri mulai dari redesign UI, integrasi API, implementasi PWA, caching, aksesibilitas, optimasi performa, debugging, hingga pengujian dengan Jest.",
    },
    image: "/images/eatexplorer.webp",
    imageAlt: "EatExplorer restaurant information website showcase",
    url: "https://katalog-resto-pwa.vercel.app/",
    stack: ["PWA", "REST API", "Jest", "Accessibility", "Frontend"],
  },
  {
    id: "monitoring-covid19",
    index: "06",
    title: "Monitoring Covid-19",
    year: "2023",
    category: "Submission",
    typeLabel: "Submission",
    description: {
      en: "A training submission web project featuring global COVID-19 case monitoring alongside informative sections covering pandemic history, data lookup by country, symptoms, and prevention guidelines.",
      id: "Proyek submission pelatihan berupa situs web yang menyediakan fitur monitoring kasus Covid-19 di dunia, lengkap dengan informasi seputar data kasus per negara, gejala, dan pencegahan Covid-19.",
    },
    image: "/images/monitoring-covid19.webp",
    imageAlt: "Monitoring Covid-19 web application showcase",
    url: "https://ridho990.github.io/monitoring-covid/public/index.html",
    stack: ["Figma", "HTML5", "Tailwind CSS", "JavaScript", "Webpack"],
  },
  {
    id: "bookshelf-apps-msib",
    index: "07",
    title: "Bookshelf Apps",
    year: "2023",
    category: "Submission",
    typeLabel: {
      en: "Submission · MSIB Batch 5",
      id: "Submission · MSIB Batch 5",
    },
    organization: "Dicoding Indonesia (MSIB Batch 5)",
    description: {
      en: "A reading list management web app built as a 2023 MSIB Dicoding submission. Allows users to add, edit, delete, search, and toggle reading status between unread and finished shelves.",
      id: "Website submission MSIB Dicoding 2023 yang menyediakan fitur menyimpan buku bacaan. Pengguna dapat menambahkan, mengedit, menghapus, mengubah status baca buku (belum dibaca / selesai dibaca), dan mencari buku.",
    },
    image: "/images/bookshelf-apps-2023.webp",
    imageAlt: "Bookshelf Apps MSIB 2023 hero screenshot",
    url: "https://ridho990.github.io/bookshelf-apps/",
    stack: ["Figma", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "wisata-bali",
    index: "08",
    title: "Wisata Bali",
    year: "2023",
    category: "Submission",
    typeLabel: {
      en: "Submission · MSIB Batch 5",
      id: "Submission · MSIB Batch 5",
    },
    organization: "Dicoding Indonesia (MSIB Batch 5)",
    description: {
      en: "A tourism information website built as a 2023 MSIB Dicoding submission, providing comprehensive details about destinations, culture, activities, galleries, and testimonials across Bali.",
      id: "Situs web submission MSIB Dicoding 2023 yang menyediakan informasi komprehensif tentang berbagai tujuan wisata, budaya, kegiatan, galeri, dan testimoni di Bali bagi para pelancong dan wisatawan.",
    },
    image: "/images/wisata-bali.webp",
    imageAlt: "Wisata Bali tourism website hero screenshot",
    url: "https://ridho990.github.io/Wisata-Bali/",
    stack: ["Figma", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "cloning-miro",
    index: "09",
    title: "Cloning Miro Website",
    year: "2023",
    category: "Cloning",
    typeLabel: "Cloning Website",
    description: {
      en: "Cloning the miro.com website especially on the first page. This website was created for practice in creating responsive websites. Built with HTML, CSS and Bootstrap.",
      id: "Kloning halaman utama miro.com untuk melatih pembuatan tata letak web yang responsif menggunakan HTML, CSS, dan Bootstrap.",
    },
    image: "/images/miro.webp",
    imageAlt: "Cloning Miro Website screenshot",
    url: "https://ridho990.github.io/miro-cloning/",
    stack: ["HTML", "CSS", "Bootstrap", "Responsive"],
  },
  {
    id: "ft-unila-login",
    index: "10",
    title: "Redesign Website FT Unila (With Login)",
    year: "2023",
    category: "Redesign",
    typeLabel: "Redesign Website",
    description: {
      en: "Project to fulfill the assignment of a web programming course. This web contains information about the Faculty of Engineering, University of Lampung. Redesigned to address UI and UX flaws in the legacy site, complete with login authentication.",
      id: "Proyek mata kuliah pemrograman web untuk portal informasi Fakultas Teknik Universitas Lampung dengan perbaikan UI/UX menyeluruh serta fitur autentikasi login.",
    },
    image: "/images/webft.webp",
    imageAlt: "Redesign Website FT Unila with login screenshot",
    url: "https://websiteft.000webhostapp.com/index.php",
    stack: ["PHP", "HTML", "CSS", "UI/UX Redesign"],
  },
  {
    id: "ft-unila",
    index: "11",
    title: "Redesign Website FT Unila",
    year: "2023",
    category: "Redesign",
    typeLabel: "Redesign Website",
    description: {
      en: "Project to fulfill the assignment of a web programming course. This web contains information about the Faculty of Engineering, University of Lampung, redesigned to improve visual hierarchy and user experience.",
      id: "Proyek desain ulang portal informasi Fakultas Teknik Universitas Lampung untuk meningkatkan keterbacaan visual, navigasi, dan pengalaman pengguna.",
    },
    image: "/images/webft.webp",
    imageAlt: "Redesign Website FT Unila screenshot",
    url: "https://ridho990.github.io/ft-unila/index.html",
    stack: ["HTML", "CSS", "JavaScript", "UI/UX Redesign"],
  },
  {
    id: "slicing-figma-two",
    index: "12",
    title: "Slicing Figma Two",
    year: "2023",
    category: "Slicing",
    typeLabel: "Slicing Website",
    description: {
      en: "A layout training project translating a Figma design reference into a clean landing page website with precise spacing and structure.",
      id: "Proyek latihan slicing desain Figma menjadi landing page sederhana dengan fokus pada ketepatan tata letak dan proporsi desain.",
    },
    image: "/images/slicingf2.webp",
    imageAlt: "Slicing Figma Two landing page screenshot",
    url: "https://candid-shortbread-dfd1c5.netlify.app",
    stack: ["Figma", "HTML", "CSS", "Layout"],
    note: "Desktop",
  },
  {
    id: "tribute-website",
    index: "13",
    title: "Tribute Website",
    year: "2023",
    category: "Submission",
    typeLabel: "Submission",
    description: {
      en: "A course certification submission project featuring a biographical tribute page about Mr. Soeharto, the second president of Indonesia.",
      id: "Proyek submission sertifikasi pelatihan berupa halaman biografi tokoh yang membahas Bapak Soeharto sebagai Presiden kedua Republik Indonesia.",
    },
    image: "/images/soeharto.webp",
    imageAlt: "Tribute Website biographical page screenshot",
    url: "https://splendid-lokum-b35954.netlify.app",
    stack: ["HTML", "CSS", "Typography"],
    note: "Desktop",
  },
  {
    id: "documentation-website",
    index: "14",
    title: "Documentation Website",
    year: "2023",
    category: "Submission",
    typeLabel: "Submission",
    description: {
      en: "A certification submission project built as a structured technical documentation website covering basic syntax of the Kotlin programming language.",
      id: "Proyek submission sertifikasi pelatihan berbentuk website dokumentasi teknis yang membahas sintaks dasar bahasa pemrograman Kotlin.",
    },
    image: "/images/documen.webp",
    imageAlt: "Kotlin Documentation Website screenshot",
    url: "https://amazing-gelato-ab5b31.netlify.app",
    stack: ["HTML", "CSS", "Kotlin Docs"],
  },
  {
    id: "carefood-uiux",
    index: "15",
    title: "Carefood",
    year: "2023",
    category: "UI/UX",
    typeLabel: "UI/UX",
    description: {
      en: "A mobile application prototype for healthy food recommendations and nutritional consultations, designed around strong UI/UX principles to solve real user needs.",
      id: "Prototipe aplikasi mobile rekomendasi makanan sehat dan konsultasi gizi yang dirancang berdasarkan prinsip UI/UX untuk menjawab kebutuhan pengguna.",
    },
    image: "/images/carefood.png",
    imageAlt: "Carefood mobile UI/UX prototype screen",
    imageFit: "contain-light",
    url: "https://www.figma.com/proto/WoafYmTKcgiuP5T4IQomIv/Carefood-Uyee?page-id=0%3A1&type=design&node-id=3-18&viewport=-1889%2C365%2C0.52&scaling=scale-down&starting-point-node-id=1%3A2",
    stack: ["Figma", "Prototype", "Mobile UI/UX"],
  },
  {
    id: "slicing-figma-one",
    index: "16",
    title: "Slicing Figma One",
    year: "2022",
    category: "Slicing",
    typeLabel: "Slicing Website",
    description: {
      en: "A hands-on design-to-code exercise slicing a Figma landing page reference into HTML and CSS while practicing responsive layout fundamentals.",
      id: "Proyek latihan menerjemahkan referensi desain Figma ke dalam website landing page untuk melatih ketepatan layout HTML & CSS.",
    },
    image: "/images/slicingf1.webp",
    imageAlt: "Slicing Figma One landing page screenshot",
    url: "https://whimsical-paprenjak-1adacb.netlify.app/",
    stack: ["Figma", "HTML", "CSS", "Landing Page"],
  },
  {
    id: "bookshelf-apps",
    index: "17",
    title: "Bookshelf Apps",
    year: "2021",
    category: "Submission",
    typeLabel: "Submission",
    description: {
      en: "A course completion submission web app to plan, track, and manage a personal reading list with persistent browser LocalStorage.",
      id: "Aplikasi web submission pelatihan untuk merencanakan, mencatat, dan menghapus daftar bacaan buku dengan penyimpanan permanen LocalStorage.",
    },
    image: "/images/bookshelf.webp",
    imageAlt: "Bookshelf Apps web application screenshot",
    url: "https://ridho473.github.io/book_shelf/",
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
  },
  {
    id: "my-first-website",
    index: "18",
    title: "My First Website",
    year: "2021",
    category: "Submission",
    typeLabel: "Submission",
    description: {
      en: "My very first semantic website built to complete a foundational web course submission using clean HTML, CSS, and JavaScript.",
      id: "Website semantik pertama yang saya buat untuk menyelesaikan submission pelatihan dasar web menggunakan HTML, CSS, dan JavaScript.",
    },
    image: "/images/firstWeb.webp",
    imageAlt: "My First Website semantic blog screenshot",
    url: "https://ridho473.github.io/blog_sederhana/",
    stack: ["Semantic HTML", "CSS", "JavaScript"],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@ridho990",
    url: "https://github.com/ridho990",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Ridho Ahmad Fauzi",
    url: "https://www.linkedin.com/in/ridho-ahmad-fauzi-80a288222/",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ridho_ahmadf",
    url: "https://www.instagram.com/ridho_ahmadf/",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Ridho AF",
    url: "https://web.facebook.com/ridho.af.5494/",
  },
];
