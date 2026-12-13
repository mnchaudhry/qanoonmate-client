"use client";

import { Suspense } from "react";
import PostHogPageViewTracker from "../post-hog-page-view-tracker";

export default function PostHogPageView() {
  return (
    <Suspense fallback={null}>
      <PostHogPageViewTracker />
    </Suspense>
  );
}
