import Link from "next/link";

const BlogPage = async () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl underline font-semibold">List Blog</h1>
      {Array.from({ length: 10 }, (_, i) => i + 1).map((index) => (
        <div key={index}>
          <Link href={`/blog/${index}`}>Blog {index}</Link>
        </div>
      ))}
    </div>
  );
};

export default BlogPage;
