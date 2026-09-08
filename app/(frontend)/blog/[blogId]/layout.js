const BlogDetailsLayout = async ({ children, params }) => {
  const { blogId } = await params;
  return <>{children}</>;
};

export default BlogDetailsLayout;
