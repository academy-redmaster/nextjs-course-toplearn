import CategoryTag from "@/components/categoryTag";
import Monogram from "@/components/monogram";
import PostGallery from "@/components/postGallery";
import StarRating from "@/components/starRating";
import { getAllAuthors, getStory } from "@/utils/data";
import { ArrowLeft, Link2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const BlogDetialsPage = async ({ params }) => {
  const { blogId } = await params;
  const story = await getStory(blogId);
  const authors = await getAllAuthors();
  if (!story || !authors) {
    return notFound();
  }

  const author = authors.find((author) => {
    return author.id === story.authorId;
  });
  const blog = {
    ...story,
    author,
  };
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* ARTICLE */}
        <article className="mx-auto max-w-3xl px-5 pt-10 pb-4">
          {/* BACK */}
          <Link
            href="/blog"
            className=" inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            All Blogs
          </Link>
          {/* HEADER */}
          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <CategoryTag category={blog.category} />

              <span className="text-sm text-muted-foreground">
                {blog.date}
                {" · "}
                {blog.readTime} min read
              </span>

              {blog.archived && (
                <span className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                  Archived
                </span>
              )}
            </div>

            <h1 className=" mt-4 text-balance font-serif text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
              {blog.title}
            </h1>

            <p className=" mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {blog.excerpt}
            </p>

            {/* AUTHOR + RATING */}
            <div className=" mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
              <div className="flex items-center gap-3">
                <Monogram
                  initials={blog.author.initials}
                  color={blog.author.color}
                  className="h-11 w-11 text-sm"
                />

                <div className="leading-tight">
                  <p className="font-medium">{blog.author.name}</p>

                  <p className="text-sm text-muted-foreground">
                    {blog.author.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-0.5 sm:items-end">
                <StarRating rating={blog.rating} />

                <span className="text-xs text-muted-foreground">
                  Reader review
                </span>
              </div>
            </div>
          </header>
          {/* COVER */}
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-secondary">
            <div className="relative aspect-video">
              <Image
                src={blog.cover || "/placeholder.svg"}
                alt={blog.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                preload
              />
            </div>
          </figure>
          {/*  LIKE + SHARE + ARCHIVE */}
          post action section
          {/*  CONTENT / DESCRIPTION */}
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-foreground/90">
            {blog.content.map((para, index) => (
              <p key={`${blog.id}-paragraph-${index}`} className="text-pretty">
                {index === 0 && (
                  <span className="float-left mr-3 mt-1 font-serif text-6xl font-semibold leading-none text-primary">
                    {para.charAt(0)}
                  </span>
                )}
                {index === 0 ? para.slice(1) : para}
              </p>
            ))}
          </div>
          {/* GALLERY */}
          {blog.gallery.length > 0 && (
            <PostGallery images={blog.gallery} title={blog.title} />
          )}
          {/* TAGS */}
          {blog.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className=" rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
          {/* LINKED RESOURCES */}
          {blog.links.length > 0 && (
            <aside className=" mt-10 rounded-xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <Link2 className="h-4 w-4 text-primary" />
                Linked in this story
              </h2>
              <ul className="mt-3 space-y-2">
                {blog.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className=" inline-flex items-center gap-1.5 text-sm text-primary underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
          {/* AUTHOR */}
          <section className=" mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-secondary/40 p-6 sm:flex-row sm:items-start">
            <Monogram
              initials={blog.author.initials}
              color={blog.author.color}
              className="h-14 w-14 shrink-0 text-base"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Written by
              </p>
              <h3 className=" mt-1 font-serif text-xl font-semibold tracking-tight">
                {blog.author.name}
              </h3>
              <p className="text-sm text-primary">{blog.author.role}</p>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {blog.author.bio}
              </p>
            </div>
          </section>
          {/* COMMENTS */}
          comment section
        </article>
      </main>
    </div>
  );
};

export const generateMetadata = async ({ params }) => {
  const { blogId } = await params;
  const story = await getStory(blogId);

  return {
    title: `${story.title}`,
    description: `${story.excerpt}`,
  };
};

export default BlogDetialsPage;
