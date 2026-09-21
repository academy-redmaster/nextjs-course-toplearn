import { getAllAuthors, getAllStories } from "@/utils/data";
import BlogCard from "./blogCard";
import { filterBlogs } from "@/utils/filterBlogs";
import EmptyBlogs from "./emptyBlog";

const StoriesList = async ({ searchParams }) => {
  const queryParams = await searchParams;
  const categoryParam = queryParams.category;
  const filterParam = queryParams.filter;
  const ratingParam = queryParams.rating;

  const filterParams = {
    category: categoryParam,
    filter: filterParam,
    rating: ratingParam,
  };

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

  const filteredBlog = filterBlogs(blogWithAuthor, filterParams);
  return (
    <section className="container mx-auto px-5 py-8">
      {filteredBlog.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBlog.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        <EmptyBlogs />
      )}
    </section>
  );
};

export default StoriesList;
