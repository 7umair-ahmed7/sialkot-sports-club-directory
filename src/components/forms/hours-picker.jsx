"use client";

import { Clock, RotateCcw } from "lucide-react";
import { DAYS_OF_WEEK } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PRESETS = [
  {
    label: "Mon–Sat (6 AM – 10 PM)",
    apply: () => ({
      Monday: "06:00 AM - 10:00 PM",
      Tuesday: "06:00 AM - 10:00 PM",
      Wednesday: "06:00 AM - 10:00 PM",
      Thursday: "06:00 AM - 10:00 PM",
      Friday: "03:00 PM - 10:00 PM",
      Saturday: "06:00 AM - 10:00 PM",
      Sunday: "Closed",
    }),
  },
  {
    label: "Daily (4 PM – 11 PM)",
    apply: () =>
      Object.fromEntries(DAYS_OF_WEEK.map((day) => [day, "04:00 PM - 11:00 PM"])),
  },
];

export function HoursPicker({ value = {}, onChange }) {
  function handleDayChange(day, nextVal) {
    onChange({
      ...value,
      [day]: nextVal,
    });
  }

  function handleClear() {
    onChange({});
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-primary" />
          Optional — use a quick preset or type custom timings
        </span>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <Button
              key={preset.label}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onChange(preset.apply())}
            >
              {preset.label}
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleClear}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {DAYS_OF_WEEK.map((day) => {
          const isClosed = (value[day] || "").trim().toLowerCase() === "closed";
          return (
            <div key={day} className="flex items-center gap-2.5">
              <span className="w-24 shrink-0 text-sm font-medium text-secondary">
                {day}
              </span>
              <Input
                value={value[day] || ""}
                onChange={(e) => handleDayChange(day, e.target.value)}
                placeholder="e.g. 06:00 AM - 10:00 PM"
                maxLength={60}
              />
              <button
                type="button"
                onClick={() => handleDayChange(day, isClosed ? "" : "Closed")}
                className={`shrink-0 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                  isClosed
                    ? "border-rose-200 bg-rose-50 text-rose-700"
                    : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-secondary"
                }`}
              >
                Closed
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
