import Image from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import Zoom from "react-medium-image-zoom";
import type { Element, ElementContent } from "hast";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatISODate, getAdjacentPosts, summarizePost, type Post } from "@/lib/blog";
import { cn } from "@/lib/utils";
import "@/components/blog/image-zoom.css";
import "@/components/blog/post.css";

type BookmarkProps = {
    href?: string;
    title?: string;
    description?: string;
    author?: string;
    publisher?: string;
};

function isImage(node: ElementContent): node is Element {
    return node.type === "element" && node.tagName === "img";
}

function isBlank(node: ElementContent) {
    return node.type === "text" && !node.value.trim();
}

function Bookmark({ href, title, description, author, publisher }: BookmarkProps) {
    return (
        <a className="bookmark" href={href} target="_blank" rel="noopener noreferrer">
            <div className="bookmark-content">
                <div className="bookmark-title">{title}</div>
                {description && <div className="bookmark-description">{description}</div>}
                {(author || publisher) && (
                    <div className="bookmark-metadata">
                        {author && <span>{author}</span>}
                        {publisher && <span>{publisher}</span>}
                    </div>
                )}
            </div>
        </a>
    );
}

const components = {
    p: ({ node, children, ...props }) => {
        const content = node?.children.filter((child) => !isBlank(child)) ?? [];

        if (content.length > 0 && content.every(isImage)) {
            // Several images in one paragraph are a gallery row
            if (content.length > 1) {
                return <div className="gallery-row">{children}</div>;
            }

            // A lone image is an image card, its title is the caption
            const caption = content[0].properties.title;
            return (
                <figure>
                    {children}
                    {caption && <figcaption>{String(caption)}</figcaption>}
                </figure>
            );
        }

        return <p {...props}>{children}</p>;
    },
    img: ({ node, src, alt, title, ...props }) => (
        <Zoom zoomMargin={15}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt ?? ""} loading="lazy" {...props} />
        </Zoom>
    ),
    a: ({ node, href, children, ...props }) => {
        const external = href?.startsWith("http");
        return (
            <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...props}>
                {children}
            </a>
        );
    },
    bookmark: ({ node, ...props }: BookmarkProps & { node?: Element }) => <Bookmark {...props} />,
} as Partial<Components>;

function AdjacentPost({ label, post, className }: { label: string; post: Post; className?: string }) {
    const { slug, title, image } = summarizePost(post);
    return (
        <Link href={`/post/${slug}`} className={cn("group flex items-center gap-4 rounded-2xl border bg-card p-3 transition-colors hover:border-primary/40", className)}>
            <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40">
                <Image src={image} alt="" fill sizes="160px" className="object-cover" />
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-display font-bold tracking-tight transition-colors group-hover:text-primary sm:text-lg">{title}</p>
            </div>
        </Link>
    );
}

export function BlogPost({ post }: { post: Post }) {
    const { older, newer } = getAdjacentPosts(post.slug);

    return (
        <main className="flex-1 pb-20">
            <article className="gh-article">
                <header className="mx-auto max-w-5xl px-4 pt-10 md:px-6 md:pt-14">
                    <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                        <ArrowLeft className="size-4" aria-hidden />
                        Dev Blog
                    </Link>
                    <h1 className="article-title mt-5">{post.title}</h1>
                    <p className="mt-4 text-muted-foreground">
                        <time dateTime={post.publishedAt}>{formatISODate(post.publishedAt)}</time>
                        {post.author && <> by {post.author}</>}
                    </p>
                    {post.image && (
                        <Image
                            src={post.image}
                            alt={post.imageAlt ?? ""}
                            width={1920}
                            height={1080}
                            sizes="(min-width: 1024px) 976px, 100vw"
                            priority
                            className="article-image"
                        />
                    )}
                </header>
                <section className="gh-content">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>
                        {post.content}
                    </ReactMarkdown>
                </section>
            </article>
            <nav aria-label="More updates" className="mx-auto grid max-w-5xl gap-4 px-4 md:grid-cols-2 md:px-6">
                {older && <AdjacentPost label="Previous update" post={older} />}
                {newer && <AdjacentPost label="Next update" post={newer} className="md:col-start-2 md:flex-row-reverse md:text-right" />}
            </nav>
        </main>
    );
}
