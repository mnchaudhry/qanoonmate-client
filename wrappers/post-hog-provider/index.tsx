"use client";

import { PostHogProvider as PHProvider } from "posthog-js/react";
import { type ReactNode } from "react";
import { posthog } from "@/lib/posthog";
import PostHogAuthSync from "../post-hog-auth-sync";
import PostHogPageView from "../post-hog-page-view";
import { usePostHogProvider } from "./use-post-hog-provider";

export default function PostHogProvider({ children }: { children: ReactNode }) {
  usePostHogProvider();


  return (
    <PHProvider client={posthog}>
      <PostHogPageView />
      <PostHogAuthSync />
      {children}
    </PHProvider>
  );
}
