import type { ChartDataPoint, PieDataPoint, StatItem } from "@/types";

export const mockStats: StatItem[] = [
  {
    id: "total-users",
    title: "Total Users",
    value: 24521,
    trend: "up",
    trendValue: "+12.5%",
    gradient: "from-indigo-500 to-violet-600",
    iconName: "users",
  },
  {
    id: "active-sessions",
    title: "Active Sessions",
    value: 1832,
    trend: "up",
    trendValue: "+8.2%",
    gradient: "from-emerald-500 to-teal-600",
    iconName: "activity",
  },
  {
    id: "total-revenue",
    title: "Total Revenue",
    value: 48295,
    prefix: "$",
    trend: "up",
    trendValue: "+23.1%",
    gradient: "from-amber-500 to-orange-600",
    iconName: "revenue",
  },
  {
    id: "pending-reports",
    title: "Pending Reports",
    value: 14,
    trend: "down",
    trendValue: "-4.3%",
    gradient: "from-rose-500 to-pink-600",
    iconName: "reports",
  },
];

export const mockWeeklyActivity: ChartDataPoint[] = [
  { name: "Mon", value: 4200, sessions: 1200 },
  { name: "Tue", value: 3800, sessions: 1100 },
  { name: "Wed", value: 5100, sessions: 1450 },
  { name: "Thu", value: 4600, sessions: 1320 },
  { name: "Fri", value: 5800, sessions: 1680 },
  { name: "Sat", value: 3200, sessions: 980 },
  { name: "Sun", value: 2900, sessions: 890 },
];

export const mockUserDistribution: PieDataPoint[] = [
  { name: "Active", value: 45, color: "#6366f1" },
  { name: "Inactive", value: 25, color: "#8b5cf6" },
  { name: "New", value: 18, color: "#a78bfa" },
  { name: "Suspended", value: 12, color: "#c4b5fd" },
];
