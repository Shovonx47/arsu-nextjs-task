export type TrendDirection = "up" | "down" | "neutral";

export interface StatItem {
  id: string;
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend: TrendDirection;
  trendValue: string;
  gradient: string;
  iconName: "users" | "activity" | "revenue" | "reports";
}

export interface ActivityItem {
  id: string;
  user: string;
  avatar: string;
  action: string;
  timestamp: Date;
  type: "success" | "warning" | "danger" | "info";
}

export interface NavLink {
  href: string;
  label: string;
  iconName: "layout-dashboard" | "user" | "settings" | "shield";
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  coverGradient: string;
  bio: string;
  location: string;
  phone: string;
  website: string;
  joinedAt: Date;
  posts: number;
  followers: number;
  following: number;
  isOnline: boolean;
  skills?: string[];
}

export interface ChartDataPoint {
  name: string;
  value: number;
  sessions?: number;
}

export interface PieDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: Date;
  read: boolean;
}

export interface QuickAction {
  id: string;
  label: string;
  iconName: "plus" | "file" | "users" | "bell";
  href: string;
}