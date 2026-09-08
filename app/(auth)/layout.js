import Link from "next/link";

const AuthRootLayout = ({ children }) => {
  return (
    <>
      <div className="border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6">
          {/* Label */}
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground sm:block">
            Authentication Layout
          </span>
          {/* Navigation */}
          <nav className="ml-auto flex items-center gap-1 rounded-full border border-border/70 bg-muted/30 p-1">
            <Link
              href="/signin"
              className="group relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-muted-foreground transition-all duration-300 hover:bg-background hover:text-foreground hover:shadow-sm"
            >
              <span className="size-1.5 rounded-full bg-current opacity-40 transition-all duration-300 group-hover:scale-125 group-hover:opacity-100" />
              Sign In
            </Link>

            <Link
              href="/signup"
              className="group relative flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background shadow-sm transition-all duration-300 hover:scale-[1.02]"
            >
              Sign Up
              <span className="flex size-4 items-center justify-center rounded-full bg-background/15 text-[10px] transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </nav>
        </div>
      </div>
      {children}
    </>
  );
};

export default AuthRootLayout;
