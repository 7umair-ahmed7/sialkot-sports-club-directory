import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { BrandLogo } from "@/components/common/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <BrandLogo
            size="md"
            priority
            className="transition-transform group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold tracking-tight text-secondary sm:text-base">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
              Sports Club Directory
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-muted hover:text-secondary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/admin"
              className="rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-secondary"
            >
              Admin
            </Link>
            <Link
              href="/submit"
              className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-9 px-4 text-sm")}
            >
              <PlusCircle className="h-4 w-4" />
              Submit Club
            </Link>
          </div>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
