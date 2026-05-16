"use client";

import { format } from "date-fns";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { mockUser } from "@/data/mockUser";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function WelcomeBanner() {
  const greeting = getGreeting();
  const firstName = mockUser.name.split(" ")[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 p-6 sm:p-8 shadow-xl shadow-indigo-500/20"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggIGQ9Ik0zNiAzNGg0djRoLTR6bTAtMTBoNHY0aC00em0tMTAgMTBoNHY0aC00em0wLTEwSDI2djRoNHYtNHptLTEwIDEwSDE2djRoNHYtNHptMC0xMEgxNnY0aDR2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-indigo-200">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {greeting}, {firstName}! 👋
          </h1>
          <p className="mt-2 max-w-lg text-sm text-indigo-100/90 sm:text-base">
            Here&apos;s what&apos;s happening with your moderation platform today.
            You have{" "}
            <span className="font-semibold text-white">14 pending reports</span>{" "}
            awaiting review.
          </p>
        </div>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur sm:flex"
        >
          <span className="text-4xl">🛡️</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
