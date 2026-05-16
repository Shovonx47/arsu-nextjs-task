"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { playWelcomeChime, WELCOME_SOUND_KEY } from "@/lib/sounds";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { WeeklyActivityChart } from "@/components/dashboard/WeeklyActivityChart";
import { UserDistributionChart } from "@/components/dashboard/UserDistributionChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function DashboardPage() {
  useEffect(() => {
    if (sessionStorage.getItem(WELCOME_SOUND_KEY)) {
      sessionStorage.removeItem(WELCOME_SOUND_KEY);
      const timer = setTimeout(() => playWelcomeChime(), 300);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl space-y-6"
    >
      <motion.div variants={itemVariants}>
        <WelcomeBanner />
        <QuickActions />
      </motion.div>

      <motion.div variants={itemVariants}>
        <StatsGrid />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid gap-6 lg:grid-cols-2"
      >
        <WeeklyActivityChart />
        <UserDistributionChart />
      </motion.div>

      <motion.div variants={itemVariants}>
        <RecentActivity />
      </motion.div>
    </motion.div>
  );
}
