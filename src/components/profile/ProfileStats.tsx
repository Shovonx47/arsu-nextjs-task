"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { UserProfile } from "@/types";

interface ProfileStatsProps {
  user: UserProfile;
}

function useCountUp(target: number, duration = 1400, delay = 0) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.floor(eased * target));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, delay]);

  return value;
}

function formatCount(n: number, raw: number): string {
  if (raw >= 1000) return `${(n / 1000).toFixed(n >= raw ? 1 : 0)}k`;
  return n.toString();
}

interface StatItemProps {
  label: string;
  value: number;
  delay: number;
}

function StatItem({ label, value, delay }: StatItemProps) {
  const count = useCountUp(value, 1200, delay);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000, duration: 0.45 }}
      className="group flex flex-col items-center gap-0.5"
    >
      <span className="text-2xl font-bold tabular-nums tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 sm:text-3xl">
        {formatCount(count, value)}
      </span>
      <span className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {label}
      </span>
    </motion.div>
  );
}

export function ProfileStats({ user }: ProfileStatsProps) {
  const stats = [
    { label: "Posts", value: user.posts },
    { label: "Followers", value: user.followers },
    { label: "Following", value: user.following },
  ];

  return (
    <div className="mt-6 flex w-full items-center justify-center">
      {stats.map((stat, i) => (
        <div key={stat.label} className="flex items-center">
          <StatItem label={stat.label} value={stat.value} delay={400 + i * 120} />
          {i < stats.length - 1 && (
            <div className="mx-6 h-8 w-px bg-slate-200 dark:bg-slate-700 sm:mx-10" />
          )}
        </div>
      ))}
    </div>
  );
}