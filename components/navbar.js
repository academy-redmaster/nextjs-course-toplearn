"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import NavLink from "./navLink";

import {
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  NotebookPen,
  PenLine,
  User,
  X,
} from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/archived", label: "Categories" },
  { href: "/contactus", label: "ContactUs" },
];

function NavigationBar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);



  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout
  function handleLogout() {
    console.log("Logout clicked");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <NotebookPen className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">
            RedBlog
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              exact={item.href === "/"}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeClassName="text-foreground"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center justify-center gap-3 md:flex">
          {/* Write button */}
          {user && (
            <Link
              href="/blog/create"
              className={cn(buttonVariants({ size: "lg" }), "gap-1.5 px-3")}
            >
              <PenLine className="h-4 w-4" />
              Write
            </Link>
          )}

          {/* Logged In */}
          {user ? (
            <div ref={userMenuRef} className="relative">
              {/* User Button */}
              <button
                type="button"
                onClick={() => setUserMenuOpen((value) => !value)}
                className="flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-2.5 transition-colors hover:border-primary/40 hover:bg-muted/50"
              >
                {/* Avatar */}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                  A
                </span>

                {/* Name */}
                <span className="max-w-30 truncate text-sm font-medium">
                  {user.fullname}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted-foreground transition-transform",
                    userMenuOpen && "rotate-180",
                  )}
                />
              </button>

              {/* User Dropdown */}
              {userMenuOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 overflow-hidden rounded-xl border border-border bg-background shadow-xl">
                  {/* User Details */}

                  <div className="border-b border-border p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
                        A
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          fullname
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          email
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dropdown Actions */}
                  <div className="p-2">
                    {/* Profile */}
                    <Link
                      href="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </Link>

                    {/* Logout */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Log out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            //  Not Logged In
            <Link
              href="/signin"
              className={cn(
                buttonVariants({
                  size: "lg",
                  variant: "destructive",
                }),
                "gap-1.5 px-3",
              )}
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3">
            {/* Navigation */}
            {nav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                exact={item.href === "/"}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                activeClassName="bg-muted text-foreground"
              >
                {item.label}
              </NavLink>
            ))}

            {/* Write button  */}
            {user && (
              <Link
                href="/blog/create"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({
                    size: "lg",
                  }),
                  "mt-2 w-full gap-1.5",
                )}
              >
                <PenLine className="h-4 w-4" />
                Write a story
              </Link>
            )}

            {/*  Mobile User */}
            {user ? (
              <div className="mt-2 border-t border-border pt-3">
                {/* User Info */}
                <div className="mb-2 flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                    A
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      fullname
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      email
                    </p>
                  </div>
                </div>
                {/* Profile */}
                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <User className="h-4 w-4" />
                  Profile
                </Link>

                {/* Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            ) : (
              //  Mobile Sign In
              <Link
                href="/signin"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({
                    size: "lg",
                    variant: "destructive",
                  }),
                  "mt-2 gap-1.5 px-3",
                )}
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
export default NavigationBar;
