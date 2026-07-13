import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/sanity/lib/fetch";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `${settings.title} — Friseursalon in ${settings.address?.city ?? "Lindau"}`,
    description:
      settings.seoDescription ??
      "Friseur Hanne in Lindau-Reutin: Haarschnitt, Farbe, Styling.",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-nebelweiss text-seeblau">
        {children}
      </body>
    </html>
  );
}
