import type { Metadata } from "next";
import Link from "next/link";
import { primaryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "О компании | FORGE PC",
  description:
    "Мы собираем компьютеры, которые хочется включить сразу: мощно, аккуратно и с честным подбором.",
};

const values = [
  "Честный подбор под задачу и бюджет",
  "Прозрачная логика выбора комплектующих",
  "Чистая сборка и аккуратный кабель-менеджмент",
  "Тестирование и контроль температур",
  "Поддержка после покупки и план апгрейда",
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="pill">О FORGE PC</p>
        <h1>Мы собираем компьютеры, которые хочется включить сразу.</h1>
        <p>
          Наша задача — не просто продать комплектующие, а создать систему,
          которая будет мощной, надёжной, красивой и понятной по логике выбора.
          Мы ценим аккуратность, производительность и честный подход к каждой
          конфигурации.
        </p>
        <p>
          Мы собираем системы как для игр, так и для профессиональной работы,
          3D, монтажа, разработки, локальных моделей и современных ИИ-задач.
        </p>
      </section>

      <section className="section-grid section-grid--2" style={{ marginTop: "1.2rem" }}>
        <article className="glass-card">
          <img src={primaryImages.workshop} alt="Процесс сборки ПК" className="image-block" />
          <h2 style={{ marginTop: "0.8rem" }}>Как мы работаем</h2>
          <p>
            Каждый проект начинается с анализа задач и заканчивается выдачей
            полностью готовой системы. Настраиваем BIOS, проверяем стабильность,
            доводим охлаждение и только после этого передаём клиенту.
          </p>
        </article>
        <article className="glass-card">
          <img src={primaryImages.quality} alt="Аккуратная сборка" className="image-block" />
          <h2 style={{ marginTop: "0.8rem" }}>Что для нас важно</h2>
          <div className="section-grid" style={{ marginTop: "0.8rem" }}>
            {values.map((value) => (
              <p key={value}>• {value}</p>
            ))}
          </div>
        </article>
      </section>

      <section className="glass-card" style={{ marginTop: "1rem" }}>
        <h2>Проекты под любой сценарий</h2>
        <p className="soft-text">
          Игры, стриминг, монтаж, 3D, локальный ИИ, Python-стек, контейнеры,
          RAG pipelines, vector database workloads и multi-container development
          environments.
        </p>
        <div className="button-row">
          <Link href="/catalog" className="button-secondary">
            Смотреть каталог сборок
          </Link>
          <Link href="/configurator" className="button-primary">
            Собрать свою конфигурацию
          </Link>
        </div>
      </section>
    </main>
  );
}
