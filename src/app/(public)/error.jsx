"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Compass } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PublicError({ error, reset }) {
  useEffect(() => {
    console.error("Public directory error:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-destructive">
        <AlertTriangle className="h-7 w-7" />
      </span>
      <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
        Unable to Load Directory Page
      </h1>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        Something went wrong while fetching sports club details. Please retry or
        browse the directory.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={() => reset()}>
          <RotateCcw className="h-4 w-4" />
          Try Again
        </Button>
        <Link
          href="/clubs"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          <Compass className="h-4 w-4" />
          Explore Clubs
        </Link>
      </div>
    </div>
  );
}
