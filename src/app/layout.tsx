import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Insightogram | Turning Data Into Revenue",
  description:
    "Insightogram delivers end-to-end data, development, and performance marketing solutions that enable ambitious organizations to scale faster and achieve predictable, revenue-driven growth.",
  keywords: [
    "data analytics",
    "web development",
    "mobile app development",
    "performance marketing",
    "business automation",
    "consulting",
  ],
  authors: [{ name: "Insightogram" }],
  openGraph: {
    title: "Insightogram | Turning Data Into Revenue",
    description:
      "End-to-end data, development, and performance marketing solutions for ambitious organizations.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Insightogram | Turning Data Into Revenue",
    description:
      "End-to-end data, development, and performance marketing solutions for ambitious organizations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
