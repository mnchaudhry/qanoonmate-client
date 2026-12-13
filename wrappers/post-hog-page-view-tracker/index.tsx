"use client";

import { usePostHogPageViewTracker } from "../post-hog-page-view/use-post-hog-page-view";

const PostHogPageViewTracker = (): null => {
  usePostHogPageViewTracker();
  return null;
};

export default PostHogPageViewTracker;
