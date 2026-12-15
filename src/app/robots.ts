import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

/**
 * Generates search engine crawler instructions (robots.txt).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
