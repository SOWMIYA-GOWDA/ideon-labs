import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { MobileMenu, type NavItem } from "./MobileMenu";

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

/**
 * Sticky editorial site header with wordmark, desktop navigation, CTA, and mobile drawer.
 */
export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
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
      <header className="sticky top-0 z-50 w-full border-b border-[var(--header-border)] bg-[var(--header-bg)] text-[var(--header-text)]">
        <Container className="flex h-[59px] items-center justify-between gap-5 lg:h-[63px] lg:gap-6">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={handleLogoClick}
            aria-label="IDEON LABS Home"
            className="group inline-flex shrink-0 flex-col rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--header-accent)]"
          >
            <span className="font-heading text-[1.45rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--header-logo-primary)]">
              ideon<span className="text-[var(--header-accent)]">.</span>
            </span>
            <span className="mt-0.5 font-body text-[0.5625rem] font-semibold uppercase tracking-[0.26em] text-[var(--header-logo-secondary)]">
              LABS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavigate(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative whitespace-nowrap py-2 font-body text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--header-accent)] ${
                    isActive
                      ? "text-[var(--header-accent)]"
                      : "text-[var(--header-text)] hover:text-[var(--header-accent)]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0.5 h-[1.5px] origin-left bg-[var(--header-accent)] transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 max-[350px]:gap-2">
            <Button
              href="#contact"
              variant="primary"
              size="sm"
              rightIcon={<ArrowUpRight size={14} />}
              onClick={() => handleNavigate("#contact")}
              className="header-cta-btn hidden h-[37px] gap-1.5 whitespace-nowrap px-[18px] py-0 font-heading text-[13px] font-semibold max-[350px]:px-3 lg:inline-flex"
            >
              Start Your Project
            </Button>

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
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--header-border)] text-[var(--header-text)] hover:border-[var(--header-accent)] hover:text-[var(--header-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--header-accent)] lg:hidden"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </Container>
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
