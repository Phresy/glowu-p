import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlowUp Beauty Studio | Hair, Nails & Makeup in Ghana",
  description:
    "Book hair braiding, wig installation, nails, makeup & more via WhatsApp. Fast, professional, and affordable beauty services at GlowUp Beauty Studio.",
  keywords: [
    "hair salon Ghana",
    "braiding salon Accra",
    "wig installation",
    "nail salon",
    "makeup artist",
    "beauty studio booking",
  ],
  openGraph: {
    title: "GlowUp Beauty Studio",
    description: "Beautiful hair & nails made easy — book in seconds on WhatsApp.",
    type: "website",
  },
  themeColor: "#f43f5e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
