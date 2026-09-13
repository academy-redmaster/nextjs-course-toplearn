import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const CategoryCard = ({ item }) => {
  return (
    <Link
      href={`/category/${item.slug}`}
      className="group relative isolate flex min-h-80 flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
    >
      {/* Accent artwork */}
      <div
        className="absolute -right-16 -top-16 -z-10 size-64 rounded-full opacity-20 blur-2xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-35"
        style={{ backgroundColor: item.accent }}
      />

      <div
        className="absolute -right-10 -top-10 -z-10 size-44 rounded-full border-28 opacity-10 transition-all duration-700 group-hover:rotate-45 group-hover:scale-110"
        style={{ borderColor: item.accent }}
      />

      {/* Header */}
      <div className="flex items-start justify-between">
        <span
          className="inline-flex rounded-full border px-3 py-1.5 text-xs font-medium"
          style={{
            borderColor: `${item.accent}40`,
            color: item.accent,
            backgroundColor: `${item.accent}10`,
          }}
        >
          {item.name}
        </span>

        <div className="flex size-11 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-sm transition-all duration-500 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
          <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Main content */}
      <div className="mt-auto">
        <div
          className="mb-5 h-1 w-10 rounded-full transition-all duration-500 group-hover:w-16"
          style={{ backgroundColor: item.accent }}
        />

        <h3 className="max-w-[85%] font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          {item.name}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
          {item.description}
        </p>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ backgroundColor: item.accent }}
      />
    </Link>
  );
};

export default CategoryCard;
