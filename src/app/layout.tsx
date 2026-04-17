import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue } from "next/font/google";
import "./globals.css";
import SchemaMarkup from "@/components/SchemaMarkup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://peelexcavationservices.netlify.app"),
  title: "Peel Excavation Services | Professional Excavation in Peel Region",
  description:
    "Expert excavation, demolition, foundation digging, and grading services across Mississauga, Brampton, and Caledon. Call (647) 501-9444 for a free quote.",
  alternates: {
    canonical: "https://peelexcavationservices.netlify.app/",
  },
  openGraph: {
    title: "Peel Excavation Services | Mississauga · Brampton · Caledon",
    description:
      "Professional excavation, demolition, foundation digging, and grading. Call (647) 501-9444 for a free quote.",
    url: "https://peelexcavationservices.netlify.app/",
    siteName: "Peel Excavation Services",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Peel Excavation Services — Peel Region, Ontario",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peel Excavation Services | Peel Region, Ontario",
    description:
      "Expert excavation, demolition & grading. Mississauga, Brampton, Caledon. Free quotes.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <head>
        <SchemaMarkup />
      </head>
      <body className="min-h-full flex flex-col bg-[#0f0f0d]">{children}</body>
    </html>
  );
}
