import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AURA Physiotherapy Rehabilitation Centre | Mattannur, Kannur",
  description:
    "AURA Physiotherapy Rehabilitation Centre offers expert physiotherapy with No Surgery & No Medicine. Specialized in Orthopedic, Neuro, Pediatric, Geriatric & Women's Health rehab. Home visits available. Mattannur, Kannur, Kerala.",
  keywords: [
    "physiotherapy",
    "rehabilitation",
    "Mattannur",
    "Kannur",
    "Kerala",
    "pain management",
    "orthopedic rehab",
    "neuro rehab",
    "sports injury",
    "home physiotherapy",
  ],
  openGraph: {
    title: "AURA Physiotherapy Rehabilitation Centre",
    description:
      "Living with Pain isn't Necessary. Specialized physiotherapy with No Surgery & No Medicine.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
