"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";
import { cn } from "@/lib/utils";

export function LoginCard({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={cn(
        "glass w-full max-w-md rounded-2xl border border-white/40 bg-white/90 p-8 shadow-2xl backdrop-blur-xl",
        className
      )}
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/30"
        >
          <Shield className="h-7 w-7 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Sign in
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Sign in to access your moderator dashboard
        </p>
      </div>
      <LoginForm />
    </motion.div>
  );
}
