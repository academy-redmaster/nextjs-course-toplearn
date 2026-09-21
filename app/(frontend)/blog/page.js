import BlogFilters from "@/components/blogFilters";
import SpinnerComponent from "@/components/spinner";
import StoriesList from "@/components/storiesList";
import { getAllCategories } from "@/utils/data";
import { Suspense } from "react";

export const metadata = {
  title: "All Stories",
  description: "Every story from the RedBlog journal.",
};

const BlogPage = async ({ searchParams }) => {
  const categories = await getAllCategories();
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
        {/* filter  */}
        <div className="mx-auto max-w-6xl">
          <BlogFilters
            categories={categories.map((category) => ({
              slug: category.slug,
              name: category.name,
            }))}
          />
        </div>
        {/* stories */}
        <Suspense fallback={<SpinnerComponent />}>
          <StoriesList searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
};

export default BlogPage;
