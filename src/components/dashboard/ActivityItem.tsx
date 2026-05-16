"use client";

import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { ActivityItem as ActivityItemType } from "@/types";

const badgeVariantMap = {
  success: "success",
  warning: "warning",
  danger: "danger",
  info: "info",
} as const;

const typeLabels = {
  success: "Approved",
  warning: "Flagged",
  danger: "Action",
  info: "Update",
} as const;

interface ActivityItemProps {
  activity: ActivityItemType;
  index: number;
  isLast: boolean;
}

export function ActivityItem({ activity, index, isLast }: ActivityItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative flex gap-4 pb-8"
    >
      {!isLast && (
        <div className="absolute left-5 top-12 h-[calc(100%-2rem)] w-px bg-border" />
      )}
      <div className="relative z-10">
        <Avatar className="h-10 w-10 ring-2 ring-background">
          <AvatarImage src={activity.avatar} alt={activity.user} />
          <AvatarFallback>{activity.user[0]}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{activity.user}</span>
          <Badge variant={badgeVariantMap[activity.type]}>
            {typeLabels[activity.type]}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{activity.action}</p>
        <p className="mt-2 text-xs text-muted-foreground">
          {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
        </p>
      </div>
    </motion.div>
  );
}
