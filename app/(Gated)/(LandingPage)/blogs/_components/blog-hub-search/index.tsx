"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { useBlogHubSearch } from "./use-blog-hub-search";
import type { BlogHubSearchProps } from "./blog-hub-search.types";

const BlogHubSearch = ({ entries }: BlogHubSearchProps) => {
  const search = useBlogHubSearch(entries);

  return (
    <form onSubmit={search.handleSubmit} role="search" className="relative mx-auto w-full max-w-lg text-left">
      <label htmlFor="blog-search" className="sr-only">
        Search articles
      </label>
      <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        id="blog-search"
        type="search"
        value={search.query}
        placeholder="Search articles"
        onChange={(event) => {
          search.setQuery(event.target.value);
          search.setIsOpen(true);
        }}
        onFocus={() => search.setIsOpen(true)}
        onKeyDown={search.handleKeyDown}
        aria-expanded={search.showResults}
        aria-controls="blog-search-results"
        className="h-11 cursor-text rounded-md border-border bg-background pl-10 pr-10 text-base shadow-none placeholder:text-muted-foreground md:text-sm [&::-webkit-search-cancel-button]:appearance-none"
      />
      {search.query ? (
        <button type="button" onClick={search.clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label="Clear search">
          <X className="size-4" />
        </button>
      ) : null}
      {search.showResults ? (
        <div id="blog-search-results" className="absolute left-0 top-[calc(100%+6px)] z-50 w-full overflow-hidden rounded-lg border border-border bg-background text-left shadow-sm">
          {search.results.length > 0 ? (
            <ul>
              {search.results.map((result) => (
                <li key={result.slug} className="border-b border-border last:border-b-0">
                  <Link href={result.href} onClick={search.closeResults} className="block px-4 py-3 hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none">
                    <span className="block truncate text-sm font-medium text-foreground">{result.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{result.categoryTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-muted-foreground">No articles match that search.</p>
          )}
        </div>
      ) : null}
    </form>
  );
};

export default BlogHubSearch;
