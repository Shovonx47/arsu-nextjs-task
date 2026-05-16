import type { UserProfile } from "@/types";

export const mockUser: UserProfile = {
  id: "usr_01",
  name: "Alexandra Chen",
  email: "alexandra.chen@moderator.io",
  role: "Senior Moderator",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alexandra",
  bio: "Passionate about building safe, inclusive online communities. 5+ years moderating high-traffic platforms with expertise in policy enforcement and team leadership.",
  location: "San Francisco, CA",
  phone: "+1 (555) 234-8901",
  website: "https://moderator.io",
  joinedAt: new Date("2022-03-15"),
  isOnline: true,
  coverGradient: "from-indigo-500 via-purple-500 to-violet-600 bg-gradient-to-br",
  posts: 142,
  followers: 2400,
  following: 891,
  // Add this field to your UserProfile type as: skills?: string[]
  skills: [
    "Content Policy",
    "Team Leadership",
    "Community Safety",
    "Conflict Resolution",
    "Trust & Safety",
  ],
};