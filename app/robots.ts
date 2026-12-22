import { SITE_ORIGIN } from "@/lib/site-metadata.constants";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_ORIGIN;

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin/*", "/client/*", "/lawyer/*", "/auth/*", "/api/*", "/_next/*", "/static/*"] },
      { userAgent: "Googlebot", allow: "/", disallow: ["/admin/*", "/client/*", "/lawyer/*", "/auth/*", "/api/*"] },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
