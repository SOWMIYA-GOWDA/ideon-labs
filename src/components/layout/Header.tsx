import { ArrowUpRight, Plus } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/header.css";
import { MobileMenu, type NavItem } from "./MobileMenu";

const NAV_ITEMS: NavItem[] = [
  { index: "01", label: "Home", href: "#home" },
  { index: "02", label: "About", href: "#about" },
  { index: "03", label: "Services", href: "#services" },
  { index: "04", label: "Projects", href: "#projects" },
  { index: "05", label: "How It Works", href: "#how-it-works" },
  { index: "06", label: "Contact", href: "#contact" },
];

/**
 * IDEON Morphing Dock header: three independent architectural components
 * (wordmark, central morphing navigation dock with shared animated active surface,
 * and split project action CTA) adapting seamlessly to every section theme.
 */
export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const [activeHref, setActiveHref] = useState<string>(() =>
    typeof window !== "undefined" && window.location.hash
      ? window.location.hash
      : "#home"
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHref(window.location.hash || "#home");
    };

    const handleSectionChange = (event: Event) => {
      const nextHref = (event as CustomEvent<string>).detail;
      if (nextHref) {
        setActiveHref(nextHref);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("ideon:section-change", handleSectionChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("ideon:section-change", handleSectionChange);
    };
  }, []);

  // Measure and morph the single shared active surface inside the dock.
  const dockActiveHref = activeHref === "#what-we-do" ? "#home" : activeHref;

  const syncSurface = useCallback(() => {
    const dock = dockRef.current;
    const surface = surfaceRef.current;
    if (!dock || !surface) return;

    const activeLink = dock.querySelector<HTMLAnchorElement>(
      `a[href="${dockActiveHref}"]`
    );
    if (!activeLink || activeLink.offsetWidth === 0) {
      surface.style.opacity = "0";
      return;
    }

    surface.style.width = `${activeLink.offsetWidth}px`;
    surface.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    surface.style.opacity = "1";
  }, [dockActiveHref]);

  useLayoutEffect(() => {
    syncSurface();
  }, [syncSurface]);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const observer = new ResizeObserver(syncSurface);
    observer.observe(dock);
    window.addEventListener("resize", syncSurface);
    document.fonts?.ready.then(syncSurface);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncSurface);
    };
  }, [syncSurface]);

  const handleCloseMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const handleNavigate = useCallback((href: string) => {
    setActiveHref(href);
  }, []);

  const handleLogoClick = () => {
    setActiveHref("#home");
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          {/* Component A — Official Brand Wordmark */}
          <Link
            to="/"
            onClick={handleLogoClick}
            aria-label="IDEON LABS Home"
            className="site-logo"
          >
            <span className="site-logo-primary">
              ideon<span className="site-logo-dot">.</span>
            </span>
            <span className="site-logo-sub">LABS</span>
          </Link>

          {/* Component B — Independent Morphing Navigation Dock */}
          <nav
            ref={dockRef}
            aria-label="Primary navigation"
            className="site-dock"
          >
            <span
              ref={surfaceRef}
              aria-hidden="true"
              className="dock-active-surface"
            />
            {NAV_ITEMS.map((item) => {
              const isActive = dockActiveHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavigate(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className="dock-link"
                >
                  <span className="dock-link-dot" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Component C — Split Architectural CTA & Mobile Toggle */}
          <div className="site-header-actions">
            <a
              href="#contact"
              onClick={() => handleNavigate("#contact")}
              className="site-cta"
            >
              <span className="site-cta-label">Start Your Project</span>
              <span className="site-cta-arrow" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="site-menu-toggle"
            >
              <span>{isMobileMenuOpen ? "Close" : "Menu"}</span>
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        items={NAV_ITEMS}
        activeHref={activeHref}
        returnFocusRef={menuButtonRef}
        onNavigate={handleNavigate}
        onClose={handleCloseMenu}
      />
    </>
  );
}
