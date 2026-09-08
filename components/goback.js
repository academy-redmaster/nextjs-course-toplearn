"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.refresh()}
      type="button"
      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border-2 border-black bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-foreground/30 hover:bg-foreground hover:text-background"
    >
      <span className="flex size-7 items-center justify-center rounded-full border border-border/70 transition-all duration-300 group-hover:-translate-x-1 group-hover:border-background/30">
        <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
      </span>

      <span className="pr-1">Go back</span>
    </button>
  );
}
