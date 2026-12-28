import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div>
      <h1>Page one</h1>
      <Link href="/photo/p2">Page 2</Link>
      <hr />
      <Link href="/p3">Page 3</Link>
      <hr />
      <Link href="/blog">blog</Link>
    </div>
  );
};

export default Page;
