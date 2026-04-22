import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, Globe, Mail, Plane } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();
const CAFFEINE_URL = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

export function Footer() {
  return (
    <footer
      className="bg-card border-t border-border mt-auto"
      data-ocid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md sky-gradient flex items-center justify-center">
                <Plane size={14} className="text-white rotate-45" />
              </div>
              <span className="font-display font-bold text-foreground">
                Sky<span className="text-primary">School</span> Finder
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              The world's most comprehensive directory of flight training
              academies. Compare, filter, and discover your perfect aviation
              school.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-sm text-foreground uppercase tracking-wide">
              Navigate
            </h3>
            <ul className="space-y-2">
              {[
                { to: "/" as const, label: "Home" },
                { to: "/schools" as const, label: "Browse Schools" },
                { to: "/about" as const, label: "About" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-ocid={`footer.nav.${label.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-sm text-foreground uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={14} className="shrink-0" />
                <a
                  href="mailto:info@skyschool.finder"
                  className="hover:text-primary transition-colors"
                >
                  info@skyschool.finder
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe size={14} className="shrink-0" />
                <span>Global Coverage · 6 Currencies</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Disclaimer */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 mb-6">
          <AlertTriangle size={14} className="text-accent shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground">
              Data Accuracy Disclaimer:
            </strong>{" "}
            School information, program costs, and availability may change
            without notice. Always verify details directly with the institution
            before making financial or enrollment decisions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            © {CURRENT_YEAR}. Built with love using{" "}
            <a
              href={CAFFEINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
          <p>
            All prices displayed are indicative. Exchange rates updated
            periodically.
          </p>
        </div>
      </div>
    </footer>
  );
}
