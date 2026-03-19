import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { primaryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Контакты | FORGE PC",
  description:
    "Расскажи, для чего тебе нужен ПК, и мы подберём точную конфигурацию под задачи и бюджет.",
};

export default function ContactsPage() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="pill">Контакты FORGE PC</p>
        <h1>Свяжись с нами</h1>
        <p>
          Расскажи, для чего тебе нужен ПК, какой у тебя бюджет и что для тебя
          важно. Мы поможем подобрать конфигурацию и ответим на вопросы.
        </p>
      </section>

      <section className="section-grid section-grid--2" style={{ marginTop: "1.2rem" }}>
        <ContactForm />
        <article className="glass-card">
          <img src={primaryImages.studio} alt="Консультация по сборке ПК" className="image-block" />
          <h2 style={{ marginTop: "0.8rem" }}>Что можно обсудить в заявке</h2>
          <div className="section-grid" style={{ marginTop: "0.8rem" }}>
            <p>• Подбор под конкретные игры, программы и разрешение.</p>
            <p>• Сценарии стриминга, монтажа, 3D, Docker и Python-стека.</p>
            <p>• Локальный ИИ: Stable Diffusion, ComfyUI, Ollama, локальные LLM.</p>
            <p>• Разработку ИИ-агентов, RAG pipelines и vector database workloads.</p>
            <p>• Внешний вид: RGB, минимализм, белая/чёрная сборка.</p>
            <p>• Потенциал апгрейда и баланс бюджета.</p>
          </div>
        </article>
      </section>
    </main>
  );
}
