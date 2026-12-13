import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import type { BlogSearchEntry } from "../../_content/blog-posts/blog-posts.types";
import { searchBlogPosts } from "./blog-hub-search.utils";

export const useBlogHubSearch = (entries: BlogSearchEntry[]) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const results = searchBlogPosts(entries, query);
  const showResults = isOpen && query.trim().length > 0;

  const clearSearch = () => {
    setQuery("");
    setIsOpen(false);
  };

  const closeResults = () => setIsOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsOpen(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") setIsOpen(false);
  };

  return { query, setQuery, results, showResults, setIsOpen, clearSearch, closeResults, handleSubmit, handleKeyDown };
};
