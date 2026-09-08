import { Copyright, Heart, NotebookPen } from "lucide-react";
import NavLink from "./navLink";

const categories = [
  {
    slug: "category=design",
    name: "Design",
    description:
      "Systems, type and the quiet decisions behind interfaces people love.",
    accent: "oklch(0.5 0.2 262)",
  },
  {
    slug: "category=technology",
    name: "Technology",
    description: "How the tools we build reshape the way we think and work.",
    accent: "oklch(0.62 0.15 250)",
  },
  {
    slug: "category=culture",
    name: "Culture",
    description: "Cities, architecture and the stories our surroundings tell.",
    accent: "oklch(0.55 0.1 290)",
  },
  {
    slug: "?category=travel",
    name: "Travel",
    description: "Slow journeys and the places that stay with you.",
    accent: "oklch(0.7 0.12 235)",
  },
];

function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container mx-auto px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <NavLink
              href="/"
              exact
              className="flex items-center gap-2"
              activeClassName=""
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <NotebookPen className="h-5 w-5" strokeWidth={2.2} />
              </span>

              <span className="font-serif text-xl font-semibold tracking-tight">
                RedBlog
              </span>
            </NavLink>

            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              An editorial journal about design, technology, culture and the
              craft of building things worth reading. New stories every week.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Categories
            </h3>

            <ul className="mt-4 space-y-2.5">
              {categories.slice(0, 4).map((c) => {
                const href = c.slug.startsWith("?")
                  ? `/blog${c.slug}`
                  : `/blog?${c.slug}`;

                return (
                  <li key={c.slug}>
                    <NavLink
                      href={href}
                      className="text-sm text-foreground/80 transition-colors hover:text-primary"
                      activeClassName="text-primary"
                    >
                      {c.name}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Journal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              The journal
            </h3>

            <ul className="mt-4 space-y-2.5">
              {["Blog", "Archived", "Contact"].map((item) => (
                <li key={item}>
                  <NavLink
                    href={`/${item.toLowerCase()}`}
                    className="text-sm text-foreground/80 transition-colors hover:text-primary"
                    activeClassName="text-primary"
                  >
                    {item}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Bottom */}
        <div className="group mt-16 border-t border-border/60 pt-5">
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {/* Left — Identity */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {/* Year */}
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <Copyright className="size-3.5" strokeWidth={1.8} />
                <span className="text-sm font-semibold text-muted-foreground">
                  {new Date().getFullYear()}
                </span>
              </div>
              <span className="h-4 w-px bg-border" />
              {/* Brand */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight">
                  RedBlog
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  / by AliShahbaz
                </span>
              </div>
            </div>

            {/* Right — Signature */}
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="relative flex items-center gap-2">
                <span className="transition-colors duration-300 group-hover:text-foreground">
                  Written slowly
                </span>
              </span>
              <span className="transition-colors duration-300 group-hover:text-foreground">
                On purpose
              </span>
              {/* Heart */}
              <span className="ml-1 inline-flex items-center justify-center">
                <Heart
                  className="size-4 transition-all duration-500 group-hover:scale-125 group-hover:fill-red-500 group-hover:text-red-500"
                  strokeWidth={2}
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
