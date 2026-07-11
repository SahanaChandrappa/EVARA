import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { EVARA } from "@/data/evara";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/framework", label: "Framework" },
  { to: "/industries", label: "Industries" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const loc = useLocation();

  React.useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  return (
    <header className="glass-nav sticky top-0 z-50" data-testid="site-navbar">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 md:gap-4" data-testid="nav-logo-link">
          <img
            src={EVARA.logoUrl}
            alt="EVARA logo"
            className="h-12 w-12 md:h-14 md:w-14 object-contain rounded-2xl bg-white/95 p-1"
          />
          <div className="leading-tight hidden lg:block">
            <div className="font-serif text-2xl md:text-3xl tracking-wide" style={{ color: "var(--evara-primary)" }}>
              EVARA
            </div>
            <div className="text-[10px] tracking-[0.16em] uppercase text-[var(--evara-text-2)] mt-0.5">
              {EVARA.tagline}
            </div>
          </div>
          <div className="leading-tight lg:hidden">
            <div className="font-serif text-xl tracking-wide" style={{ color: "var(--evara-primary)" }}>
              EVARA
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              data-testid={`nav-${n.label.toLowerCase().replace(/\s+/g, "-")}-link`}
              className={({ isActive }) =>
                "relative text-sm font-semibold transition-colors py-1 whitespace-nowrap " +
                (isActive
                  ? "text-[var(--evara-primary)] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[var(--evara-primary)]"
                  : "text-[var(--evara-text)] hover:text-[var(--evara-primary)]")
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/book" className="btn-primary" data-testid="nav-book-consultation-btn">
            Schedule a Consultation
          </Link>
        </div>

        <button
          className="md:hidden p-2 rounded-full border border-[var(--evara-border)]"
          onClick={() => setOpen((v) => !v)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--evara-border)] bg-[var(--evara-bg-2)]">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                data-testid={`mobile-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}-link`}
                className={({ isActive }) =>
                  "text-sm font-semibold " +
                  (isActive
                    ? "text-[var(--evara-primary)]"
                    : "text-[var(--evara-text)]")
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link to="/book" className="btn-primary mt-2 justify-center" data-testid="mobile-nav-book-btn">
              Schedule a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
