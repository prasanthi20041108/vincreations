"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "VIN Stars", href: "/vin-stars" },
  { label: "Brand Connect", href: "/brand-connect" },
  { label: "VIN Podcasts", href: "/podcasts" },
  { label: "VIN Dreams", href: "/vin-dreams" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Entrepreneurs", href: "/entrepreneurs" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="announcement">
        <span>VIN CREATIONS</span>
        <span>Where every dream gets a stage</span>
      </div>
      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="nav-shell">
          <Link
            className="brand-lockup"
            href="/"
            aria-label="VIN Creations home"
            onClick={closeMenu}
          >
            <Image
              src="/logos/vin-creations.png"
              alt="VIN Creations — Where Every Dream Gets a Stage"
              width={560}
              height={180}
              sizes="(max-width: 680px) 122px, 154px"
              loading="eager"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={isActive(item.href) ? "is-active" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link
              className="nav-login"
              href="/login"
              aria-current={isActive("/login") ? "page" : undefined}
              onClick={closeMenu}
            >
              Login
            </Link>
            <Link className="button button-gold" href="/register" onClick={closeMenu}>
              Join VIN
            </Link>
            <button
              className="menu-toggle"
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="mobile-menu"
              id="mobile-navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.2,
                ease: "easeOut",
              }}
            >
              <nav aria-label="Mobile navigation">
                {navigation.map((item, index) => (
                  <Link
                    href={item.href}
                    key={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={isActive(item.href) ? "is-active" : undefined}
                  >
                    {item.label}
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </Link>
                ))}
              </nav>
              <div className="mobile-menu-actions">
                <Link className="nav-login" href="/login" onClick={closeMenu}>
                  Login
                </Link>
                <Link className="button button-gold" href="/register" onClick={closeMenu}>
                  Join VIN
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
