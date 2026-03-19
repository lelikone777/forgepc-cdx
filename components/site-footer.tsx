"use client";

import Link from "next/link";
import { navigationLinks } from "@/lib/site-data";
import { useSiteSettings } from "@/components/site-provider";

const telegramLink = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL ?? "https://t.me";

export function SiteFooter() {
  const { city } = useSiteSettings();

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <p className="site-footer__logo">FORGE PC</p>
          <p className="site-footer__text">
            Кастомные ПК под игры, профессиональную работу, локальный ИИ и
            тяжёлые вычисления.
          </p>
          <p className="site-footer__city">Текущий город: {city}</p>
        </div>

        <div>
          <p className="site-footer__title">Разделы</p>
          <nav className="site-footer__links" aria-label="Разделы сайта">
            {navigationLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="site-footer__title">Связь</p>
          <div className="site-footer__links">
            <Link href="/contacts">Оставить заявку</Link>
            <a href={telegramLink} target="_blank" rel="noreferrer">
              Написать в Telegram
            </a>
            <Link href="/configurator">Открыть конфигуратор</Link>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} FORGE PC. Все права защищены.</p>
        <p>Собрано с акцентом на производительность, эстетику и надёжность.</p>
      </div>
    </footer>
  );
}
