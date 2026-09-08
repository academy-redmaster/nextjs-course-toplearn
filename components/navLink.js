"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

function isActivePath(pathname, href, exact) {
  if (exact || href === "/") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LinkContent() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-x-2 bottom-0 h-0.5 origin-left rounded-full bg-current transition-all duration-300 ease-out",
        pending
          ? "scale-x-100 opacity-100 animate-pulse"
          : "scale-x-0 opacity-0",
      )}
    />
  );
}

export default function NavLink({
  href,
  className,
  activeClassName,
  exact = false,
  children,
  ...props
}) {
  const pathname = usePathname();

  const active = isActivePath(pathname, href, exact);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn("relative", className, active && activeClassName)}
      {...props}
    >
      {children}

      <LinkContent />
    </Link>
  );
}
