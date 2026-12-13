import { BLOG_HUB_FEATURED_ANCHOR_ID } from "../blog-hub-hero/blog-hub-hero.constants";
import BlogHubFeaturedLead from "../blog-hub-featured-lead";
import BlogHubFeaturedSide from "../blog-hub-featured-side";
import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";

type BlogHubFeaturedProps = {
  posts: BlogPost[];
};

const BlogHubFeatured = ({ posts }: BlogHubFeaturedProps) => {
  const [lead, ...side] = posts;
  if (!lead) return null;

  return (
    <section id={BLOG_HUB_FEATURED_ANCHOR_ID} className="scroll-mt-32 bg-background py-8 md:py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight text-foreground md:text-3xl">Featured</h2>
        <div className="flex flex-col gap-5 md:flex-row">
          <BlogHubFeaturedLead post={lead} />
          {side.length > 0 ? (
            <div className="flex flex-1 flex-col gap-5">
              {side.map((post) => (
                <BlogHubFeaturedSide key={post.slug} post={post} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default BlogHubFeatured;
