"use client";

import { format } from "date-fns";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Globe,
  ShieldCheck,
  Zap,
  Target,
  Clock,
} from "lucide-react";
import { mockUser } from "@/data/mockUser";
import { mockRecentActivity } from "@/data/mockActivity";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;

const moderationStats = [
  {
    icon: ShieldCheck,
    label: "Reports Resolved",
    value: "3,241",
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-950/50",
  },
  {
    icon: Target,
    label: "Accuracy Rate",
    value: "98.7%",
    color: "text-indigo-600",
    bg: "bg-indigo-50 dark:bg-indigo-950/50",
  },
  {
    icon: Zap,
    label: "Avg Response",
    value: "4 min",
    color: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/50",
  },
  {
    icon: Clock,
    label: "Active Days",
    value: "1,127",
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-950/50",
  },
];

export default function ProfilePage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-5xl pb-12"
    >
      {/* ── Hero banner ── */}
      <motion.div variants={itemVariants}>
        {/* Cover */}
        <div
          className={cn(
            "relative h-52 overflow-hidden rounded-3xl sm:h-60",
            mockUser.coverGradient
          )}
        >
          {/* Floating orbs */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-8 left-1/4 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute bottom-4 right-1/3 h-24 w-24 rounded-full bg-white/15 blur-xl" />
          {/* Dot grid texture */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        {/* Profile card overlaps the banner by -mt-16 (inside ProfileCard itself) */}
        <ProfileCard user={mockUser} />
      </motion.div>

      {/*
        The ProfileCard has -mt-16 inside it, meaning it pulls up 64px into the banner.
        The card content itself is roughly 480px tall (avatar + name + stats + skills + button).
        We need just enough top margin here to clear the card bottom.
        Using mt-8 gives a tight, intentional gap — no dead whitespace.
      */}
      <motion.div
        variants={itemVariants}
        className="mt-8 grid grid-cols-2 gap-3 px-4 sm:px-0 lg:grid-cols-4"
      >
        {moderationStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.08, duration: 0.45 }}
            whileHover={{ y: -3, transition: { duration: 0.18 } }}
            className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                stat.bg
              )}
            >
              <stat.icon className={cn("h-[18px] w-[18px]", stat.color)} />
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold tabular-nums text-slate-900 dark:text-white">
                {stat.value}
              </p>
              <p className="truncate text-[11px] font-medium text-slate-400 dark:text-slate-500">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Info cards ── */}
      <motion.div
        variants={itemVariants}
        className="mt-4 grid gap-4 px-4 sm:grid-cols-2 sm:px-0 lg:grid-cols-3"
      >
        {/* About */}
        <motion.div whileHover={{ y: -4, transition: { duration: 0.2 } }}>
          <Card className="h-full rounded-2xl border border-slate-100 shadow-sm transition-shadow hover:shadow-md hover:shadow-indigo-500/8 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                </span>
                About
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {mockUser.bio}
              </p>
              <p className="mt-5 border-t border-dashed border-slate-100 pt-4 text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
                Joined {format(mockUser.joinedAt, "MMMM d, yyyy")}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Info */}
        <motion.div whileHover={{ y: -4, transition: { duration: 0.2 } }}>
          <Card className="h-full rounded-2xl border border-slate-100 shadow-sm transition-shadow hover:shadow-md hover:shadow-indigo-500/8 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-50 dark:bg-violet-950/60">
                  <Mail className="h-3.5 w-3.5 text-violet-500" />
                </span>
                Contact Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5">
              {[
                {
                  Icon: Mail,
                  value: mockUser.email,
                  color: "text-indigo-500",
                  bg: "bg-indigo-50 dark:bg-indigo-950/60",
                  isLink: false,
                },
                {
                  Icon: Phone,
                  value: mockUser.phone,
                  color: "text-violet-500",
                  bg: "bg-violet-50 dark:bg-violet-950/60",
                  isLink: false,
                },
                {
                  Icon: MapPin,
                  value: mockUser.location,
                  color: "text-rose-500",
                  bg: "bg-rose-50 dark:bg-rose-950/60",
                  isLink: false,
                },
                {
                  Icon: Globe,
                  value: mockUser.website,
                  color: "text-emerald-500",
                  bg: "bg-emerald-50 dark:bg-emerald-950/60",
                  isLink: true,
                },
              ].map(({ Icon, value, color, bg, isLink }) => (
                <div key={value} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                      bg
                    )}
                  >
                    <Icon className={cn("h-3.5 w-3.5", color)} />
                  </span>
                  {isLink ? (
                    <a
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-sm text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="truncate text-sm text-slate-600 dark:text-slate-300">
                      {value}
                    </span>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="sm:col-span-2 lg:col-span-1"
        >
          <Card className="h-full rounded-2xl border border-slate-100 shadow-sm transition-shadow hover:shadow-md hover:shadow-indigo-500/8 dark:border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/60">
                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                </span>
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="max-h-[280px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-200 dark:[&::-webkit-scrollbar-thumb]:bg-slate-700">
              {mockRecentActivity.slice(0, 4).map((activity, index) => (
                <ActivityItem
                  key={activity.id}
                  activity={activity}
                  index={index}
                  isLast={index === 3}
                />
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}