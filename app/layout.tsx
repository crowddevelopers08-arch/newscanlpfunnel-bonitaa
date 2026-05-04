import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Grow Medico — AI Hair Analysis & Treatment",
  description:
    "Get a personalised hair loss diagnosis and treatment plan in under 2 minutes. Trusted by 50,000+ patients. AI-powered scalp analysis by certified dermatologists.",
  keywords: "hair loss treatment, hair fall solution, hair regrowth, alopecia, hair analysis, dermatologist",
  openGraph: {
    title: "Grow Medico — Stop Hair Loss. Regrow Your Confidence.",
    description: "Personalised AI-powered hair analysis and treatment plans.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
