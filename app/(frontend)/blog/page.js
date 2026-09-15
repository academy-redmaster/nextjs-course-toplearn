import BlogCard from "@/components/blogCard";
import { getAllAuthors, getAllStories } from "@/utils/data";

export const metadata = {
  title: "All Stories",
  description: "Every story from the RedBlog journal.",
};

const BlogPage = async () => {
  const stories = await getAllStories();
  const authors = await getAllAuthors();
  let blogWithAuthor = stories.map((story) => {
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
        {/* header blog page */}
        <section className="mx-auto max-w-6xl px-5 pt-14 pb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            The journal
          </p>
          <h1 className="mt-3 max-w-3xl text-balance font-serif text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Every story, in one place.
          </h1>
        </section>
        {/* stories */}
        <section className="container mx-auto px-5 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {blogWithAuthor.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default BlogPage;
