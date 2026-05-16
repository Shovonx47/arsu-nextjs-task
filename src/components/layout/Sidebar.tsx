"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  LayoutDashboard,
  Settings,
  Shield,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mockNavLinks, mockSecondaryNavLinks } from "@/data/mockNavLinks";
import { useSidebarContext } from "@/components/providers/sidebar-provider";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { playLogoutSad } from "@/lib/sounds";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types";

const iconMap = {
  "layout-dashboard": LayoutDashboard,
  user: User,
  settings: Settings,
  shield: Shield,
} as const;

function NavIcon({ link }: { link: NavLink }) {
  const Icon = iconMap[link.iconName];
  return <Icon className="h-5 w-5 shrink-0" />;
}

const sidebarShell =
  "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-card text-card-foreground";

const navLinkBase =
  "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all";

function navLinkClass(isActive: boolean) {
  return cn(
    navLinkBase,
    isActive
      ? "bg-accent text-foreground"
      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggleCollapsed, mobileOpen, closeMobile } =
    useSidebarContext();

  const sidebarContent = (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(sidebarShell, "hidden lg:flex")}
    >
      <motion.div className="flex h-16 items-center justify-between px-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 overflow-hidden"
          aria-label="Dashboard home"
        >
          <motion.div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/20">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </motion.div>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleCollapsed}
          className="hidden h-8 w-8 shrink-0 lg:flex"
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              collapsed && "rotate-180"
            )}
          />
        </Button>
      </motion.div>

      <Separator />

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {mockNavLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={navLinkClass(isActive)}
            >
              <NavIcon link={link} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="truncate"
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <span className="absolute left-0 h-8 w-1 rounded-r-full bg-gradient-to-b from-indigo-500 to-violet-500" />
              )}
            </Link>
          );
        })}
      </nav>

      <motion.div className="p-3">
        <Separator className="mb-3" />
        {mockSecondaryNavLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={
              link.label === "Logout" ? () => playLogoutSad() : undefined
            }
            className={cn(
              navLinkBase,
              "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
            )}
          >
            <NavIcon link={link} />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="truncate"
                >
                  {link.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}
      </motion.div>
    </motion.aside>
  );

  const mobileSidebar = (
    <AnimatePresence>
      {mobileOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={cn(sidebarShell, "w-[280px] lg:hidden")}
          >
            <motion.div className="flex h-16 items-center gap-3 px-4">
              <motion.div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </motion.div>
            </motion.div>
            <Separator />
            <nav className="flex-1 space-y-1 p-3">
              {mockNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    className={navLinkClass(isActive)}
                  >
                    <NavIcon link={link} />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <motion.div className="p-3">
              <Separator className="mb-3" />
              {mockSecondaryNavLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    if (link.label === "Logout") playLogoutSad();
                    closeMobile();
                  }}
                  className={cn(
                    navLinkBase,
                    "text-muted-foreground hover:bg-accent/50"
                  )}
                >
                  <NavIcon link={link} />
                  {link.label}
                </Link>
              ))}
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {sidebarContent}
      {mobileSidebar}
    </>
  );
}
