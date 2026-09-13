import Link from "next/link";
import HeroHeader from "@/components/heroHeader";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { getAllAuthors, getAllCategories, getAllStories } from "@/utils/data";
import BlogCard from "@/components/blogCard";
import CategoryCard from "@/components/categoryCard";

export default async function HomePage() {
  const stories = await getAllStories();
  const storiesLatest = stories.slice(0, 3);
  const authors = await getAllAuthors()
  const categories = await getAllCategories();
  let blogWithAuthor = storiesLatest.map((story) => {
    let author = authors.find((author) => author.id === story.authorId);
    if (!author) return null;
    return {
      ...story,
      author,
    };
  });

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroHeader />

        {/* Latest Blog */}
        <section className="container mx-auto px-5 py-10">
          {/* Header Latest Blog */}
          <div className="flex flex-col gap-6 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className=" text-sm font-semibold uppercase tracking-wider text-primary">
                The latest
              </p>
              <h2 className=" mt-2 font-serif text-3xl font-semibold tracking-tight">
                Fresh from the journal
              </h2>
            </div>
          </div>
          {/* only 3 blog cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {blogWithAuthor.map((story) => (
              <BlogCard key={story.id} blog={story} />
            ))}
          </div>
          {/*  Browse All */}
          <div className="mt-10 flex justify-center">
            <Link
              href="/blog"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                }),
                "gap-2 px-5",
              )}
            >
              Browse all stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Categories section*/}
        <section className="container mx-auto px-5 py-10">
          <h2 className=" font-serif text-3xl font-semibold tracking-tight">
            Explore by topic
          </h2>
          <p className="mt-2 text-muted-foreground">
            Six threads we keep pulling on.
          </p>

          <div className=" mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} item={category} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
export const metadata = {
  title: "Home Page",
};
