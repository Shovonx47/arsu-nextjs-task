"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  Flag,
  Users,
} from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";
import { cn } from "@/lib/utils";
import type { StatItem } from "@/types";

const iconMap = {
  users: Users,
  activity: Activity,
  revenue: DollarSign,
  reports: Flag,
} as const;

interface StatsCardProps {
  stat: StatItem;
  index: number;
}

function formatValue(value: number, prefix?: string, suffix?: string) {
  const formatted = value.toLocaleString();
  return `${prefix ?? ""}${formatted}${suffix ?? ""}`;
}

export function StatsCard({ stat, index }: StatsCardProps) {
  const count = useCountUp(stat.value, 1500);
  const Icon = iconMap[stat.iconName];
  const isUp = stat.trend === "up";
  const isDown = stat.trend === "down";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
    >
      <motion.div
        className={cn(
          "absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-30 bg-gradient-to-br",
          stat.gradient
        )}
      />
      <div className="relative flex items-start justify-between">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg",
            stat.gradient
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
        <motion.div
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
            isUp && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
            isDown && "bg-rose-500/10 text-rose-600 dark:text-rose-400",
            !isUp && !isDown && "bg-muted text-muted-foreground"
          )}
        >
          {isUp && <ArrowUpRight className="h-3 w-3" />}
          {isDown && <ArrowDownRight className="h-3 w-3" />}
          {stat.trendValue}
        </motion.div>
      </div>
      <div className="relative mt-4">
        <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">
          {formatValue(count, stat.prefix, stat.suffix)}
        </p>
      </div>
    </motion.div>
  );
}
