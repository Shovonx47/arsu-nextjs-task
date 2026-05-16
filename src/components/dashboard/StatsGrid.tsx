"use client";

import { mockStats } from "@/data/mockStats";
import { StatsCard } from "@/components/dashboard/StatsCard";

export function StatsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {mockStats.map((stat, index) => (
        <StatsCard key={stat.id} stat={stat} index={index} />
      ))}
    </div>
  );
}
