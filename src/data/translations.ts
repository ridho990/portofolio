import type { Locale } from "@/components/LanguageProvider";
import type {
  ExperienceCategory,
  ProjectCategory,
  TechCategory,
} from "@/data/portfolio";

export type LocalizedText = string | { en: string; id: string };

export function pickText(value: LocalizedText, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      home: string;
      about: string;
      techStack: string;
      experience: string;
      portfolio: string;
      contact: string;
      cta: string;
    };
    hero: {
      greeting: string;
      discussCta: string;
      resumeCta: string;
      followMe: string;
    };
    about: {
      eyebrow: string;
      badgeRole: string;
      downloadResume: string;
      viewExperience: string;
    };
    tech: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      hint: string;
      categories: Record<TechCategory, string>;
    };
    experience: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      educationEyebrow: string;
      educationHeading: string;
      gpaLabel: string;
      categories: Record<ExperienceCategory, string>;
    };
    projects: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      preview: string;
      close: string;
      openLive: string;
      confidentialLabel: string;
      confidentialNote: string;
      associatedWith: string;
      categories: Record<ProjectCategory, string>;
    };
    recentPosts: {
      eyebrow: string;
      heading: string;
      subtitle: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      directEmail: string;
      copy: string;
      copied: string;
      socialProfiles: string;
      formTitle: string;
      formSubtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      validationError: string;
      sendButton: string;
      draftReadyTitle: string;
      draftReadyBody: string;
      writeAnother: string;
    };
    footer: {
      builtWith: string;
      backToTop: string;
    };
  }
> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      techStack: "Tech Stack",
      experience: "Experience",
      portfolio: "Portfolio",
      contact: "Contact",
      cta: "Get in Touch",
    },
    hero: {
      greeting: "I'M",
      discussCta: "Let's Discuss",
      resumeCta: "Resume",
      followMe: "Follow Me",
    },
    about: {
      eyebrow: "About Me",
      badgeRole: "Frontend & UI/UX Redesign",
      downloadResume: "Download Resume",
      viewExperience: "View Experience",
    },
    tech: {
      eyebrow: "Tech Stack",
      heading: "Technologies & Tools I Build With",
      subtitle:
        "Modern technologies and tools I use to design, build, and deliver fast, responsive web interfaces.",
      hint: "Hover over any card to pause the marquee, or select a category to highlight related skills.",
      categories: {
        All: "All",
        Frontend: "Frontend",
        Styling: "Styling",
        Design: "Design",
        Tools: "Tools",
      },
    },
    experience: {
      eyebrow: "Journey & Experience",
      heading: "Work Experience, Internships & Training",
      subtitle:
        "My track record across frontend development, mentoring, laboratory teaching, and certified bootcamp programs.",
      educationEyebrow: "Education",
      educationHeading: "Academic Background",
      gpaLabel: "GPA",
      categories: {
        All: "All",
        Kerja: "Work Experience",
        Magang: "Internship",
        Pelatihan: "Training",
      },
    },
    projects: {
      eyebrow: "Portfolio",
      heading: "Bringing Ideas to Life through Code & Design",
      subtitle:
        "A curated collection of production industry builds, UI/UX redesigns, responsive clones, and course submissions.",
      preview: "Preview",
      close: "Close",
      openLive: "Open Live Project",
      confidentialLabel: "Confidential (NDA)",
      confidentialNote: "Private client project — live URL restricted under NDA.",
      associatedWith: "Associated with",
      categories: {
        All: "All",
        Industry: "Industry",
        Redesign: "Redesign",
        Cloning: "Cloning",
        Slicing: "Slicing",
        Submission: "Submission",
        "UI/UX": "UI/UX",
      },
    },
    recentPosts: {
      eyebrow: "Recent Posts",
      heading: "Latest Case Notes & Highlights",
      subtitle:
        "Recent featured builds focusing on responsive website cloning and UI/UX redesign.",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's Build Something Together",
      subtitle:
        "Satisfied with my work? Feel free to reach out — always open to discussing web projects, UI/UX redesigns, and collaborations.",
      directEmail: "Direct Email",
      copy: "Copy",
      copied: "Copied",
      socialProfiles: "Social Profiles",
      formTitle: "Contact me, let's make magic together",
      formSubtitle: "Send a message directly via your mail client.",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project or idea...",
      validationError:
        "Please fill in your name, email, and message before sending.",
      sendButton: "Send Message",
      draftReadyTitle: "Email draft ready!",
      draftReadyBody:
        "Your mail app should open with your message pre-filled for",
      writeAnother: "Write another message",
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS.",
      backToTop: "Back to top",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      techStack: "Tech Stack",
      experience: "Pengalaman",
      portfolio: "Portofolio",
      contact: "Kontak",
      cta: "Hubungi Saya",
    },
    hero: {
      greeting: "SAYA",
      discussCta: "Mari Diskusi",
      resumeCta: "Unduh CV",
      followMe: "Ikuti Saya",
    },
    about: {
      eyebrow: "Tentang Saya",
      badgeRole: "Frontend & Redesign UI/UX",
      downloadResume: "Unduh Resume",
      viewExperience: "Lihat Pengalaman",
    },
    tech: {
      eyebrow: "Tech Stack",
      heading: "Teknologi & Alat yang Saya Gunakan",
      subtitle:
        "Alat dan teknologi modern yang saya gunakan untuk merancang, membangun, dan menghidupkan antarmuka web yang cepat serta responsif.",
      hint: "Arahkan kursor ke kartu untuk menjeda animasi, atau pilih kategori untuk menyorot keahlian terkait.",
      categories: {
        All: "Semua",
        Frontend: "Frontend",
        Styling: "Styling",
        Design: "Desain",
        Tools: "Alat",
      },
    },
    experience: {
      eyebrow: "Perjalanan & Pengalaman",
      heading: "Pengalaman Kerja, Magang & Pelatihan",
      subtitle:
        "Rekam jejak saya di bidang pengembangan frontend, mentoring, asisten laboratorium, dan program pelatihan bersertifikat.",
      educationEyebrow: "Pendidikan",
      educationHeading: "Latar Belakang Pendidikan",
      gpaLabel: "IPK",
      categories: {
        All: "Semua",
        Kerja: "Pengalaman Kerja",
        Magang: "Magang",
        Pelatihan: "Pelatihan",
      },
    },
    projects: {
      eyebrow: "Portofolio",
      heading: "Mewujudkan Ide Menjadi Karya Kode & Desain",
      subtitle:
        "Kumpulan proyek industri/produksi, desain ulang UI/UX, kloning web responsif, dan submission pelatihan.",
      preview: "Pratinjau",
      close: "Tutup",
      openLive: "Buka Situs Live",
      confidentialLabel: "Rahasia (NDA)",
      confidentialNote: "Proyek klien bersifat rahasia (NDA) — tautan publik tidak ditampilkan.",
      associatedWith: "Terkait dengan",
      categories: {
        All: "Semua",
        Industry: "Industri",
        Redesign: "Redesign",
        Cloning: "Cloning",
        Slicing: "Slicing",
        Submission: "Submission",
        "UI/UX": "UI/UX",
      },
    },
    recentPosts: {
      eyebrow: "Postingan Terbaru",
      heading: "Sorotan & Catatan Proyek Terbaru",
      subtitle:
        "Sorotan proyek terbaru seputar kloning web responsif dan desain ulang UI/UX.",
    },
    contact: {
      eyebrow: "Kontak",
      heading: "Mari Bangun Sesuatu Bersama",
      subtitle:
        "Tertarik berkolaborasi? Silakan hubungi saya — terbuka untuk diskusi proyek web, redesign UI/UX, maupun kerja sama baru.",
      directEmail: "Email Langsung",
      copy: "Salin",
      copied: "Tersalin",
      socialProfiles: "Media Sosial",
      formTitle: "Hubungi saya, mari ciptakan karya terbaik bersama",
      formSubtitle: "Kirim pesan langsung melalui aplikasi email Anda.",
      nameLabel: "Nama",
      namePlaceholder: "Nama Anda",
      emailLabel: "Email",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan proyek atau ide Anda...",
      validationError:
        "Mohon lengkapi nama, email, dan pesan Anda sebelum mengirim.",
      sendButton: "Kirim Pesan",
      draftReadyTitle: "Draf email siap!",
      draftReadyBody:
        "Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi untuk",
      writeAnother: "Tulis pesan lain",
    },
    footer: {
      builtWith: "Dibangun dengan Next.js, TypeScript & Tailwind CSS.",
      backToTop: "Kembali ke atas",
    },
  },
};
