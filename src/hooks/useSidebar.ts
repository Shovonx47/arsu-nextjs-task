"use client";

import { useCallback, useEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface SidebarState {
  collapsed: boolean;
  mobileOpen: boolean;
}

const defaultState: SidebarState = {
  collapsed: false,
  mobileOpen: false,
};

export function useSidebar() {
  const [state, setState] = useLocalStorage<SidebarState>(
    "moderator-sidebar",
    defaultState
  );

  const toggleCollapsed = useCallback(() => {
    setState((prev) => ({ ...prev, collapsed: !prev.collapsed }));
  }, [setState]);

  const toggleMobile = useCallback(() => {
    setState((prev) => ({ ...prev, mobileOpen: !prev.mobileOpen }));
  }, [setState]);

  const closeMobile = useCallback(() => {
    setState((prev) => ({ ...prev, mobileOpen: false }));
  }, [setState]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setState((prev) =>
          prev.mobileOpen ? { ...prev, mobileOpen: false } : prev
        );
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setState]);

  return {
    collapsed: state.collapsed,
    mobileOpen: state.mobileOpen,
    toggleCollapsed,
    toggleMobile,
    closeMobile,
    setCollapsed: (collapsed: boolean) =>
      setState((prev) => ({ ...prev, collapsed })),
  };
}
