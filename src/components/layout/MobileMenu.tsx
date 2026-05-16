"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useSidebarContext } from "@/components/providers/sidebar-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MobileMenu({ className }: { className?: string }) {
  const { mobileOpen, toggleMobile } = useSidebarContext();

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("lg:hidden", className)}
      onClick={toggleMobile}
      aria-label={mobileOpen ? "Close menu" : "Open menu"}
    >
      <motion.div
        initial={false}
        animate={{ rotate: mobileOpen ? 90 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {mobileOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </motion.div>
    </Button>
  );
}
