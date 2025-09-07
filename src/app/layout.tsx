import type { Metadata } from "next";
import { Fira_Code, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohd Syahmi Abdul Karim's Portfolio | Terminal Interface",
  description: "Interactive terminal-style portfolio showcasing my skills, projects, and experience as a Computer Science student.",
  keywords: ["portfolio", "developer", "computer science", "web development", "terminal", "interactive"],
  authors: [{ name: "Mohd Syahmi" }],
  creator: "Mohd Syahmi",
  openGraph: {
    title: "Mohd Syahmi Abdul Karim's Portfolio | Terminal Interface",
    description: "Interactive terminal-style portfolio showcasing my skills, projects, and experience.",
    type: "website",
    locale: "en_MY",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohd Syahmi Abdul Karim's Portfolio | Terminal Interface",
    description: "Interactive terminal-style portfolio showcasing my skills, projects, and experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Mohamad Syahmi bin Abdul Karim",
    "jobTitle": "Computer Science Student & Web Developer",
    "description": "Final year Computer Science (Netcentric) student at UiTM with expertise in web and mobile app development.",
    "url": "https://syahmi-karim.vercel.app",
    "sameAs": [
      "https://www.linkedin.com/in/mohdsyahmiabdulkarim/",
      "https://github.com/mohdsyahmiiii"
    ],
    "knowsAbout": [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Python",
      "Flutter",
      "Web Development",
      "Mobile Development",
      "Laravel"
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Universiti Teknologi MARA (UiTM)"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${firaCode.variable} ${jetBrainsMono.variable} antialiased bg-black text-white overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
