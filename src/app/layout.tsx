import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Background from "../components/Background";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Arioyns | Innovative Software Solutions",
    template: "%s | Arioyns"
  },
  description: "Innovative Software Solutions for Modern Businesses. Premium web development, mobile apps, and business automation.",
  keywords: ["software solutions", "web development", "mobile apps", "business automation", "Arioyns", "tech agency"],
  authors: [{ name: "Arioyns Team" }],
  creator: "Arioyns",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arioyns.com",
    title: "Arioyns | Innovative Software Solutions",
    description: "Innovative Software Solutions for Modern Businesses.",
    siteName: "Arioyns",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arioyns | Innovative Software Solutions",
    description: "Innovative Software Solutions for Modern Businesses.",
    creator: "@arioyns",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Background />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
