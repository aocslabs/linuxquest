import localFont from "next/font/local";

// Hurufnya ikut di repo (lisensi di src/huruf/OFL.txt), jadi membangun LinuxQuest tidak perlu internet.
export const huruf = localFont({ src: "../huruf/geist.woff2", weight: "100 900", variable: "--font-geist-sans" });
export const hurufKode = localFont({ src: "../huruf/geist-mono.woff2", weight: "100 900", variable: "--font-geist-mono" });
export const judul = localFont({ src: "../huruf/gabarito.woff2", weight: "400 900", variable: "--font-gabarito" });
