"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Mode =
  | "Игры"
  | "Стриминг"
  | "Монтаж и дизайн"
  | "3D и разработка"
  | "Локальный ИИ"
  | "ИИ-агенты и автоматизация"
  | "Рабочая станция";

type PartOption = {
  id: string;
  name: string;
  price: number;
  score: number;
  socket?: "AM5" | "LGA1851";
  powerNeed?: number;
  wattage?: number;
  vram?: number;
  ramSize?: number;
};

type BuildState = {
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  board: string;
  psu: string;
  case: string;
  cooling: string;
};

const modes: Mode[] = [
  "Игры",
  "Стриминг",
  "Монтаж и дизайн",
  "3D и разработка",
  "Локальный ИИ",
  "ИИ-агенты и автоматизация",
  "Рабочая станция",
];

const parts = {
  cpu: [
    { id: "cpu1", name: "AMD Ryzen 7 9700X", price: 46900, score: 76, socket: "AM5" },
    { id: "cpu2", name: "AMD Ryzen 9 9950X", price: 78900, score: 95, socket: "AM5" },
    {
      id: "cpu3",
      name: "Intel Core Ultra 7 265K",
      price: 54900,
      score: 82,
      socket: "LGA1851",
    },
    {
      id: "cpu4",
      name: "Intel Core Ultra 9 285K",
      price: 87900,
      score: 98,
      socket: "LGA1851",
    },
  ] satisfies PartOption[],
  gpu: [
    {
      id: "gpu1",
      name: "NVIDIA GeForce RTX 5070 12 ГБ",
      price: 89900,
      score: 78,
      powerNeed: 250,
      vram: 12,
    },
    {
      id: "gpu2",
      name: "NVIDIA GeForce RTX 5070 Ti 16 ГБ",
      price: 124900,
      score: 88,
      powerNeed: 285,
      vram: 16,
    },
    {
      id: "gpu3",
      name: "NVIDIA GeForce RTX 5080 16 ГБ",
      price: 169900,
      score: 95,
      powerNeed: 320,
      vram: 16,
    },
    {
      id: "gpu4",
      name: "NVIDIA GeForce RTX 5090 24 ГБ",
      price: 259900,
      score: 100,
      powerNeed: 450,
      vram: 24,
    },
  ] satisfies PartOption[],
  ram: [
    { id: "ram1", name: "32 ГБ DDR5 6000", price: 15900, score: 62, ramSize: 32 },
    { id: "ram2", name: "64 ГБ DDR5 6400", price: 31900, score: 82, ramSize: 64 },
    { id: "ram3", name: "96 ГБ DDR5 6400", price: 48900, score: 92, ramSize: 96 },
    { id: "ram4", name: "128 ГБ DDR5 6400", price: 63900, score: 98, ramSize: 128 },
  ] satisfies PartOption[],
  storage: [
    { id: "storage1", name: "SSD NVMe 1 ТБ", price: 9900, score: 40 },
    { id: "storage2", name: "SSD NVMe 2 ТБ", price: 16900, score: 62 },
    { id: "storage3", name: "SSD NVMe 2 ТБ + SSD 2 ТБ", price: 31900, score: 78 },
    { id: "storage4", name: "SSD NVMe Gen5 4 ТБ", price: 55900, score: 96 },
  ] satisfies PartOption[],
  board: [
    { id: "board1", name: "B650 Wi-Fi", price: 22900, score: 58, socket: "AM5" },
    { id: "board2", name: "X870E Creator", price: 46900, score: 92, socket: "AM5" },
    {
      id: "board3",
      name: "Z890 Wi-Fi",
      price: 35900,
      score: 76,
      socket: "LGA1851",
    },
    {
      id: "board4",
      name: "Z890 Workstation",
      price: 48900,
      score: 94,
      socket: "LGA1851",
    },
  ] satisfies PartOption[],
  psu: [
    { id: "psu1", name: "750 Вт Gold", price: 14900, score: 58, wattage: 750 },
    { id: "psu2", name: "850 Вт Gold", price: 19900, score: 73, wattage: 850 },
    { id: "psu3", name: "1000 Вт Platinum", price: 30900, score: 91, wattage: 1000 },
    { id: "psu4", name: "1200 Вт Platinum", price: 41900, score: 98, wattage: 1200 },
  ] satisfies PartOption[],
  case: [
    { id: "case1", name: "Корпус Mid Tower Airflow", price: 10900, score: 60 },
    { id: "case2", name: "Панорамный корпус RGB", price: 18900, score: 78 },
    { id: "case3", name: "Премиальный алюминиевый корпус", price: 33900, score: 93 },
  ] satisfies PartOption[],
  cooling: [
    { id: "cool1", name: "Башенный кулер", price: 7900, score: 56 },
    { id: "cool2", name: "СЖО 240 мм", price: 13900, score: 72 },
    { id: "cool3", name: "СЖО 360 мм", price: 18900, score: 89 },
    { id: "cool4", name: "Кастомный контур", price: 52900, score: 100 },
  ] satisfies PartOption[],
};

