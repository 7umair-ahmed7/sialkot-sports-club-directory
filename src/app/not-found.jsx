import Link from "next/link";
import { Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary">
        <Compass className="h-7 w-7" />
      </span>
      <h1 className="text-3xl font-extrabold tracking-tight text-secondary">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        The club profile or page you&apos;re looking for doesn&apos;t exist or may not be approved yet.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "default" }))}>
          Go Home
        </Link>
        <Link href="/clubs" className={cn(buttonVariants({ variant: "outline" }))}>
          Explore Clubs
        </Link>
      </div>
    </div>
  );
}
