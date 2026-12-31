import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolioData";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const SITE_URL = "https://kru-ohn-academic-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${portfolioData.profile.fullName} (${portfolioData.profile.nickname}) | Academic Portfolio & e-PA`,
  description: `เว็บไซต์รวบรวมผลงานทางวิชาการ สื่อการสอน นวัตกรรม เกียรติบัตร และเอกสารประเมิน วPA/SAR ของ${portfolioData.profile.fullName} ${portfolioData.profile.academicRank} ${portfolioData.profile.schoolName}`,
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: SITE_URL,
    siteName: `${portfolioData.profile.fullName} (${portfolioData.profile.nickname})`,
    title: `${portfolioData.profile.fullName} (${portfolioData.profile.nickname}) | Academic Portfolio & e-PA`,
    description: `${portfolioData.profile.academicRank} ${portfolioData.profile.subjectSpecialty} · ${portfolioData.profile.schoolShortName}`,
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 1500,
        alt: `${portfolioData.profile.fullName} (${portfolioData.profile.nickname})`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.profile.fullName} (${portfolioData.profile.nickname}) | Academic Portfolio & e-PA`,
    description: `${portfolioData.profile.academicRank} · ${portfolioData.profile.schoolShortName}`,
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={notoSansThai.variable}>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
