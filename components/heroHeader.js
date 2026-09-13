import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
// import imageUrl from "@/public/heroheaderImg.png"
import Image from "next/image"

const HeroHeader = () => {

  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1600px] items-center px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="w-full">
          {/* Top hero Header */}
          <div className="mb-10 flex items-center justify-between gap-6 sm:mb-14 lg:mb-16">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-mono text-[10px] text-primary">01</span>
              <span className="h-px w-8 bg-border sm:w-16" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-muted-foreground sm:text-[10px]">
                Welcome to RedBlog
              </span>
            </div>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground sm:block">
              Ideas / Technology / Culture
            </span>
          </div>

          {/* Main Content Center */}
          <div className="relative">
            {/* Desktop vertical label */}
            <div className="absolute -left-8 top-1/2 hidden -translate-y-1/2 xl:flex xl:items-center xl:gap-4">
              <span className="[writing-mode:vertical-rl] text-[9px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
                Explore ideas worth knowing
              </span>
              <div className="h-32 w-px bg-border">
                <div className="h-1/3 w-px bg-primary" />
              </div>
            </div>

            {/* Heading  */}
            <div className="relative z-20 max-w-312">
              <h1 className="font-serif text-[clamp(4rem,11vw,11.5rem)] font-medium leading-[0.78] tracking-[-0.075em]">
                <span className="block">Think</span>
                <span className="ml-[10vw] block italic text-primary sm:ml-[12vw]">
                  beyond
                </span>
                <span className="block">
                  <span className="relative inline-block">
                    <span className="relative z-20">.</span>
                    <span className="absolute left-[0.45em] top-[0.08em] -z-10 whitespace-nowrap text-[0.42em] font-sans font-normal tracking-[-0.04em] text-muted-foreground/20">
                      Discover
                    </span>
                  </span>
                </span>
              </h1>
            </div>

            {/* image section */}
            <div className=" relative z-10 mt-10 ml-auto aspect-16/10 w-full overflow-hidden rounded-[1.5rem] sm:mt-12 sm:aspect-16/8 sm:rounded-[2rem] lg:absolute lg:right-[3%] lg:top-[7%] lg:mt-0 lg:aspect-4/5 lg:w-[31vw] lg:max-w-470px">
              <Image
                src="/heroheaderImg.png"
                alt="RedBlog featured story"
                className=" object-cover grayscale transition-all duration-1000 ease-out hover:scale-105 hover:grayscale-0"
                fill={true}
                preload={true}
              />

              {/* Image overlays */}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
          </div>

          {/* Bottom section */}
          <div className=" relative z-30 mt-12 grid gap-8 sm:mt-14 sm:gap-10 lg:mt-16 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  About RedBlog
                </span>
              </div>

              <p className="text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                RedBlog is a place for ideas worth exploring — from technology
                and creativity to culture, people, and the changing world around
                us.
              </p>
            </div>

            {/* CTA */}
            <Link
              href="/blog"
              className="group relative mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-foreground/80 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:scale-110 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:h-32 sm:w-32 lg:self-auto"
            >
              {/* Rotating outer line */}
              <span className="absolute -inset-2 rounded-full border border-dashed border-foreground/20 transition-all duration-1000 ease-linear group-hover:rotate-180 group-hover:border-primary/40" />
              {/* Orbit dot */}
              <span className="absolute -top-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary transition-all duration-700 group-hover:top-1/2 group-hover:left-[calc(100%-0.5rem)] group-hover:scale-125" />
              {/* Inner circle */}
              <span className="absolute inset-2 rounded-full border border-border/50 transition-all duration-700 group-hover:scale-[0.88] group-hover:border-primary-foreground/20" />

              {/* Center content */}
              <span className="relative z-10 flex flex-col items-center gap-2">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] transition-transform duration-500 group-hover:-translate-y-1">
                  Explore
                </span>

                <span className="flex h-6 w-6 items-center justify-center overflow-hidden">
                  <ArrowUpRight className="h-4 w-4 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-125" />
                </span>
              </span>
              {/* Hover sweep */}
              <span className="absolute inset-0 rounded-full bg-primary-foreground/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </Link>
          </div>

          {/* Mobile bottom metadata */}
          <div className="mt-10 flex items-center justify-between border-t border-border pt-5 sm:mt-12 lg:hidden">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              Journal / 2026
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
              Stories for curious minds.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroHeader;
