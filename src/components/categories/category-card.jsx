import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/common/sport-icon";

export function CategoryCard({ category }) {
  const count = category.clubCount ?? 0;

  return (
    <Link href={`/sports/${category.slug}`} className="group block h-full">
      <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
        <CardContent className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <DynamicIcon name={category.icon} className="h-5 w-5" />
              </span>
              <Badge variant="secondary">
                {count} {count === 1 ? "club" : "clubs"}
              </Badge>
            </div>

            <h3 className="mt-4 text-lg font-bold text-secondary transition-colors group-hover:text-primary">
              {category.name}
            </h3>
            {category.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                {category.description}
              </p>
            )}
          </div>

          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
            Explore {category.name} clubs
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
