"use client";

import { useState } from "react";
import { ChevronDown, ArrowUpRight, Sparkles, HelpCircle } from "lucide-react";
import Link from "next/link";
import { faqs } from "@/utils/faqs";

const categoryIcons = {
  "About RedBlog": "01",
  "Content & Publishing": "02",
  Contributing: "03",
  "Account & Comments": "04",
  "Pricing & Access": "05",
  "Updates & Newsletter": "06",
  "Comments & Moderation": "07",
  Features: "08",
  "Navigation & Categories": "09",
  "Mobile Experience": "10",
  "Support & Feedback": "11",
  "Technology Stack": "12",
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", ...new Set(faqs.map((faq) => faq.category))];

  const filteredFaqs =
    activeCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden py-28">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-primary/[0.035] blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {/* ───────────────── HEADER ───────────────── */}

        <header className="mb-20 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full border border-border bg-background">
                <HelpCircle className="size-4 text-primary" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Knowledge / 01
              </span>
            </div>

            <h2 className="max-w-xl text-5xl font-semibold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
              Questions,
              <br />
              <span className="text-muted-foreground/50">answered.</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Everything you need to know about RedBlog, from publishing stories
              to joining the conversation.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex size-2 rounded-full bg-primary animate-pulse" />
              {faqs.length} questions · Updated regularly
            </div>
          </div>
        </header>

        {/* ───────────────── CONTENT ───────────────── */}

        <div className="grid gap-16 lg:grid-cols-[240px_1fr]">
          {/* Category Navigation */}

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Browse topics
            </p>

            <nav className="flex gap-2 overflow-x-auto pb-3 lg:block lg:space-y-1 lg:overflow-visible">
              {categories.map((category) => {
                const active = activeCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      setOpenIndex(0);
                    }}
                    className={`group flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm transition-all lg:w-full lg:rounded-lg ${
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {category !== "all" && (
                      <span
                        className={`font-mono text-[10px] ${
                          active
                            ? "text-background/50"
                            : "text-muted-foreground/50"
                        }`}
                      >
                        {categoryIcons[category]}
                      </span>
                    )}

                    {category === "all" ? "All questions" : category}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* FAQ */}
          <div className="min-w-0">
            <div className="border-t border-border">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <article
                    key={`${faq.category}-${index}`}
                    className={`group border-b border-border transition-colors duration-300 ${
                      isOpen ? "bg-secondary/35" : ""
                    }`}
                  >
                    <button
                      onClick={() => toggleQuestion(index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start gap-5 px-4 py-7 text-left sm:px-6 sm:py-8"
                    >
                      {/* Number */}
                      <span
                        className={`mt-1 hidden w-8 shrink-0 font-mono text-xs transition-colors sm:block ${
                          isOpen ? "text-primary" : "text-muted-foreground/40"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="mb-3 flex items-center gap-2">
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                              isOpen
                                ? "text-primary"
                                : "text-muted-foreground/60"
                            }`}
                          >
                            {faq.category}
                          </span>
                        </div>

                        <h3
                          className={`text-xl font-medium tracking-tight transition-colors sm:text-2xl ${
                            isOpen
                              ? "text-foreground"
                              : "text-foreground/80 group-hover:text-foreground"
                          }`}
                        >
                          {faq.question}
                        </h3>

                        {/* Answer */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-out ${
                            isOpen
                              ? "mt-6 grid-rows-[1fr] opacity-100"
                              : "mt-0 grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="min-h-0 overflow-hidden">
                            <div className="max-w-2xl border-l-2 border-primary/30 pl-5">
                              <p className="text-base leading-7 text-muted-foreground sm:text-lg">
                                {faq.answer}
                              </p>

                              {faq.details && (
                                <div className="mt-6 flex gap-3 rounded-xl bg-background/70 p-4">
                                  <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />

                                  <div>
                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                                      Good to know
                                    </p>

                                    <p className="text-sm leading-6 text-muted-foreground">
                                      {faq.details}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div
                        className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-primary bg-primary text-primary-foreground"
                            : "border-border text-muted-foreground group-hover:border-foreground/30 group-hover:text-foreground"
                        }`}
                      >
                        <ChevronDown className="size-4" />
                      </div>
                    </button>

                    {/* Active progress */}
                    <div className="h-px w-full overflow-hidden">
                      <div
                        className={`h-full bg-primary transition-transform duration-700 origin-left ${
                          isOpen ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* ───────────────── BOTTOM CTA ───────────────── */}
        <div className="mt-28 overflow-hidden rounded-[2rem] bg-foreground text-background">
          <div className="relative px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full border border-background/10" />
            <div className="pointer-events-none absolute -right-8 top-12 size-40 rounded-full border border-background/10" />
            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-background/40">
                  Still curious?
                </p>
                <h3 className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                  Your question might be
                  <span className="text-background/40"> worth asking.</span>
                </h3>
                <p className="mt-5 max-w-xl text-base leading-7 text-background/60">
                  Can`t find what you`re looking for? Reach out to the RedBlog
                  team or keep exploring the stories.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
                >
                  Ask a question
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center rounded-full border border-background/20 px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-background/10"
                >
                  Explore stories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
