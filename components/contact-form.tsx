"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { useSiteSettings } from "@/components/site-provider";

const telegramLink = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL ?? "https://t.me";

type FormState = {
  name: string;
  email: string;
  tasks: string;
  budget: string;
  appearance: string;
  comment: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  tasks: "",
  budget: "",
  appearance: "",
  comment: "",
};

export function ContactForm() {
  const { city } = useSiteSettings();
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, city }),
      });

      if (!response.ok) {
        throw new Error("Не удалось отправить заявку.");
      }

      setStatus("success");
      setMessage("Заявка отправлена. Мы свяжемся с вами в ближайшее время.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setMessage("Ошибка отправки. Попробуйте ещё раз или напишите в Telegram.");
    }
  };

  const onChange =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  return (
    <form className="glass-card" onSubmit={handleSubmit}>
      <h2>Форма обратной связи</h2>
      <p className="soft-text">
        Город заявки: <strong>{city}</strong>
      </p>
      <div className="section-grid" style={{ marginTop: "0.9rem" }}>
        <label>
          Имя
          <input
            required
            type="text"
            value={form.name}
            onChange={onChange("name")}
            className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            placeholder="Как к вам обращаться"
          />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            value={form.email}
            onChange={onChange("email")}
            className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            placeholder="name@example.com"
          />
        </label>
        <label>
          Для каких задач нужен ПК
          <input
            required
            type="text"
            value={form.tasks}
            onChange={onChange("tasks")}
            className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            placeholder="Игры, монтаж, локальный ИИ, 3D, разработка..."
          />
        </label>
        <label>
          Бюджет
          <input
            required
            type="text"
            value={form.budget}
            onChange={onChange("budget")}
            className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            placeholder="Например: 220 000 ₽"
          />
        </label>
        <label>
          Пожелания по внешнему виду
          <input
            type="text"
            value={form.appearance}
            onChange={onChange("appearance")}
            className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            placeholder="Белая сборка, минимализм, RGB..."
          />
        </label>
        <label>
          Комментарий
          <textarea
            rows={4}
            value={form.comment}
            onChange={onChange("comment")}
            className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            placeholder="Уточните игры, программы, задачи и требования"
          />
        </label>
      </div>
      <div className="button-row">
        <button
          type="submit"
          className="button-primary"
          disabled={status === "loading"}
          style={{ opacity: status === "loading" ? 0.7 : 1, cursor: "pointer" }}
        >
          {status === "loading" ? "Отправляем..." : "Отправить заявку"}
        </button>
        <a href={telegramLink} target="_blank" rel="noreferrer" className="button-secondary">
          Написать в Telegram
        </a>
      </div>
      {message ? (
        <p
          style={{
            marginTop: "0.8rem",
            color: status === "error" ? "#ff5b5b" : "var(--text-primary)",
          }}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
