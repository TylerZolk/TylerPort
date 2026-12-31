import type { Metadata, Viewport } from "next";
import { Bowlby_One, Sofia_Sans } from "next/font/google";
import "./globals.css";

const stunt = Bowlby_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-stunt",
});

const text = Sofia_Sans({
  subsets: ["latin"],
  variable: "--font-text",
});

const description =
  "Tyler Zolkos studies computer science at the University of South Carolina and is open to jobs in software, product, cybersecurity and AI.";

export const metadata: Metadata = {
  title: {
    default: "Tyler Zolkos, software and cybersecurity",
    template: "%s | Tyler Zolkos",
  },
  description,
  openGraph: { title: "Tyler Zolkos", description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#8c0f1c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${stunt.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
