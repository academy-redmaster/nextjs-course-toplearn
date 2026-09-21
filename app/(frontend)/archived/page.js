"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { use } from "react";

// const ArchivedPage = async ({searchParams}) => {
const ArchivedPage = ({ searchParams }) => {
  // const { category, name } = use(searchParams);
  // console.log("🚀 ~ ArchivedPage ~ category:", category);
  // console.log("🚀 ~ ArchivedPage ~ name:", name);
  const query = useSearchParams();
  console.log("🚀 ~ ArchivedPage ~ query:", query.get("name"));
  return (
    <div className="flex flex-col gap-4 w-full h-96 items-center justify-center">
      <h1>ArchivedPage </h1>

      <Link
        href={{
          pathname:"/archived",
          query: "name=NEXTJS",
        }}
      >
        set Query
      </Link>
    </div>
  );
};

export default ArchivedPage;
