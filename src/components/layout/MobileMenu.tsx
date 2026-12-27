import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type RefObject } from "react";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export interface NavItem {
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
 * Responsive mobile navigation drawer with focus management, focus trap, Escape dismissal, and scroll locking.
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

          {/* Slide-down Menu Panel */}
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
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[60px] z-50 max-h-[calc(100dvh-60px)] overflow-y-auto border-b border-[var(--header-border)] bg-[var(--header-bg)] text-[var(--header-text)] focus:outline-none lg:hidden"
          >
            <Container className="py-6">
              <nav aria-label="Mobile primary navigation">
                <ul className="flex flex-col divide-y divide-[var(--header-border)]">
                  {items.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => handleLinkClick(item.href)}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex min-h-[44px] items-center justify-between rounded-[4px] py-3 font-body text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--header-accent)] ${
                            isActive
                              ? "text-[var(--header-accent)]"
                              : "text-[var(--header-text)] hover:text-[var(--header-accent)]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[var(--header-accent)]"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-6 border-t border-[var(--header-border)] pt-6">
                <Button
                  href="#contact"
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<ArrowUpRight size={17} />}
                  onClick={() => handleLinkClick("#contact")}
                  className="header-cta-btn font-heading font-semibold"
                >
                  Start Your Project
                </Button>
              </div>
            </Container>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
