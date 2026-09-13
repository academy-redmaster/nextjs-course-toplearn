import { cn } from "@/lib/utils";

const categories = [
  {
    slug: 'design',
    name: 'Design',
    description:
      'Systems, type and the quiet decisions behind interfaces people love.',
    accent: 'oklch(0.5 0.2 262)',
  },
  {
    slug: 'technology',
    name: 'Technology',
    description: 'How the tools we build reshape the way we think and work.',
    accent: 'oklch(0.62 0.15 250)',
  },
  {
    slug: 'culture',
    name: 'Culture',
    description: 'Cities, architecture and the stories our surroundings tell.',
    accent: 'oklch(0.55 0.1 290)',
  },
  {
    slug: 'travel',
    name: 'Travel',
    description: 'Slow journeys and the places that stay with you.',
    accent: 'oklch(0.7 0.12 235)',
  },
  {
    slug: 'food',
    name: 'Food',
    description: 'Seasonal cooking, rituals and the pleasure of a shared table.',
    accent: 'oklch(0.6 0.14 150)',
  },
  {
    slug: 'business',
    name: 'Business',
    description: 'Building products and teams with taste and patience.',
    accent: 'oklch(0.45 0.16 275)',
  },
]

function categoryName(slug) {
  return categories.find((c) => c.slug === slug)?.name ?? slug
}

function CategoryTag({ category, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary",
        className,
      )}
    >
      {categoryName(category)}
    </span>
  );
}
export default CategoryTag