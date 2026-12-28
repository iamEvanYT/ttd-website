"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { FeaturedPostCard, PostCard } from "@/components/blog/post-card";
import type { PostSummary } from "@/lib/blog";

/** All posts, newest first, with a search. The newest one is featured unless you're searching. */
export function Posts({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const isSearching = words.length > 0;
  const results = posts.filter((post) => {
    const text = `${post.title} ${post.month}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const featured = isSearching ? undefined : results[0];
  const rest = featured ? results.slice(1) : results;

  return (
    <div className="space-y-6">
      <div className="relative mx-auto mb-10 max-w-md">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search updates"
          aria-label="Search updates"
          className="h-12 w-full rounded-full border border-input bg-card pl-12 pr-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p role="status" className="sr-only">
          {isSearching && `${results.length} updates found`}
        </p>
      </div>

      {featured && (
        <FeaturedPostCard post={featured} sizes="100vw" className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" />
      )}

      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      )}

      {results.length === 0 && (
        <p className="py-16 text-center text-lg text-muted-foreground">
          {isSearching
            ? <>No updates match “{query.trim()}”. Try a shorter word, or a month like “July”.</>
            : "No posts found"}
        </p>
      )}
    </div>
  );
}
