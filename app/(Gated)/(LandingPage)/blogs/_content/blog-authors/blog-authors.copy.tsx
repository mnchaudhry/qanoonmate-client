import type { BlogAuthorProfile } from "./blog-authors.types";
import { assetUrl } from "@/lib/assets";

export const BLOG_AUTHORS: BlogAuthorProfile[] = [
  {
    slug: "hira-khan",
    name: "Hira Khan",
    role: "Writer, family law",
    avatar: assetUrl("authors/hira-khan.webp"),
    bio: "Hira writes QanoonMate's guides on marriage, divorce and inheritance: what the law says and what to do next, in plain words.",
  },
  {
    slug: "ahmed-raza",
    name: "Ahmed Raza",
    role: "Writer, criminal law",
    avatar: assetUrl("authors/ahmed-raza.webp"),
    bio: "Ahmed writes about criminal law and police procedure in Pakistan: FIRs, bail and what happens at each step of a case.",
  },
];

export const BLOG_AUTHOR_PAGE_COPY = {
  home: "Home",
  blog: "Blog",
  postsTitle: "Posts",
  writtenBy: "Written by",
  disclaimer: "This post is general information, not legal advice on your case. For that,",
  lawyerLink: "talk to a lawyer",
};
