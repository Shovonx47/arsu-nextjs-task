"use client";

import { formatDistanceToNow } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  ChevronRight,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  Search,
  Settings,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { mockNotifications } from "@/data/mockActivity";
import { mockUser } from "@/data/mockUser";
import { useSidebarContext } from "@/components/providers/sidebar-provider";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { playLogoutSad } from "@/lib/sounds";
import { cn } from "@/lib/utils";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/profile": "Profile",
};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { collapsed, toggleCollapsed } = useSidebarContext();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const unreadCount = mockNotifications.filter((n) => !n.read).length;
  const pageTitle = pageTitles[pathname] ?? "Dashboard";

  const handleLogout = () => {
    playLogoutSad();
    toast.success("Logged out successfully", {
      description: "See you next time!",
    });
    router.push("/login");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-30 glass-nav",
        collapsed ? "lg:pl-[80px]" : "lg:pl-[260px]"
      )}
    >
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <MobileMenu />
          <Button
            variant="ghost"
            size="icon"
            className="hidden rounded-full lg:flex"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeft className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </Button>
          <div className="hidden items-center gap-1 text-sm text-muted-foreground sm:flex">
            <span>Home</span>
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-foreground">{pageTitle}</span>
          </div>
          <span className="text-sm font-medium sm:hidden">{pageTitle}</span>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <AnimatePresence>
            {searchOpen ? (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="hidden md:block overflow-hidden"
              >
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                  autoFocus
                  className="h-9"
                />
              </motion.div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex rounded-full"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
              >
                <Search className="h-5 w-5" />
              </Button>
            )}
          </AnimatePresence>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-full"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0">
              <div className="border-b p-4">
                <h4 className="font-semibold">Notifications</h4>
                <p className="text-xs text-muted-foreground">
                  {unreadCount} unread messages
                </p>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {mockNotifications.map((notif, i) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={cn(
                      "border-b p-4 last:border-0 transition-colors hover:bg-accent/50",
                      !notif.read && "bg-indigo-500/5"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium">{notif.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                          {notif.description}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {formatDistanceToNow(notif.time, { addSuffix: true })}
                        </p>
                      </div>
                      {!notif.read && (
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <ThemeToggle className="hidden sm:flex" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 rounded-full pl-1 pr-2 sm:pr-3"
              >
                <Avatar className="h-8 w-8 ring-2 ring-indigo-500/30">
                  <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
                  <AvatarFallback>AC</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium lg:inline">
                  {mockUser.name.split(" ")[0]}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>{mockUser.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {mockUser.email}
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile" className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  toast.info("Settings", {
                    description: "Settings panel coming soon.",
                  })
                }
              >
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-rose-600 focus:text-rose-600"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
