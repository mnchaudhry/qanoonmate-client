import StructuredData from "@/components/structured-data";
import { blogBreadcrumbStructuredData, blogHubStructuredData, getBlogCategories, getBlogPosts, toSearchEntries } from "../../_content/blog-posts/blog-posts.utils";
import BlogCategorySections from "../blog-category-sections";
import BlogHubHero from "../blog-hub-hero";
import BlogHubSearch from "../blog-hub-search";

const BlogHub = () => {
  const posts = getBlogPosts();

  return (
    <div className="bg-background">
      <StructuredData data={blogHubStructuredData()} />
      <StructuredData data={blogBreadcrumbStructuredData()} />
      <BlogHubHero featured={posts[0]} />
      <div className="px-6 md:px-10">
        <BlogHubSearch entries={toSearchEntries(posts)} />
      </div>
      <BlogCategorySections categories={getBlogCategories()} />
    </div>
  );
};

export default BlogHub;
