import Link from "next/link";
import BlogCard from "./blogCard";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { getAllAuthors, getAllStories } from "@/utils/data";

const BlogList = async () => {
  const stories = await getAllStories();
  const authors = await getAllAuthors();
  const storiesLatest = stories.slice(0, 3);
  let blogWithAuthor = storiesLatest.map((story) => {
    let author = authors.find((author) => author.id === story.authorId);
    if (!author) return null;
    return {
      ...story,
      author,
    };
  });
  return (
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
  );
};

export default BlogList;
