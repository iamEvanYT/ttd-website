import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { PostSummary } from "@/lib/blog";
import { cn } from "@/lib/utils";

function PostMeta({ post, className }: { post: PostSummary; className?: string }) {
  return (
    <p className={cn("flex items-center", className)}>
      <time dateTime={post.isoDate}>{post.date}</time>
      <span className="mx-2 opacity-50">·</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" aria-hidden />
        {post.readingTime} min read
      </span>
    </p>
  );
}

/** The newest post: its artwork with the title on top. `className` sets the card's shape. */
export function FeaturedPostCard({ post, sizes, className }: { post: PostSummary; sizes: string; className?: string }) {
  return (
    <Link href={`/post/${post.slug}`} className="group block h-full rounded-[2rem]">
      <article className={cn("relative isolate flex items-end overflow-hidden rounded-[2rem] bg-black", className)}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes={sizes}
          priority
          className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        <div className="flex w-full flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between md:p-10">
          <div>
            {post.tag && (
              <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                {post.tag}
              </span>
            )}
            <h3 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-5xl">{post.title}</h3>
            <PostMeta post={post} className="mt-3 text-sm text-white/70" />
          </div>
          <span className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 font-semibold text-black transition-transform group-hover:-translate-y-0.5 sm:self-auto">
            Read post
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    </Link>
  );
}

export function PostCard({ post, sizes }: { post: PostSummary; sizes: string }) {
  return (
    <Link href={`/post/${post.slug}`} className="group block h-full rounded-2xl">
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-bold tracking-tight">{post.title}</h3>
          {post.description && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.description}</p>}
          <div className="mt-auto flex items-center justify-between pt-4 text-muted-foreground">
            <PostMeta post={post} className="text-xs" />
            <ArrowRight className="h-4 w-4 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
          </div>
        </div>
      </article>
    </Link>
  );
}

/** A compact post: a small picture next to the title and date. */
export function PostRow({ post }: { post: PostSummary }) {
  return (
    <Link href={`/post/${post.slug}`} className="group flex items-center gap-4 rounded-2xl border bg-card p-3 transition-colors hover:border-primary/40">
      <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-32 xl:w-36">
        <Image src={post.image} alt="" fill sizes="160px" className="object-cover" />
      </div>
      <div>
        <h3 className="font-display font-bold tracking-tight xl:text-lg">{post.title}</h3>
        <time dateTime={post.isoDate} className="mt-1 block text-xs text-muted-foreground">{post.date}</time>
      </div>
    </Link>
  );
}
