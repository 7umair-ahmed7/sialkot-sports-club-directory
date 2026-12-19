"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSearch({ categories = [], locations = [] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [sport, setSport] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (sport) params.set("sport", sport);
    if (location) params.set("location", location);
    const qs = params.toString();
    router.push(qs ? `/clubs?${qs}` : "/clubs");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-2 rounded-2xl bg-white p-2 shadow-xl md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-center"
    >
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search club or academy name..."
          aria-label="Search club name"
          className="h-11 w-full rounded-xl bg-transparent pl-10 pr-3 text-sm text-foreground placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <div className="relative flex items-center border-t border-slate-100 md:border-l md:border-t-0">
        <Trophy className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
        <select
          value={sport}
          onChange={(e) => setSport(e.target.value)}
          aria-label="Select sport"
          className="h-11 w-full appearance-none rounded-xl bg-transparent pl-10 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          <option value="">All Sports</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="relative flex items-center border-t border-slate-100 md:border-l md:border-t-0">
        <MapPin className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          aria-label="Select Sialkot area"
          className="h-11 w-full appearance-none rounded-xl bg-transparent pl-10 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          <option value="">All Areas</option>
          {locations.map((loc) => (
            <option key={loc.slug} value={loc.slug}>
              {loc.name}
            </option>
          ))}
        </select>
      </div>

      <Button type="submit" size="lg" className="h-11 rounded-xl px-6 text-sm">
        Search Clubs
      </Button>
    </form>
  );
}
