"use client";

import { motion } from "framer-motion";
import { Quote, Shield } from "lucide-react";
import { loginPanelCopy } from "@/data/mockNavLinks";
import { LoginCard } from "@/components/auth/LoginCard";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white lg:flex-row">
      {/* Left panel — always light-brand gradient (not theme-dependent) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative hidden flex-1 overflow-hidden lg:flex lg:flex-col lg:justify-between"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-800 animate-gradient" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggIGQ9Ik0zNiAzNGg0djRoLTR6bTAtMTBoNHY0aC00em0tMTAgMTBoNHY0aC00em0wLTEwSDI2djRoNHYtNHptLTEwIDEwSDE2djRoNHYtNHptMC0xMEgxNnY0aDR2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-60" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10 flex flex-col justify-center p-12 xl:p-16"
        >
          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h2 className="max-w-md text-4xl font-bold leading-tight text-white xl:text-5xl">
            {loginPanelCopy.headline}
          </h2>
          <p className="mt-6 max-w-sm text-lg text-indigo-100/90">
            {loginPanelCopy.description}
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex gap-4"
          >
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
                className="h-2 w-2 rounded-full bg-white/40"
              />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative z-10 m-12 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur"
        >
          <Quote className="mb-3 h-6 w-6 text-indigo-200" />
          <p className="text-sm italic text-white/90">
            &ldquo;{loginPanelCopy.quote}&rdquo;
          </p>
          <p className="mt-3 text-xs font-medium text-indigo-200">
            — {loginPanelCopy.quoteAuthor}
          </p>
        </motion.div>
      </motion.div>

      {/* Mobile header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-700 px-6 py-10 lg:hidden">
        <motion.div className="relative z-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <p className="text-sm text-indigo-100">{loginPanelCopy.headline}</p>
        </motion.div>
      </div>

      {/* Right panel — login */}
      <div className="flex flex-1 items-center justify-center bg-white p-6 sm:p-10">
        <LoginCard />
      </div>
    </div>
  );
}
