import type { Metadata } from "next";
import Link from "next/link";
import { ConfiguratorCore } from "@/components/configurator-core";

export const metadata: Metadata = {
  title: "Конфигуратор ПК | FORGE PC",
  description:
    "Собери систему под свои задачи, бюджет и требования к производительности.",
};

export default function ConfiguratorPage() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="pill">Конфигуратор FORGE PC</p>
        <h1>Конфигуратор ПК</h1>
        <p>
          Собери систему под свои задачи, бюджет и требования к
          производительности. Меняй комплектующие, сравнивай варианты и смотри
          итоговую стоимость в реальном времени.
        </p>
        <div className="button-row">
          <Link href="/catalog" className="button-secondary">
            Смотреть готовые сборки
          </Link>
          <Link href="/contacts" className="button-primary">
            Получить консультацию по сборке
          </Link>
        </div>
      </section>

      <section style={{ marginTop: "1.1rem" }}>
        <ConfiguratorCore />
      </section>
    </main>
  );
}
