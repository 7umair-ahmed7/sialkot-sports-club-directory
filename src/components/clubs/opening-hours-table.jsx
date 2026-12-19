import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DAYS_OF_WEEK } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function OpeningHoursTable({ openingHours }) {
  if (!openingHours || Object.keys(openingHours).length === 0) {
    return null;
  }

  const todayName = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Karachi",
  }).format(new Date());

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-bold text-secondary">
          <Clock className="h-4 w-4 text-primary" />
          Opening Hours
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="divide-y divide-border text-sm">
          {DAYS_OF_WEEK.map((day) => {
            const hours = openingHours[day];
            if (!hours) return null;
            const isToday = day === todayName;
            return (
              <div
                key={day}
                className={cn(
                  "flex items-center justify-between py-2.5",
                  isToday && "font-semibold text-primary"
                )}
              >
                <dt className="flex items-center gap-2">
                  <span>{day}</span>
                  {isToday && (
                    <span className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
                      Today
                    </span>
                  )}
                </dt>
                <dd className={cn(isToday ? "text-primary" : "text-muted-foreground")}>
                  {hours}
                </dd>
              </div>
            );
          })}
        </dl>
      </CardContent>
    </Card>
  );
}
