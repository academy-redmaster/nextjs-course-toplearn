"use client";

import { Layers3, SlidersHorizontal, Sparkles, Star, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FilterDropdown from "./filterDropdown-custom";

function BlogFilters({ categories }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // current filter
  const category = searchParams.get("category") ?? "";
  const filter = searchParams.get("filter") ?? "";
  const rating = searchParams.get("rating") ?? "";

  // update filter
  function updateParams(key, value) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.push(newUrl);
  }

  // clear filter
  function clearFilters() {
    router.push(pathname);
  }

  // category options
  const categoryOptions = [
    {
      label: "All categories",
      value: "",
    },

    ...categories.map((category) => ({
      label: category.name,
      value: category.slug,
    })),
  ];

  // fiter options
  const filterOptions = [
    {
      label: "All stories",
      value: "",
    },
    {
      label: "Featured",
      value: "featured",
    },
    {
      label: "Archived",
      value: "archived",
    },
    {
      label: "Most liked",
      value: "liked",
    },
    {
      label: "Latest",
      value: "latest",
    },
  ];

  // rating options 
  const ratingOptions = [
    {
      label: "Any rating",
      value: "",
    },
    {
      label: "4+ stars",
      value: "4",
    },
    {
      label: "4.5+ stars",
      value: "4.5",
    },
    {
      label: "4.8+ stars",
      value: "4.8",
    },
    {
      label: "4.9+ stars",
      value: "4.9",
    },
  ];

  // HAS ACTIVE FILTER
  const hasFilter = Boolean(category) || Boolean(filter) || Boolean(rating);

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-2">
        {/* filter title */}
        <div className="mr-1 flex h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </span>

          <span className="hidden sm:block">Filter</span>
        </div>

        {/* category  */}
        <FilterDropdown
          label="Category"
          value={category}
          options={categoryOptions}
          onChange={(value) => updateParams("category", value)}
          active={Boolean(category)}
          icon={<Layers3 className="h-4 w-4" />}
        />

        {/* filter */}
        <FilterDropdown
          label="Filter"
          value={filter}
          options={filterOptions}
          onChange={(value) => updateParams("filter", value)}
          active={Boolean(filter)}
          icon={<Sparkles className="h-4 w-4" />}
        />

        {/* rating */}
        <FilterDropdown
          label="Rating"
          value={rating}
          options={ratingOptions}
          onChange={(value) => updateParams("rating", value)}
          active={Boolean(rating)}
          icon={<Star className="h-4 w-4" />}
        />

        {/* clear */}
        {hasFilter && (
          <button
            type="button"
            onClick={clearFilters}
            className="ml-1 inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* active filter */}

      {hasFilter && (
        <div className="mt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Active filters:
          </div>

          <div className="flex flex-wrap gap-2">
            {category && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {categories.find((c) => c.slug === category)?.name || category}
                <button
                  type="button"
                  onClick={() => updateParams("category", "")}
                  className="ml-1 h-4 w-4 rounded-full bg-primary/20 hover:bg-primary/30"
                >
                  ×
                </button>
              </span>
            )}

            {filter && (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {filter === "featured" && "Featured"}
                {filter === "archived" && "Archived"}
                {filter === "liked" && "Most Liked"}
                {filter === "latest" && "Latest"}
                <button
                  type="button"
                  onClick={() => updateParams("filter", "")}
                  className="ml-1 h-4 w-4 rounded-full bg-secondary-foreground/20 hover:bg-secondary-foreground/30"
                >
                  ×
                </button>
              </span>
            )}

            {rating && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
                {rating}+ stars
                <button
                  type="button"
                  onClick={() => updateParams("rating", "")}
                  className="ml-1 h-4 w-4 rounded-full bg-green-500/20 hover:bg-green-500/30"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogFilters;
