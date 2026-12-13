import type { BlogCategorySection } from "../../_content/blog-posts/blog-posts.types";
import BlogHubCard from "../blog-hub-card";

const BlogCategorySections = ({ categories }: { categories: BlogCategorySection[] }) => (
  <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pb-16 pt-12 md:gap-16 md:px-6 md:pb-20 md:pt-14">
    {categories.map((category) => (
      <section key={category.slug} id={category.slug} aria-label={category.title} className="flex scroll-mt-28 flex-col gap-6 py-0">
        <h2 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">{category.title}</h2>
        <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:-mx-6 md:scroll-px-6 md:px-6 [&::-webkit-scrollbar]:hidden">
          {category.posts.map((post) => (
            <li key={post.slug} className="w-4/5 shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <BlogHubCard post={post} />
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export default BlogCategorySections;
