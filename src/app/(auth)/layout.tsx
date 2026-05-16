/**
 * Auth layout — always renders in light mode regardless of system theme.
 * Instead of nesting a second ThemeProvider (which can't override the root
 * provider's class on <html>), we wrap children in a container that
 * resets all CSS custom properties to their light-mode values and strips
 * the dark class context so Tailwind's dark: variants won't fire.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="light"
      style={{
        colorScheme: "light",
        // Reset CSS vars to light-mode values so components using
        // hsl(var(--...)) render correctly even when <html> has .dark
        // @ts-expect-error CSS custom properties
        "--background": "0 0% 100%",
        "--foreground": "222.2 84% 4.9%",
        "--card": "0 0% 100%",
        "--card-foreground": "222.2 84% 4.9%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "222.2 84% 4.9%",
        "--primary": "0 0% 9%",
        "--primary-foreground": "0 0% 100%",
        "--secondary": "210 40% 96.1%",
        "--secondary-foreground": "222.2 47.4% 11.2%",
        "--muted": "210 40% 96.1%",
        "--muted-foreground": "215.4 16.3% 46.9%",
        "--accent": "210 40% 96.1%",
        "--accent-foreground": "222.2 47.4% 11.2%",
        "--destructive": "0 84.2% 60.2%",
        "--destructive-foreground": "210 40% 98%",
        "--border": "214.3 31.8% 91.4%",
        "--input": "214.3 31.8% 91.4%",
        "--ring": "239 84% 67%",
      }}
    >
      {children}
    </div>
  );
}
