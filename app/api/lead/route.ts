import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  email?: string;
  tasks?: string;
  budget?: string;
  appearance?: string;
  comment?: string;
  city?: string;
};

function normalize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const body = (await request.json()) as LeadPayload;
  const payload = {
    name: normalize(body.name),
    email: normalize(body.email),
    tasks: normalize(body.tasks),
    budget: normalize(body.budget),
    appearance: normalize(body.appearance),
    comment: normalize(body.comment),
    city: normalize(body.city) || "Москва",
  };

  if (!payload.name || !payload.email || !payload.tasks || !payload.budget) {
    return NextResponse.json(
      { error: "Заполните обязательные поля формы." },
      { status: 400 },
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (botToken && chatId) {
    const text = [
      "Новая заявка с сайта FORGE PC",
      "",
      `Город: ${payload.city}`,
      `Имя: ${payload.name}`,
      `Email: ${payload.email}`,
      `Задачи: ${payload.tasks}`,
      `Бюджет: ${payload.budget}`,
      `Внешний вид: ${payload.appearance || "Не указано"}`,
      `Комментарий: ${payload.comment || "Не указано"}`,
    ].join("\n");

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      },
    );

    if (!telegramResponse.ok) {
      return NextResponse.json(
        {
          error:
            "Заявка получена, но не удалось отправить сообщение в Telegram. Проверьте TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ ok: true });
}
