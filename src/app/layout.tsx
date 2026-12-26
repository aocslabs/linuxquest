import type { Metadata } from "next";
import "./globals.css";
import { huruf, hurufKode } from "@/lib/huruf";
import { SITUS } from "@/lib/situs";
import { MemphisBg } from "@/components/memphis-bg";

export const metadata: Metadata = {
  metadataBase: new URL(SITUS),
  title: { default: "LinuxQuest", template: "%s | LinuxQuest" },
  description: "Belajar DevOps dari Linux dasar sampai DevSecOps, ala petualangan RPG.",
  openGraph: {
    siteName: "LinuxQuest",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Penguin petualang di pulau Tanah Terminal, LinuxQuest" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${huruf.variable} ${hurufKode.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MemphisBg />{children}
      </body>
    </html>
  );
}
