"use client";

import { motion } from "framer-motion";
import { Bell, FileText, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import { mockQuickActions } from "@/data/mockActivity";
import { Button } from "@/components/ui/button";
import type { QuickAction } from "@/types";

const iconMap = {
  plus: Plus,
  file: FileText,
  users: Users,
  bell: Bell,
} as const;

function QuickActionButton({ action }: { action: QuickAction }) {
  const Icon = iconMap[action.iconName];

  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-2 rounded-xl border-2 border-white bg-white text-neutral-900 hover:bg-neutral-100"
      onClick={() =>
        toast.info(action.label, {
          description: "This action is available in the full version.",
        })
      }
    >
      <Icon className="h-4 w-4" />
      {action.label}
    </Button>
  );
}

export function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="mt-4 flex flex-wrap gap-2"
    >
      {mockQuickActions.map((action, i) => (
        <motion.div
          key={action.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.05 }}
        >
          <QuickActionButton action={action} />
        </motion.div>
      ))}
    </motion.div>
  );
}
