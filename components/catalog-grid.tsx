"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { catalogBuilds } from "@/lib/site-data";

const categories = [
  "Все",
  "Игровые ПК",
  "Премиальные игровые ПК",
  "Рабочие станции",
  "ПК для монтажа и 3D",
  "ПК для локального ИИ",
  "ПК для разработки и ИИ-агентов",
] as const;

type Category = (typeof categories)[number];

export function CatalogGrid() {
  const [category, setCategory] = useState<Category>("Все");

  const filtered = useMemo(() => {
    if (category === "Все") {
      return catalogBuilds;
    }

    return catalogBuilds.filter((build) => build.category === category);
  }, [category]);

  return (
    <section className="section-grid" style={{ marginTop: "1.2rem" }}>
      <div className="glass-card">
        <h2>Категории каталога</h2>
        <div className="pill-row">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className="pill"
              onClick={() => setCategory(item)}
              style={{
                cursor: "pointer",
                background: category === item ? "var(--accent-soft)" : undefined,
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="section-grid section-grid--3">
        {filtered.map((build) => (
          <article key={build.slug} className="glass-card">
            <img src={build.image} alt={build.title} className="image-block" loading="lazy" />
            <p className="pill" style={{ marginTop: "0.8rem", width: "fit-content" }}>
              {build.category}
            </p>
            <h3 style={{ marginTop: "0.6rem" }}>{build.title}</h3>
            <p>{build.tagline}</p>
            <div className="pill-row" style={{ marginTop: "0.8rem" }}>
              {build.chips.map((chip) => (
                <span key={chip} className="pill">
                  {chip}
                </span>
              ))}
            </div>
            <p style={{ marginTop: "0.8rem", fontWeight: 700 }}>{build.price}</p>
            <div className="button-row">
              <Link href={`/catalog/${build.slug}`} className="button-secondary">
                Подробнее
              </Link>
              <Link href="/configurator" className="button-primary">
                Кастомизировать
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
