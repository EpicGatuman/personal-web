import type { Metadata } from "next";
import { Geist, Spectral, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matiasmora.dev"),
  title: "Matías Mora Molina, Mathematics & Data Science",
  description:
    "Mathematician and data scientist at CFIS-UPC Barcelona, working at the seam of probability, optimization, and real systems.",
  openGraph: {
    title: "Matías Mora Molina, Mathematics & Data Science",
    description:
      "Mathematician and data scientist at CFIS-UPC Barcelona, working at the seam of probability, optimization, and real systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spectral.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg text-fg">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
