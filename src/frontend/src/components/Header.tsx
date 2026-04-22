import { Button } from "@/components/ui/button";
import { useCurrency } from "@/hooks/useCurrency";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Plane, X } from "lucide-react";
import { useState } from "react";
import { CurrencySelector } from "./CurrencySelector";

const NAV_LINKS = [
  { to: "/" as const, label: "Home" },
  { to: "/schools" as const, label: "Browse Schools" },
  { to: "/about" as const, label: "About" },
  { to: "/admin" as const, label: "Admin" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-sm"
      data-ocid="header"
    >
      {/* Sky accent bar */}
      <div className="h-0.5 sky-gradient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="header.logo_link"
            aria-label="SkySchool Finder home"
          >
            <div className="w-8 h-8 rounded-lg sky-gradient flex items-center justify-center shadow-sm group-hover:shadow-md transition-smooth">
              <Plane size={18} className="text-white rotate-45" />
            </div>
            <span className="font-display font-bold text-lg text-foreground tracking-tight leading-none">
              Sky<span className="text-primary">School</span>
              <span className="text-muted-foreground font-normal text-sm ml-1">
                Finder
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(({ to, label }) => {
              const isActive =
                to === "/" ? currentPath === "/" : currentPath.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                  data-ocid={`header.nav.${label.toLowerCase().replace(/\s+/g, "_")}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <CurrencySelector
              value={currency}
              onChange={setCurrency}
              className="hidden sm:flex"
            />
            <Button
              asChild
              size="sm"
              className="hidden md:inline-flex"
              data-ocid="header.browse_button"
            >
              <Link to="/schools">Find Schools</Link>
            </Button>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              data-ocid="header.mobile_menu_toggle"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden pb-4 border-t border-border mt-0 pt-3 space-y-1"
            data-ocid="header.mobile_menu"
          >
            <div className="flex justify-between items-center pb-2 mb-1">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Display Currency
              </span>
              <CurrencySelector value={currency} onChange={setCurrency} />
            </div>
            {NAV_LINKS.map(({ to, label }) => {
              const isActive =
                to === "/" ? currentPath === "/" : currentPath.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted",
                  )}
                  data-ocid={`header.mobile_nav.${label.toLowerCase().replace(/\s+/g, "_")}`}
                >
                  {label}
                </Link>
              );
            })}
            <Button
              asChild
              size="sm"
              className="w-full mt-2"
              data-ocid="header.mobile_browse_button"
            >
              <Link to="/schools" onClick={() => setMenuOpen(false)}>
                Find Schools
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
