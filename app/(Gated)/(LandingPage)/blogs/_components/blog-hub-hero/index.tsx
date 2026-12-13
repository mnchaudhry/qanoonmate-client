import Link from "next/link";
import { BLOG_HUB_DESCRIPTION, BLOG_HUB_HOME_LINK, BLOG_HUB_HOME_TAIL, BLOG_HUB_TITLE } from "./blog-hub-hero.copy";
import { BLOG_HUB_TOP_ANCHOR_ID } from "./blog-hub-hero.constants";
import BlogHubSearch from "../blog-hub-search";
import type { BlogSearchEntry } from "../../_content/blog-posts/blog-posts.types";

type BlogHubHeroProps = {
  entries: BlogSearchEntry[];
};

const BlogHubHero = ({ entries }: BlogHubHeroProps) => (
  <section id={BLOG_HUB_TOP_ANCHOR_ID} className="scroll-mt-16 bg-background px-4 pb-6 pt-28 text-center md:px-6 md:pb-8 md:pt-32">
    <div className="mx-auto max-w-6xl">
      <h1 className="mx-auto max-w-4xl text-balance font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">{BLOG_HUB_TITLE}</h1>
      <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg">
        {BLOG_HUB_DESCRIPTION}{" "}
        <Link href="/" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
          {BLOG_HUB_HOME_LINK}
        </Link>{" "}
        {BLOG_HUB_HOME_TAIL}
      </p>
      <div className="mt-8">
        <BlogHubSearch entries={entries} />
      </div>
    </div>
  </section>
);

export default BlogHubHero;
