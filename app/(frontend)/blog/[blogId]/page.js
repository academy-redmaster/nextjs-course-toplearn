import { notFound } from "next/navigation";

const BlogDetialsPage = async ({ params }) => {
  const { blogId } = await params;
  if (blogId > 100) {
    notFound();
  }
  return <div>BlogDetialsPage - {blogId}</div>;
};

export const generateMetadata = async ({ params }) => {
  const { blogId } = await params;
  return {
    title: `Blog Details - ${blogId}`,
    description: `This is the details page for blog ${blogId}`,
  };
};

export default BlogDetialsPage;
