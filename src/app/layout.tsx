import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahul Chandra | Software Engineer · AI & Cloud Developer",
  description:
    "Portfolio of Rahul Chandra Padamuttam. Software Engineer & AI/Cloud Developer. Certified in Oracle Cloud Infrastructure (OCI) and Google Gemini.",
  keywords: [
    "Rahul Chandra",
    "Software Engineer",
    "AI Developer",
    "Cloud Engineer",
    "Oracle Cloud Infrastructure",
    "Google Gemini",
    "Machine Learning",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Rahul Chandra Padamuttam" }],
  openGraph: {
    title: "Rahul Chandra | Software Engineer · AI & Cloud Developer",
    description: "Building production full-stack systems, deep learning pipelines, and cloud architectures end to end.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${plusJakartaSans.variable} ${playfairDisplay.variable}`}>
      <body className="bg-[#050505] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
