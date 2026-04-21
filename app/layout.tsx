import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "../styles/globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krishna Yadav — AI Engineer & Future Founder",
  description:
    "Physics graduate turned AI engineer. Building intelligent systems at the intersection of machine learning, quantitative finance, and hardware innovation.",
  keywords: [
    "Krishna Yadav",
    "AI Engineer",
    "Data Scientist",
    "Machine Learning",
    "Physics",
    "Quantitative Finance",
    "Portfolio",
  ],
  authors: [{ name: "Krishna Yadav" }],
  openGraph: {
    title: "Krishna Yadav — AI Engineer & Future Founder",
    description:
      "Physics graduate turned AI engineer building intelligent systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Yadav — AI Engineer & Future Founder",
    description:
      "Physics graduate turned AI engineer building intelligent systems.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="bg-black text-white font-sans antialiased">
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
