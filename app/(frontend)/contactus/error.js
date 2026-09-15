"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function ErrorBoundray(props) {
  console.log("🚀 ~ ErrorBoundray ~ props:", props);
  const router = useRouter();
  const reloadPage = () => {
    startTransition(() => {
      router.refresh();
      props.reset();
    });
  };
  return (
    <div className="w-full h-125 flex flex-col items-center justify-center gap-8">
      <h1>contact use Error page - {props.error.message}</h1>
      <button
        onClick={() => reloadPage()}
        className=" group relative rounded-xl bg-black px-6 py-3 font-medium text-white shadow-lg shadow-black/20 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/25 active:translate-y-1 active:scale-95 active:shadow-sm"
      >
        <span className="transition-opacity group-active:opacity-70">
          Click me
        </span>
      </button>
    </div>
  );
}
