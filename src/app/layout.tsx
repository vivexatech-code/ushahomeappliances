import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { JsonLd } from "@/components/JsonLd";
import { generateLocalBusinessSchema } from "@/lib/seo";
import { BUSINESS_INFO } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.domain),
  title: {
    default: "Varsha Home Appliances | Chimney, Stove, Hob & Mixer Grinder Repair in Bhondsi",
    template: "%s | Varsha Home Appliances",
  },
  description:
    "Expert doorstep kitchen and home appliance repair in Bhondsi, Maruti Kunj, Sohna & Gurgaon. Specializing in chimneys, gas stoves, gas hobs, and mixer grinders.",
  keywords: [
    "Home appliance repair in Bhondsi",
    "Chimney repair in Bhondsi",
    "Gas stove repair in Bhondsi",
    "Gas hob repair in Bhondsi",
    "Mixer grinder repair in Bhondsi",
    "Home appliance service in Bhondsi",
    "Chimney cleaning service Maruti Kunj",
    "Varsha Home Appliances",
  ],
  authors: [{ name: "Varsha Home Appliances" }],
  creator: "Varsha Home Appliances",
  publisher: "Varsha Home Appliances",
  formatDetection: {
    telephone: true,
    address: true,
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Varsha Home Appliances | Appliance Repair in Bhondsi, Haryana",
    description:
      "Reliable doorstep repair for chimneys, gas stoves, built-in hobs, and mixer grinders in Bhondsi, Maruti Kunj, Sohna, and Gurgaon.",
    url: BUSINESS_INFO.domain,
    siteName: BUSINESS_INFO.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Varsha Home Appliances | Appliance Repair in Bhondsi",
    description:
      "Professional kitchen appliance repair: Chimneys, Gas Stoves, Hobs, Mixer Grinders. Direct calls & WhatsApp assistance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = generateLocalBusinessSchema();

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <JsonLd schema={localBusinessSchema} />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
