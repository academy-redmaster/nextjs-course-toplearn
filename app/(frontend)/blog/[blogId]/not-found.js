"use client";
import { usePathname } from "next/navigation";

const NotFoundPage = () => {
  const pathname = usePathname();
  const blogId = pathname.split("/")[2];
  console.log("🚀 ~ NotFoundPage ~ blogId:", blogId);
  return (
    <div>
      <h1>NotFoundPage - blogId page</h1>
      <h3>the blogId = {blogId} not Found , please try again</h3>
    </div>
  );
};

export default NotFoundPage;
