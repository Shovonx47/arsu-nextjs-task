import type { NavLink } from "@/types";

export const mockNavLinks: NavLink[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    iconName: "layout-dashboard",
  },
  {
    href: "/profile",
    label: "Profile",
    iconName: "user",
  },
];

export const mockSecondaryNavLinks: NavLink[] = [
  {
    href: "#",
    label: "Settings",
    iconName: "settings",
  },
  {
    href: "/login",
    label: "Logout",
    iconName: "shield",
  },
];

export const loginPanelCopy = {
  headline: "Community moderation, simplified",
  description:
    "Manage reports, monitor activity, and keep your community safe — all from one dashboard.",
  quote:
    "Great tools don't just remove bad content — they help communities thrive.",
  quoteAuthor: "Platform team",
};
