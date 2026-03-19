"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cityOptions, navigationLinks } from "@/lib/site-data";
import { useSiteSettings } from "@/components/site-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { city, setCity, theme, toggleTheme } = useSiteSettings();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand-logo" aria-label="FORGE PC">
          <span className="brand-logo__mark">FORGE</span>
          <span className="brand-logo__label">ПК-студия</span>
        </Link>

        <nav className="desktop-nav" aria-label="Основное меню">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`desktop-nav__link ${
                pathname === link.href ? "desktop-nav__link--active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-controls">
          <div className="city-switcher" role="group" aria-label="Выбор города">
            {cityOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCity(option)}
                className={`city-switcher__button ${
                  city === option ? "city-switcher__button--active" : ""
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="theme-switcher"
            onClick={toggleTheme}
            aria-label="Переключить тему"
          >
            <span className="theme-switcher__dot" />
            {theme === "light" ? "Светлая тема" : "Тёмная тема"}
          </button>

          <Link href="/configurator" className="header-cta">
            Начать сборку
          </Link>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            Меню
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${isMenuOpen ? "mobile-menu--open" : ""}`}
      >
        <div className="mobile-menu__links">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`mobile-menu__link ${
                pathname === link.href ? "mobile-menu__link--active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
