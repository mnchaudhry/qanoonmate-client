import type { BlogPost } from "../../_content/blog-posts/blog-posts.types";
import BlogHubCard from "../blog-hub-card";

const RelatedBlogs = ({ posts }: { posts: BlogPost[] }) => {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="keep-reading" className="bg-background px-4 pb-16 pt-4 md:px-6 md:pb-20 md:pt-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <h2 id="keep-reading" className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
          Keep reading
        </h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <BlogHubCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RelatedBlogs;
