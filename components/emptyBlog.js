import { FileText} from "lucide-react";

const EmptyBlogs = () => {
  return (
    <div className="flex min-h-125 items-center justify-center px-6">
      <div className="relative text-center">
        <div className="relative mx-auto mb-8 h-36 w-32 rotate-[-4deg] rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.2)] dark:border-zinc-800 dark:bg-zinc-900">
          <div className="absolute right-0 top-0 h-10 w-10 overflow-hidden rounded-bl-xl border-b border-l border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="absolute -right-5 -top-5 h-10 w-10 rotate-45 bg-white dark:bg-zinc-900" />
          </div>
          <div className="absolute left-6 right-6 top-14 space-y-3">
            <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800" />
            <div className="h-2 w-3/4 rounded-full bg-zinc-100 dark:bg-zinc-800" />
            <div className="h-2 w-1/2 rounded-full bg-zinc-100 dark:bg-zinc-800" />
          </div>
          <div className="absolute -bottom-4 -right-4 flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
            <FileText size={21} strokeWidth={1.5} className="text-red-500" />
          </div>
        </div>
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          No blogs yet
        </h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Nothing has been published here.
        </p>
        <div className="mx-auto mt-6 flex items-center justify-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <span className="h-1.5 w-6 rounded-full bg-red-500" />
          <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        </div>
      </div>
    </div>
  );
};

export default EmptyBlogs;
