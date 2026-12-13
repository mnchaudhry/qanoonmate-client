import BlogAuthor from "../blog-author";
import BlogMarkdown from "../blog-markdown";
import { splitIntro } from "../blog-markdown/blog-markdown.utils";
import BlogToc from "../blog-toc";

const BlogBody = ({ markdown, authorSlug }: { markdown: string; authorSlug: string }) => {
  const { intro, body } = splitIntro(markdown);

  return (
    <section className="bg-background px-4 pb-16 pt-2 md:px-6 md:pb-20 md:pt-4">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <BlogToc markdown={markdown} />
          </div>
        </aside>
        <article className="flex min-w-0 flex-col lg:col-span-8 lg:col-start-5">
          {intro && (
            <div className="mb-2">
              <BlogMarkdown markdown={intro} lead />
            </div>
          )}
          <BlogMarkdown markdown={body} />
          <BlogAuthor authorSlug={authorSlug} />
        </article>
      </div>
    </section>
  );
};

export default BlogBody;
