import type { MetadataRoute } from "next";
import { SITUS } from "@/lib/situs";

// Semua boleh dirayapi: halaman akun memakai noindex, dan itu hanya terbaca kalau tidak ditutup di sini.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITUS}/sitemap.xml` };
}
