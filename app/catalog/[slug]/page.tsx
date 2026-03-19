import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogBuilds } from "@/lib/site-data";

type BuildPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return catalogBuilds.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({
  params,
}: BuildPageProps): Promise<Metadata> {
  const { slug } = await params;
  const build = catalogBuilds.find((item) => item.slug === slug);

  if (!build) {
    return {
      title: "Сборка не найдена | FORGE PC",
    };
  }

  return {
    title: `${build.title} | FORGE PC`,
    description: build.description,
  };
}

export default async function BuildPage({ params }: BuildPageProps) {
  const { slug } = await params;
  const build = catalogBuilds.find((item) => item.slug === slug);

  if (!build) {
    notFound();
  }

  return (
    <main className="page-shell">
      <article className="page-intro">
        <p className="pill">{build.category}</p>
        <h1>{build.title}</h1>
        <p>{build.tagline}</p>
        <img src={build.image} alt={build.title} className="image-block" />
        <div className="button-row">
          <Link href="/configurator" className="button-primary">
            Кастомизировать сборку
          </Link>
          <Link href="/contacts" className="button-secondary">
            Оставить заявку
          </Link>
        </div>
      </article>

      <section className="section-grid section-grid--2" style={{ marginTop: "1.2rem" }}>
        <div className="glass-card">
          <h2>Описание и задачи</h2>
          <p>{build.description}</p>
          <div className="pill-row" style={{ marginTop: "0.8rem" }}>
            {build.chips.map((chip) => (
              <span key={chip} className="pill">
                {chip}
              </span>
            ))}
          </div>
          <p style={{ marginTop: "1rem", fontWeight: 700 }}>Стоимость: {build.price}</p>
        </div>

        <div className="glass-card">
          <h2>Ключевые комплектующие</h2>
          <div className="section-grid" style={{ marginTop: "0.7rem" }}>
            <p>
              <strong>Процессор:</strong> {build.specs.cpu}
            </p>
            <p>
              <strong>Видеокарта:</strong> {build.specs.gpu}
            </p>
            <p>
              <strong>Оперативная память:</strong> {build.specs.ram}
            </p>
            <p>
              <strong>Накопители:</strong> {build.specs.storage}
            </p>
            <p>
              <strong>Материнская плата:</strong> {build.specs.motherboard}
            </p>
            <p>
              <strong>Блок питания:</strong> {build.specs.psu}
            </p>
            <p>
              <strong>Охлаждение:</strong> {build.specs.cooling}
            </p>
          </div>
        </div>
      </section>

      <section className="glass-card" style={{ marginTop: "1rem" }}>
        <h2>Ориентировочная производительность</h2>
        <p className="soft-text">
          Наглядные ориентиры по FPS и рабочим нагрузкам для оценки уровня
          сборки.
        </p>
        <div className="section-grid section-grid--2">
          {build.benchmarks.map((metric) => (
            <div key={metric.label} className="metric-bar">
              <div className="metric-bar__head">
                <span>{metric.label}</span>
                <span>{metric.value}</span>
              </div>
              <div className="metric-bar__line">
                <span style={{ width: `${Math.min(metric.value, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="soft-text" style={{ marginTop: "0.8rem" }}>
          Показатели ориентировочные и зависят от настроек, сцены нагрузки,
          версии ПО и конкретной конфигурации.
        </p>
      </section>
    </main>
  );
}
