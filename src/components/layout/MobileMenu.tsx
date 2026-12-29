import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type RefObject } from "react";
import { Button } from "../ui/Button";

export interface NavItem {
  index: string;
  label: string;
  href: string;
}

export interface MobileMenuProps {
  isOpen: boolean;
  items: NavItem[];
  activeHref: string;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  onNavigate: (href: string) => void;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Editorial mobile navigation index with focus management, focus trap, Escape dismissal, and scroll locking.
 */
export function MobileMenu({
  isOpen,
  items,
  activeHref,
  returnFocusRef,
  onNavigate,
  onClose,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const toggle = returnFocusRef.current;
        const target = toggle?.getClientRects().length
          ? toggle
          : toggle?.closest("header")?.querySelector("a");
        target?.focus({ preventScroll: true });
      }
      return;
    }

    wasOpenRef.current = true;
    // Match the desktop breakpoint used to hide the drawer and its toggle.
    const desktop = matchMedia("(min-width: 64rem)");
    if (desktop.matches) {
      onClose();
      return;
    }
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    desktop.addEventListener("change", closeOnDesktop);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the mobile navigation drawer once mounted.
    const rafId = window.requestAnimationFrame(() => {
      const focusables =
        panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables && focusables.length > 0) {
        focusables[0].focus();
      } else {
        panelRef.current?.focus();
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !panelRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !panelRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen, onClose, returnFocusRef]);

  const handleLinkClick = (href: string) => {
    onNavigate(href);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <m.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-x-0 top-[60px] bottom-0 z-40 bg-dark/30 lg:hidden"
          />

          {/* Editorial Slide-down Navigation Index */}
          <m.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mobile-nav-panel lg:hidden"
          >
            <div className="mobile-nav-inner">
              <div className="mobile-nav-meta" aria-hidden="true">
                <span>IDEON LABS / EXPLORE</span>
                <span>06</span>
              </div>

              <nav aria-label="Mobile primary navigation">
                <ul className="mobile-nav-list">
                  {items.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <li key={item.href} className="mobile-nav-item">
                        <a
                          href={item.href}
                          onClick={() => handleLinkClick(item.href)}
                          aria-current={isActive ? "page" : undefined}
                          className="mobile-nav-link"
                        >
                          <span className="mobile-nav-index" aria-hidden="true">
                            {item.index}
                          </span>
                          <span className="mobile-nav-label">{item.label}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="mobile-nav-dot"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mobile-nav-footer">
                <Button
                  href="#contact"
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<ArrowUpRight size={17} />}
                  onClick={() => handleLinkClick("#contact")}
                  className="header-cta-btn"
                >
                  Start Your Project
                </Button>
                <p className="mobile-nav-signature" aria-hidden="true">
                  From Ideas to Implementation.
                </p>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
