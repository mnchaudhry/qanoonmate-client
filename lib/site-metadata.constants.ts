import { assetUrl } from "@/lib/assets";

export const SITE_BRAND = "QanoonMate";

export const SITE_TITLE_LIMIT = 60;

export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "");

export const SITE_SHARE_IMAGE = { url: assetUrl("brand/og-image.jpeg"), width: 1200, height: 630, alt: "QanoonMate, legal AI for Pakistan" };
