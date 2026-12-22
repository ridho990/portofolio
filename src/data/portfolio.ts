export type ProjectCategory =
  | "All"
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
  heroTagline: string;
  heroIntro: string;
  aboutHeading: string;
  bio: string;
  resumeUrl: string;
  email: string;
  avatar: string;
  metrics: {
    value: string;
    label: string;
  }[];
}

export interface NavItem {
  id: string;
  label: string;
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
  categoryLabel: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface RecentPost {
  id: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  typeLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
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
  { id: "welcome-section", label: "Home", href: "#welcome-section" },
  { id: "about", label: "About", href: "#about" },
  { id: "tech-stack", label: "Tech Stack", href: "#tech-stack" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Portfolio", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const PROFILE: ProfileInfo = {
  name: "Ridho Ahmad Fauzi",
  shortName: "Ridho AF",
  firstName: "RIDHO AF",
  role: "Web Developer",
  heroTagline:
    "I design intuitive interfaces and develop responsive, user-centric websites.",
  heroIntro:
    "Hello, I'm Ridho Ahmad Fauzi, a Web Developer passionate about crafting clean interfaces and meaningful digital experiences.",
  aboutHeading: "Designing with Purpose, Building with Passion",
  bio: "My name is Ridho Ahmad Fauzi and I am a web developer with a strong passion for technology. I have a solid background in both designing and developing websites, and have experience working with various programming languages and web development tools.",
  resumeUrl:
    "https://drive.google.com/drive/folders/1E67BaDabCX0oZW4l4-nUFaEWZHTpftyL?usp=sharing",
  email: "fauziridho38@gmail.com",
  avatar: "/images/foto-profile.png",
  metrics: [
    { value: "10+", label: "Projects Completed" },
    { value: "3+", label: "Years Building Web" },
    { value: "UI / UX", label: "Redesign & Prototyping" },
    { value: "100%", label: "Responsive Craft" },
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
    id: "react",
    name: "React",
    category: "Frontend",
    level: "Component UI",
    color: "#0EA5E9",
    short: "RE",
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
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Styling",
    level: "Utility System",
    color: "#0284C7",
    short: "TW",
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
    id: "framer-motion",
    name: "Framer Motion",
    category: "Styling",
    level: "Micro-Interaction",
    color: "#0284C7",
    short: "FM",
  },
  {
    id: "php",
    name: "PHP",
    category: "Frontend",
    level: "Web Backend",
    color: "#475569",
    short: "PHP",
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
    id: "uiux",
    name: "UI / UX Design",
    category: "Design",
    level: "User-Centered",
    color: "#2563EB",
    short: "UX",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Tools",
    level: "Deployment",
    color: "#0F172A",
    short: "VC",
  },
];

export const EXPERIENCE_CATEGORIES: {
  id: ExperienceCategory;
  label: string;
}[] = [
  { id: "All", label: "Semua" },
  { id: "Kerja", label: "Pengalaman Kerja" },
  { id: "Magang", label: "Magang" },
  { id: "Pelatihan", label: "Pelatihan" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-freelance-web",
    category: "Kerja",
    categoryLabel: "Pengalaman Kerja",
    role: "Freelance Web Developer & UI/UX Designer",
    organization: "Independent / Project-Based",
    period: "2023 — Present",
    location: "Lampung, Indonesia · Remote",
    summary:
      "Merancang ulang tampilan web, melakukan slicing desain Figma menjadi antarmuka responsif, serta mengembangkan aplikasi web modern berfokus pada pengalaman pengguna.",
    highlights: [
      "Membangun ulang antarmuka web dengan struktur semantik, performa cepat, dan dukungan responsif lintas perangkat.",
      "Menerjemahkan prototipe Figma menjadi komponen HTML, CSS, Tailwind, dan Next.js yang rapi serta mudah dipelihara.",
    ],
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
  },
  {
    id: "exp-magang-web",
    category: "Magang",
    categoryLabel: "Magang",
    role: "Frontend Web Developer Intern",
    organization: "Fakultas Teknik — Universitas Lampung (Project & Lab)",
    period: "2023",
    location: "Bandar Lampung, Indonesia",
    summary:
      "Terlibat dalam perancangan ulang (redesign) portal informasi Fakultas Teknik Universitas Lampung termasuk pengembangan antarmuka dan alur autentikasi login.",
    highlights: [
      "Mengidentifikasi kekurangan UI/UX pada situs lama dan menyusun ulang hierarki navigasi agar informasi akademik lebih mudah diakses.",
      "Mengimplementasikan halaman utama responsif serta modul autentikasi berbasis PHP & HTML/CSS.",
    ],
    skills: ["UI/UX Redesign", "HTML/CSS", "PHP", "Bootstrap"],
  },
  {
    id: "exp-pelatihan-frontend",
    category: "Pelatihan",
    categoryLabel: "Pelatihan",
    role: "Front-End & Responsive Web Development Bootcamp",
    organization: "Dicoding Indonesia & FreeCodeCamp",
    period: "2021 — 2023",
    location: "Online · Bersertifikat",
    summary:
      "Menyelesaikan rangkaian pelatihan dan proyek submission bersertifikat meliputi pengembangan web semantik, manipulasi DOM & LocalStorage, serta dokumentasi teknis.",
    highlights: [
      "Membangun aplikasi Bookshelf Apps dengan manajemen daftar bacaan berbasis Web Storage (LocalStorage).",
      "Menyelesaikan proyek Tribute Page, Kotlin Documentation Website, dan latihan slicing landing page dari Figma.",
    ],
    skills: ["JavaScript", "Semantic HTML", "CSS Layout", "LocalStorage"],
  },
  {
    id: "exp-pelatihan-uiux",
    category: "Pelatihan",
    categoryLabel: "Pelatihan",
    role: "UI/UX Design & Interactive Prototyping",
    organization: "Pelatihan Desain Produk Digital (Carefood Case Study)",
    period: "2023",
    location: "Online · Case Study",
    summary:
      "Mempelajari proses riset kebutuhan pengguna, arsitektur informasi, wireframing, hingga pembuatan prototipe interaktif aplikasi mobile di Figma.",
    highlights: [
      "Merancang prototipe Carefood untuk rekomendasi makanan sehat dan konsultasi gizi.",
      "Menerapkan prinsip konsistensi visual, keterbacaan tipografi, dan alur navigasi yang intuitif.",
    ],
    skills: ["Figma", "Wireframing", "Prototyping", "UI/UX"],
  },
];

export const RECENT_POSTS: RecentPost[] = [
  {
    id: "post-miro-cloning",
    title: "Cloning Miro Website",
    date: "30 Juni 2023",
    tags: ["Website", "Cloning"],
    description:
      "Cloning the miro.com website especially on the first page. This website was created for practice in creating responsive websites. Built with HTML, CSS and Bootstrap.",
    image: "/images/miro.png",
    imageAlt: "Preview of Cloning Miro Website project",
    url: "https://ridho990.github.io/miro-cloning/",
  },
  {
    id: "post-ft-unila-redesign",
    title: "Redesign Website FT Unila",
    date: "12 Maret 2023",
    tags: ["Website", "Redesign"],
    description:
      "Project to fulfill the assignment of a web programming course. This web contains information about the Faculty of Engineering, University of Lampung. The reason I am doing a redesign is because there are some flaws in the old website that can be fixed in terms of UI and UX.",
    image: "/images/webft.png",
    imageAlt: "Preview of Redesign Website FT Unila project",
    url: "https://ridho990.github.io/ft-unila/html/index.html",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Redesign",
  "Cloning",
  "Slicing",
  "Submission",
  "UI/UX",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "cloning-miro",
    index: "01",
    title: "Cloning Miro Website",
    year: "2023",
    category: "Cloning",
    typeLabel: "Cloning Website",
    description:
      "Cloning the miro.com website especially on the first page. This website was created for practice in creating responsive websites. Built with HTML, CSS and Bootstrap.",
    image: "/images/miro.png",
    imageAlt: "Cloning Miro Website screenshot",
    url: "https://ridho990.github.io/miro-cloning/",
    stack: ["HTML", "CSS", "Bootstrap", "Responsive"],
  },
  {
    id: "ft-unila-login",
    index: "02",
    title: "Redesign Website FT Unila (With Login)",
    year: "2023",
    category: "Redesign",
    typeLabel: "Redesign Website",
    description:
      "Project to fulfill the assignment of a web programming course. This web contains information about the Faculty of Engineering, University of Lampung. The reason I am doing a redesign is because there are some flaws in the old website that can be fixed in terms of UI and UX.",
    image: "/images/webft.png",
    imageAlt: "Redesign Website FT Unila with login screenshot",
    url: "https://websiteft.000webhostapp.com/index.php",
    stack: ["PHP", "HTML", "CSS", "UI/UX Redesign"],
  },
  {
    id: "ft-unila",
    index: "03",
    title: "Redesign Website FT Unila",
    year: "2023",
    category: "Redesign",
    typeLabel: "Redesign Website",
    description:
      "Project to fulfill the assignment of a web programming course. This web contains information about the Faculty of Engineering, University of Lampung. The reason I am doing a redesign is because there are some flaws in the old website that can be fixed in terms of UI and UX.",
    image: "/images/webft.png",
    imageAlt: "Redesign Website FT Unila screenshot",
    url: "https://ridho990.github.io/ft-unila/index.html",
    stack: ["HTML", "CSS", "JavaScript", "UI/UX Redesign"],
  },
  {
    id: "slicing-figma-two",
    index: "04",
    title: "Slicing Figma Two",
    year: "2023",
    category: "Slicing",
    typeLabel: "Slicing Website",
    description:
      "This is a project for training, namely slicing a design into a website. In this project I focused more on how to layout with existing design references. The content of this website is a simple landing page. I learned many things from this exercise.",
    image: "/images/slicingf2.png",
    imageAlt: "Slicing Figma Two landing page screenshot",
    url: "https://candid-shortbread-dfd1c5.netlify.app",
    stack: ["Figma", "HTML", "CSS", "Layout"],
    note: "Desktop",
  },
  {
    id: "tribute-website",
    index: "05",
    title: "Tribute Website",
    year: "2023",
    category: "Submission",
    typeLabel: "Submission",
    description:
      "Is a project that becomes a requirement in the course to obtain a certificate. This website is of the biographical type, in this case the character I am discussing is Mr. Soeharto as the second president of Indonesia.",
    image: "/images/soeharto.png",
    imageAlt: "Tribute Website biographical page screenshot",
    url: "https://splendid-lokum-b35954.netlify.app",
    stack: ["HTML", "CSS", "Typography"],
    note: "Desktop",
  },
  {
    id: "documentation-website",
    index: "06",
    title: "Documentation Website",
    year: "2023",
    category: "Submission",
    typeLabel: "Submission",
    description:
      "Is a project that becomes a requirement in the course to obtain a certificate. This website is of the documentation type, in this case the programming language discussed on this website is Kotlin. However, only documentation on basic syntax.",
    image: "/images/documen.png",
    imageAlt: "Kotlin Documentation Website screenshot",
    url: "https://amazing-gelato-ab5b31.netlify.app",
    stack: ["HTML", "CSS", "Kotlin Docs"],
  },
  {
    id: "carefood-uiux",
    index: "07",
    title: "Carefood",
    year: "2023",
    category: "UI/UX",
    typeLabel: "UI/UX",
    description:
      "Is a prototype application of healthy food recommendations and nutritional consultations. Designed based on a good UI/UX concept to be able to solve user needs.",
    image: "/images/carefood.png",
    imageAlt: "Carefood mobile UI/UX prototype screen",
    url: "https://www.figma.com/proto/WoafYmTKcgiuP5T4IQomIv/Carefood-Uyee?page-id=0%3A1&type=design&node-id=3-18&viewport=-1889%2C365%2C0.52&scaling=scale-down&starting-point-node-id=1%3A2",
    stack: ["Figma", "Prototype", "Mobile UI/UX"],
  },
  {
    id: "slicing-figma-one",
    index: "08",
    title: "Slicing Figma One",
    year: "2022",
    category: "Slicing",
    typeLabel: "Slicing Website",
    description:
      "This is a project for training, namely slicing a design into a website. In this project I focused more on how to layout with existing design references. The content of this website is a simple landing page. I learned many things from this exercise.",
    image: "/images/slicingf1.png",
    imageAlt: "Slicing Figma One landing page screenshot",
    url: "https://whimsical-paprenjak-1adacb.netlify.app/",
    stack: ["Figma", "HTML", "CSS", "Landing Page"],
  },
  {
    id: "bookshelf-apps",
    index: "09",
    title: "Bookshelf Apps",
    year: "2021",
    category: "Submission",
    typeLabel: "Submission",
    description:
      "Projects to fulfill submissions in course completion. This is a website that functions to plan a reading list and can delete books from the reading list. This website uses the local storage concept, so it's really functional to use.",
    image: "/images/bookshelf.png",
    imageAlt: "Bookshelf Apps web application screenshot",
    url: "https://ridho473.github.io/book_shelf/",
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
  },
  {
    id: "my-first-website",
    index: "10",
    title: "My First Website",
    year: "2021",
    category: "Submission",
    typeLabel: "Submission",
    description:
      "This is the first semantic website that I created to complete the submission of the course I am following. This website is a simple HTML, CSS and Javascript website.",
    image: "/images/firstWeb.png",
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
