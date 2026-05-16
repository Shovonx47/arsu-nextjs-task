import type { ActivityItem, Notification, QuickAction } from "@/types";

export const mockRecentActivity: ActivityItem[] = [
  {
    id: "act-1",
    user: "Sarah Mitchell",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    action: "approved 12 user reports",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    type: "success",
  },
  {
    id: "act-2",
    user: "James Wilson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    action: "flagged suspicious content in Channel #general",
    timestamp: new Date(Date.now() - 1000 * 60 * 23),
    type: "warning",
  },
  {
    id: "act-3",
    user: "Emily Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    action: "suspended user account @spam_bot_42",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    type: "danger",
  },
  {
    id: "act-4",
    user: "Michael Park",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    action: "updated community guidelines document",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    type: "info",
  },
  {
    id: "act-5",
    user: "Lisa Thompson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    action: "resolved 8 pending moderation tickets",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    type: "success",
  },
  {
    id: "act-6",
    user: "David Kim",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    action: "escalated critical report to admin team",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    type: "warning",
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    title: "New report submitted",
    description: "User @john_doe reported inappropriate content",
    time: new Date(Date.now() - 1000 * 60 * 10),
    read: false,
  },
  {
    id: "notif-2",
    title: "Weekly summary ready",
    description: "Your moderation analytics report is available",
    time: new Date(Date.now() - 1000 * 60 * 60),
    read: false,
  },
  {
    id: "notif-3",
    title: "Team meeting reminder",
    description: "Moderator sync starts in 30 minutes",
    time: new Date(Date.now() - 1000 * 60 * 60 * 2),
    read: true,
  },
];

export const mockQuickActions: QuickAction[] = [
  {
    id: "qa-1",
    label: "New Report",
    iconName: "plus",
    href: "/dashboard",
  },
  {
    id: "qa-2",
    label: "View Logs",
    iconName: "file",
    href: "/dashboard",
  },
  {
    id: "qa-3",
    label: "Manage Users",
    iconName: "users",
    href: "/dashboard",
  },
  {
    id: "qa-4",
    label: "Alerts",
    iconName: "bell",
    href: "/dashboard",
  },
];
