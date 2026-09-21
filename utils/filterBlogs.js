export function filterBlogs(blogs, filters) {
  const { category, filter, rating } = filters;
  let result = blogs;
  if (category) {
    result = result.filter((post) => post.category === category);
  }
  if (rating && !Number.isNaN(Number(rating))) {
    result = result.filter((post) => post.rating >= Number(rating));
  }
  if (filter === "featured") {
    result = result.filter((post) => post.featured);
  }
  if (filter === "archived") {
    result = result.filter((post) => post.archived);
  }
  if (filter === "liked") {
    result = [...result].sort((a, b) => b.likes - a.likes);
  }
  if (filter === "latest") {
    result = [...result].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return result;
}