const modeMultipliers: Record<Mode, number> = {
  Игры: 1.03,
  Стриминг: 1,
  "Монтаж и дизайн": 0.95,
  "3D и разработка": 0.93,
  "Локальный ИИ": 0.9,
  "ИИ-агенты и автоматизация": 0.92,
  "Рабочая станция": 0.94,
};

const initialState: BuildState = {
  cpu: "cpu1",
  gpu: "gpu1",
  ram: "ram1",
  storage: "storage2",
  board: "board1",
  psu: "psu2",
  case: "case1",
  cooling: "cool2",
};

function findPart(group: keyof BuildState, id: string): PartOption {
  const pool = parts[group] as PartOption[];
  return pool.find((item) => item.id === id) ?? pool[0];
}

export function ConfiguratorCore() {
  const [mode, setMode] = useState<Mode>("Игры");
  const [state, setState] = useState<BuildState>(initialState);

  const selected = useMemo(
    () => ({
      cpu: findPart("cpu", state.cpu),
      gpu: findPart("gpu", state.gpu),
      ram: findPart("ram", state.ram),
      storage: findPart("storage", state.storage),
      board: findPart("board", state.board),
      psu: findPart("psu", state.psu),
      case: findPart("case", state.case),
      cooling: findPart("cooling", state.cooling),
    }),
    [state],
  );

  const total = useMemo(
    () =>
      selected.cpu.price +
      selected.gpu.price +
      selected.ram.price +
      selected.storage.price +
      selected.board.price +
      selected.psu.price +
      selected.case.price +
      selected.cooling.price,
    [selected],
  );

  const score = Math.round(
    (selected.cpu.score * 0.24 +
      selected.gpu.score * 0.44 +
      selected.ram.score * 0.12 +
      selected.storage.score * 0.06 +
      selected.board.score * 0.06 +
      selected.psu.score * 0.04 +
      selected.cooling.score * 0.04) *
      modeMultipliers[mode],
  );

  const compatibility = useMemo(() => {
    const checks: { label: string; ok: boolean; details: string }[] = [];
    const socketOk = selected.cpu.socket === selected.board.socket;
    checks.push({
      label: "Совместимость CPU и материнской платы",
      ok: socketOk,
      details: socketOk
        ? "Сокеты совпадают, платформа подобрана корректно."
        : "Сокеты не совпадают, нужна другая материнская плата.",
    });

    const powerBudget = (selected.psu.wattage ?? 0) - (selected.gpu.powerNeed ?? 0);
    const powerOk = powerBudget >= 260;
    checks.push({
      label: "Запас блока питания",
      ok: powerOk,
      details: powerOk
        ? "Есть запас по питанию для пиковых нагрузок."
        : "Нужен более мощный блок питания.",
    });

    if (mode === "Локальный ИИ" || mode === "ИИ-агенты и автоматизация") {
      const aiGpuOk = (selected.gpu.vram ?? 0) >= 16;
      const aiRamOk = (selected.ram.ramSize ?? 0) >= 64;
      checks.push({
        label: "Запас видеопамяти под локальный ИИ",
        ok: aiGpuOk,
        details: aiGpuOk
          ? "Объём VRAM подходит для генерации и локальных моделей."
          : "Рекомендуется видеокарта от 16 ГБ VRAM.",
      });
      checks.push({
        label: "Объём ОЗУ под контейнеры и многозадачность",
        ok: aiRamOk,
        details: aiRamOk
          ? "Объём ОЗУ подходит для тяжелых workflow."
          : "Рекомендуется 64 ГБ и выше под ИИ-агентов.",
      });
    }

    return checks;
  }, [mode, selected]);

  const perfRows = useMemo(
    () => [
      {
        label:
          mode === "Игры"
            ? "Ожидаемый FPS в современных AAA (QHD)"
            : "Производительность в профильной задаче",
        value: Math.min(100, Math.max(48, Math.round(score * 1.15))),
      },
      {
        label:
          mode === "Локальный ИИ" || mode === "ИИ-агенты и автоматизация"
            ? "Скорость инференса и генерации"
            : "Стабильность под длительной нагрузкой",
        value: Math.min(100, Math.max(44, Math.round(score * 1.05))),
      },
      {
        label: "Запас под апгрейд и новые задачи",
        value: Math.min(
          100,
          Math.max(40, Math.round((selected.psu.score + selected.board.score) / 2)),
        ),
      },
    ],
    [mode, score, selected],
  );

  const setPart = (key: keyof BuildState, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="section-grid section-grid--2">
      <section className="glass-card">
        <h2>Режимы под задачу</h2>
        <div className="pill-row">
          {modes.map((modeItem) => (
            <button
              key={modeItem}
              type="button"
              className="pill"
              onClick={() => setMode(modeItem)}
              style={{
                cursor: "pointer",
                background: mode === modeItem ? "var(--accent-soft)" : undefined,
              }}
            >
              {modeItem}
            </button>
          ))}
        </div>

        <div className="section-grid" style={{ marginTop: "1rem" }}>
          <label>
            Процессор
            <select
              value={state.cpu}
              onChange={(event) => setPart("cpu", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.cpu.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Видеокарта
            <select
              value={state.gpu}
              onChange={(event) => setPart("gpu", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.gpu.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Оперативная память
            <select
              value={state.ram}
              onChange={(event) => setPart("ram", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.ram.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Накопитель
            <select
              value={state.storage}
              onChange={(event) => setPart("storage", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.storage.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Материнская плата
            <select
              value={state.board}
              onChange={(event) => setPart("board", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.board.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Блок питания
            <select
              value={state.psu}
              onChange={(event) => setPart("psu", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.psu.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Корпус
            <select
              value={state.case}
              onChange={(event) => setPart("case", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.case.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>

          <label>
            Охлаждение
            <select
              value={state.cooling}
              onChange={(event) => setPart("cooling", event.target.value)}
              className="w-full mt-2 rounded-xl border border-[var(--border-color)] bg-transparent p-3"
            >
              {parts.cooling.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.price.toLocaleString("ru-RU")} ₽
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="glass-card">
        <h2>Итог и проверка</h2>
        <p className="soft-text">
          Цена обновляется в реальном времени, а ключевые узлы проверяются на
          совместимость под выбранный режим.
        </p>

        <div className="section-grid">
          <article className="glass-card">
            <h3>Итоговая стоимость</h3>
            <p style={{ fontSize: "clamp(1.6rem, 4vw, 2.6rem)", fontWeight: 800 }}>
              {total.toLocaleString("ru-RU")} ₽
            </p>
            <p className="soft-text">Индекс производительности: {score} / 100</p>
          </article>

          <article className="glass-card">
            <h3>Проверка совместимости</h3>
            <div className="section-grid">
              {compatibility.map((check) => (
                <div key={check.label} className="metric-bar">
                  <p className="metric-bar__head">
                    <span>{check.label}</span>
                    <span>{check.ok ? "Ок" : "Внимание"}</span>
                  </p>
                  <p className="soft-text">{check.details}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="glass-card">
            <h3>Ожидаемый результат</h3>
            <div className="section-grid">
              {perfRows.map((item) => (
                <div key={item.label} className="metric-bar">
                  <div className="metric-bar__head">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="metric-bar__line">
                    <span style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="soft-text" style={{ marginTop: "0.7rem" }}>
              Подбор под игру и бюджет • Подбор под рабочие задачи • Подбор под
              локальный ИИ
            </p>
          </article>
        </div>

        <div className="button-row">
          <Link href="/contacts" className="button-primary">
            Отправить конфигурацию на консультацию
          </Link>
        </div>
      </section>
    </div>
  );
}
