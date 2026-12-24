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
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [activeHref, setActiveHref] = useState<string>(() =>
    typeof window !== "undefined" && window.location.hash
      ? window.location.hash
      : "#home"
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    const handleHashChange = () => {
      setActiveHref(window.location.hash || "#home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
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
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          isScrolled
            ? "border-b border-text/15 bg-light/95 backdrop-blur-sm"
            : "border-b border-text/10 bg-light"
        }`}
      >
        <Container className="flex h-20 items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            to="/"
            onClick={handleLogoClick}
            aria-label="IDEON LABS Home"
            className="group inline-flex shrink-0 flex-col rounded-[4px] py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="font-heading text-[1.625rem] font-extrabold leading-none tracking-[-0.03em] text-text">
              ideon<span className="text-primary">.</span>
            </span>
            <span className="mt-0.5 font-body text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-text/80">
              LABS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavigate(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative whitespace-nowrap py-1 font-body text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                    isActive
                      ? "text-primary"
                      : "text-text hover:text-primary"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-primary transition-transform duration-200 ${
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
          <div className="flex items-center gap-3">
            <Button
              href="#contact"
              variant="primary"
              size="md"
              rightIcon={<ArrowUpRight size={16} />}
              onClick={() => handleNavigate("#contact")}
              className="hidden whitespace-nowrap font-heading font-semibold hover:border-accent hover:bg-accent hover:text-text focus-visible:outline-primary lg:inline-flex"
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-text/15 text-text transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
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
