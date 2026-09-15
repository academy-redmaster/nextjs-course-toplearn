"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Code2, Home, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ErrorBoundary({ error, reset }) {
  console.error(error);
  const router = useRouter();
  const reloadPage = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8f8fc] text-slate-950">
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 lg:px-10">
        {/* Main */}
        <section className="flex flex-1 items-center py-12 lg:py-20">
          <div className="grid w-full items-center gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-rose-200/70 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
                Something went wrong
              </div>

              {/* Heading */}
              <h1 className="max-w-2xl font-serif text-6xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
                Oops!
                <br />
                Something went <span className="text-rose-500">wrong.</span>
                error app folder
              </h1>

              {/* Error details */}
              <div className="mt-12 max-w-xl border-t border-slate-200 pt-6">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Code2 className="h-3.5 w-3.5" />
                  Error message
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/60 p-4 font-mono text-xs leading-6 text-slate-500 shadow-sm backdrop-blur-md">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />

                  <p className="break-all">
                    {error?.message || "Unknown error occurred."}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  onClick={() => reloadPage()}
                  className="group inline-flex items-center gap-3 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-950/10 transition-all hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
                  Try Again
                </button>

                <Link
                  href="/"
                  className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white"
                >
                  <Home className="h-4 w-4" />
                  Go Home
                </Link>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative flex min-h-105 items-center justify-center lg:min-h-150">
              {/* Glow */}
              <div className="absolute h-90 w-90 rounded-full bg-violet-200/40 blur-3xl sm:h-112 sm:w-md" />

              {/* Decorative circles */}
              <div className="absolute right-[10%] top-[12%] h-32 w-32 rounded-full border border-white/80 bg-pink-200/30 backdrop-blur-sm" />

              <div className="absolute bottom-[15%] left-[8%] h-20 w-20 rounded-full bg-rose-100/70 blur-sm" />

              {/* Robot image */}
              <div className="relative w-full max-w-155">
                <Image
                  src="/error.png"
                  alt="Something went wrong"
                  width={900}
                  height={700}
                  priority
                  className="h-auto w-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
