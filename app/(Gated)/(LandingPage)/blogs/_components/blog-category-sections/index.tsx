import BlogHubCard from "../blog-hub-card";
import type { BlogCategorySection } from "../../_content/blog-posts/blog-posts.types";

type BlogCategorySectionsProps = {
  categories: BlogCategorySection[];
};

const BlogCategorySections = ({ categories }: BlogCategorySectionsProps) => (
  <>
    {categories.map((category) => (
      <section key={category.slug} id={category.slug} aria-label={category.title} className="scroll-mt-32 bg-background py-8 md:py-10">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{category.title}</h2>
          <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            {category.posts.map((post) => (
              <li key={post.slug} className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
                <BlogHubCard post={post} badge={category.title} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    ))}
  </>
);

export default BlogCategorySections;
