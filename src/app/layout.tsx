import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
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

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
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
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink selection:bg-accent-soft">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
