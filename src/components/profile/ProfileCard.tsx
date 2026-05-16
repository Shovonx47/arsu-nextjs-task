"use client";

import { format } from "date-fns";
import { motion } from "framer-motion";
import { Pencil, Sparkles } from "lucide-react";
import { useState } from "react";
import { EditProfileModal } from "@/components/profile/EditProfileModal";
import { ProfileStats } from "@/components/profile/ProfileStats";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import type { UserProfile } from "@/types";

interface ProfileCardProps {
  user: UserProfile;
}

export function ProfileCard({ user }: ProfileCardProps) {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring", stiffness: 80, damping: 15 }}
      >
        {/* solid bg-white — no backdrop-blur so banner purple never bleeds in */}
        <Card className="relative -mt-16 mx-4 overflow-visible rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/60 sm:mx-auto sm:max-w-2xl">
          {/* Top shimmer line */}
          <div className="absolute inset-x-0 top-0 h-px rounded-t-3xl bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

          <div className="flex flex-col items-center px-8 pb-8 pt-0 text-center sm:px-12">
            {/* Avatar with gradient ring */}
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.25, type: "spring", stiffness: 180, damping: 14 }}
              className="-mt-14 mb-4"
            >
              <div className="relative inline-block">
                <div className="rounded-full bg-gradient-to-br from-indigo-400 via-purple-500 to-violet-600 p-[3px]">
                  <div className="rounded-full bg-white p-[2px] dark:bg-slate-900">
                    <Avatar className="h-28 w-28 shadow-md">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-gradient-to-br from-indigo-100 to-violet-100 text-2xl font-semibold text-indigo-700 dark:from-indigo-900 dark:to-violet-900 dark:text-indigo-300">
                        {user.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                {user.isOnline && (
                  <span className="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative h-4 w-4 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />
                  </span>
                )}
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              {user.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.44 }}
              className="mt-1 text-sm text-slate-500 dark:text-slate-400"
            >
              {user.email}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="mt-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-indigo-500/25">
                <Sparkles className="h-3 w-3" />
                {user.role}
              </span>
            </motion.div>

            <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-slate-700" />

            <ProfileStats user={user} />

            <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-slate-700" />

            {user.skills && user.skills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-5 flex flex-wrap justify-center gap-2"
              >
                {user.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.62 + i * 0.06 }}
                    className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            )}

            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68 }}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setEditOpen(true)}
              className="group relative mt-6 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:shadow-xl hover:shadow-indigo-500/40"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              <Pencil className="h-3.5 w-3.5" />
              Edit Profile
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.74 }}
              className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500"
            >
              <span className="inline-block h-1 w-1 rounded-full bg-indigo-400" />
              Member since {format(user.joinedAt, "MMMM yyyy")}
              <span className="inline-block h-1 w-1 rounded-full bg-indigo-400" />
            </motion.p>
          </div>
        </Card>
      </motion.div>

      <EditProfileModal user={user} open={editOpen} onOpenChange={setEditOpen} />
    </>
  );
}