"use client";

import { usePostHogAuthSync } from "../post-hog-provider/use-post-hog-provider";

const PostHogAuthSync = (): null => {
  usePostHogAuthSync();
  return null;
};

export default PostHogAuthSync;
