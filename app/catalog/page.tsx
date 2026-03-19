import type { Metadata } from "next";
import Link from "next/link";
import { CatalogGrid } from "@/components/catalog-grid";

export const metadata: Metadata = {
  title: "Каталог готовых сборок | FORGE PC",
  description:
    "Отобранные конфигурации под разные бюджеты и сценарии использования.",
};

export default function CatalogPage() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="pill">Каталог FORGE PC</p>
        <h1>Каталог готовых сборок</h1>
        <p>
          Отобранные конфигурации под разные бюджеты и сценарии использования.
          Можно купить как есть или использовать как основу для кастомной
          сборки.
        </p>
        <div className="button-row">
          <Link href="/configurator" className="button-primary">
            Перейти в конфигуратор
          </Link>
        </div>
      </section>

      <CatalogGrid />
    </main>
  );
}
