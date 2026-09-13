import Image from "next/image";
import Link from "next/link";
import Monogram from "./monogram";
import StarRating from "./starRating";
import CategoryTag from "./categoryTag";
import { Clock } from "lucide-react";

function BlogCard({ blog }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_50px_-30px_oklch(0.5_0.2_262/0.6)]">
      <Link
        href={`/blog/${blog.id}`}
        className="relative block aspect-16/10 overflow-hidden"
      >
        <Image
          src={blog.cover || "/placeholder.svg"}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <CategoryTag
            category={blog.category}
            className="bg-background/85 backdrop-blur-sm"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{blog.date}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {blog.readTime} min
          </span>
        </div>

        <h3 className="text-pretty font-serif text-xl font-semibold leading-snug tracking-tight">
          <Link
            href={`/blog/${blog.id}`}
            className="transition-colors group-hover:text-primary"
          >
            {blog.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {blog.excerpt}
        </p>
        {blog.author && (
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <div className="flex items-center gap-2.5">
              <Monogram
                initials={blog.author?.initials}
                color={blog.author?.color}
                className="h-8 w-8 text-xs"
              />
              <div className="leading-tight">
                <p className="text-sm font-medium text-foreground">
                  {blog.author?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {blog.author?.role}
                </p>
              </div>
            </div>
            <StarRating rating={blog.rating} showValue={false} size={14} />
          </div>
        )}
      </div>
    </article>
  );
}
export default BlogCard;
