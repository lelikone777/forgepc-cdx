import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Блог | FORGE PC",
  description:
    "Обзоры комплектующих, советы по выбору ПК и разбор производительности в реальных сценариях.",
};

const topicExamples = [
  "Как выбрать ПК для игр в 2026 году",
  "Какая видеокарта нужна для Stable Diffusion и ComfyUI",
  "ПК для локальных LLM: что важно",
  "Сборка для Unreal Engine 5",
  "Лучший ПК для монтажа и DaVinci Resolve",
  "Сколько ОЗУ нужно для ИИ-агентов и контейнеров",
  "Как выбрать ПК под ARC Raiders, Resident Evil 9 и современные AAA-игры",
];

export default function BlogPage() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="pill">Блог FORGE PC</p>
        <h1>Блог о сборках, железе и производительности</h1>
        <p>
          Обзоры комплектующих, советы по выбору ПК, сравнения видеокарт и
          процессоров, подбор сборок под игры, 3D, монтаж, локальный ИИ,
          нейросети и реальные рабочие сценарии без лишнего шума.
        </p>
      </section>

      <section className="glass-card" style={{ marginTop: "1.2rem" }}>
        <h2>Примеры тем статей</h2>
        <div className="pill-row">
          {topicExamples.map((topic) => (
            <span key={topic} className="pill">
              {topic}
            </span>
          ))}
        </div>
      </section>

      <section className="section-grid section-grid--3" style={{ marginTop: "1rem" }}>
        {blogPosts.map((post) => (
          <article key={post.slug} className="glass-card">
            <img src={post.image} alt={post.title} className="image-block" loading="lazy" />
            <p className="pill" style={{ marginTop: "0.75rem", width: "fit-content" }}>
              {post.category}
            </p>
            <h2 style={{ marginTop: "0.7rem", fontSize: "1.15rem" }}>{post.title}</h2>
            <p>{post.excerpt}</p>
            <p className="soft-text">Время чтения: {post.readTime}</p>
            <div className="button-row">
              <Link href="/contacts" className="button-secondary">
                Получить разбор под свою задачу
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
