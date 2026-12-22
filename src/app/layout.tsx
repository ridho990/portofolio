import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ridho AF — Web Developer & UI/UX Portfolio",
  description:
    "Portfolio of Ridho Ahmad Fauzi (Ridho AF), a passionate web developer crafting responsive interfaces, website redesigns, and user-centered web experiences.",
  keywords: [
    "Ridho Ahmad Fauzi",
    "Ridho AF",
    "Web Developer",
    "Frontend Developer",
    "Portfolio",
    "UI/UX",
    "Next.js",
  ],
  authors: [{ name: "Ridho Ahmad Fauzi" }],
  openGraph: {
    title: "Ridho AF — Web Developer & UI/UX Portfolio",
    description:
      "Explore featured web development projects, website redesigns, and UI/UX prototypes by Ridho Ahmad Fauzi.",
    type: "website",
  },
};

const clientInitScript = `
(function() {
  try {
    var storedTheme = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var storedLang = localStorage.getItem('portfolio-lang');
    if (storedLang === 'id' || storedLang === 'en') {
      document.documentElement.lang = storedLang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: clientInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink selection:bg-accent-soft">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
