import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Write a blog post",
  description: "Draft a QanoonMate article in the browser. The draft stays on this computer until you submit it.",
};

const WriteBlogLayout = ({ children }: { children: ReactNode }) => children;

export default WriteBlogLayout;
