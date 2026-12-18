"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, PlusCircle } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-16 z-50 border-b border-border bg-card shadow-lg">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border pt-3 flex flex-col gap-2">
              <Link
                href="/submit"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "default" }), "w-full justify-center")}
              >
                <PlusCircle className="h-4 w-4" />
                Submit Your Club
              </Link>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-center text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Admin Portal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
