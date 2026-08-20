import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bestorespeace AI - Create Better Ads & Product Content With AI",
  description:
    "Generate high-converting advertising copy and product descriptions in seconds. Built for global e-commerce sellers, marketers, and digital creators.",
  keywords: [
    "AI Ad Generator",
    "Product Description Generator",
    "Facebook Ad Writer",
    "E-commerce AI",
    "TikTok Script Writer",
    "Bestorespeace AI",
  ],
  openGraph: {
    title: "Bestorespeace AI - AI Ad & Product Content Platform",
    description: "Generate high-converting ad copy and e-commerce listings in seconds with Gemini AI.",
    url: "https://bestorespeace.ai",
    siteName: "Bestorespeace AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bestorespeace AI - AI Ad & Product Content Platform",
    description: "High-converting advertising copy and product content generated in seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
