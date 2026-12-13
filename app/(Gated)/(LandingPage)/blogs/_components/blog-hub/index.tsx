import StructuredData from "@/components/structured-data";
import { BLOG_HUB_FEATURED_ANCHOR_ID, BLOG_HUB_TOP_ANCHOR_ID } from "../blog-hub-hero/blog-hub-hero.constants";
import BlogCategorySections from "../blog-category-sections";
import BlogHubFeatured from "../blog-hub-featured";
import BlogHubHero from "../blog-hub-hero";
import BlogHubNav from "../blog-hub-nav";
import { blogBreadcrumbStructuredData, blogHubStructuredData, getBlogCategories, getBlogPosts, toSearchEntries } from "../../_content/blog-posts/blog-posts.utils";

const BlogHub = () => {
  const posts = getBlogPosts();
  const categories = getBlogCategories();
  const navItems = [
    { id: BLOG_HUB_TOP_ANCHOR_ID, label: "All" },
    { id: BLOG_HUB_FEATURED_ANCHOR_ID, label: "Featured" },
    ...categories.map((category) => ({ id: category.slug, label: category.title })),
  ];

  return (
    <div className="bg-background">
      <StructuredData data={blogHubStructuredData()} />
      <StructuredData data={blogBreadcrumbStructuredData()} />
      <BlogHubHero entries={toSearchEntries(posts)} />
      <BlogHubNav items={navItems} />
      <BlogHubFeatured posts={posts} />
      <BlogCategorySections categories={categories} />
    </div>
  );
};

export default BlogHub;
