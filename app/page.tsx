import Link from "next/link";
import { BrandMarquee } from "@/components/brand-marquee";
import { HomeSnapMode } from "@/components/home-snap-mode";
import { ImmersiveScreen } from "@/components/immersive-screen";
import { Reveal } from "@/components/reveal";
import {
  brandList,
  catalogBuilds,
  faqItems,
  heavyPrograms,
  performanceGames,
  primaryImages,
  readyBuildLabels,
} from "@/lib/site-data";

const powerCards = [
  "Под современные AAA-игры",
  "Под высокий FPS и стриминг",
  "Под монтаж, графику и 3D",
  "Под разработку и локальный ИИ",
  "Под тяжёлые рабочие сценарии",
  "Под тихую и холодную работу",
];

const qualityPoints = [
  "Точная совместимость комплектующих",
  "Чистая и аккуратная сборка",
  "Оптимальное охлаждение и воздушные потоки",
  "Стресс-тесты перед выдачей",
  "Настройка BIOS и системы",
  "Потенциал для будущего апгрейда",
];

const scenarioCards = [
  {
    title: "Для игр",
    text: "Высокий FPS, стабильная работа, запас по мощности",
  },
  {
    title: "Для стриминга",
    text: "Производительность в игре и в трансляции одновременно",
  },
  {
    title: "Для монтажа и дизайна",
    text: "Быстрый рендер, работа с тяжёлыми проектами и многозадачность",
  },
  {
    title: "Для 3D и разработки",
    text: "Надёжность под долгие нагрузки и профессиональные задачи",
  },
  {
    title: "Для локального ИИ",
    text: "Запуск локальных моделей, генерация, инференс, работа с нейросетями",
  },
  {
    title: "Для ИИ-агентов и автоматизации",
    text: "Разработка, тестирование, контейнеры, базы данных, векторные индексы и многозадачные окружения",
  },
];

const configuratorLabels = [
  "Процессор",
  "Видеокарта",
  "Оперативная память",
  "Накопитель",
  "Материнская плата",
  "Блок питания",
  "Корпус",
  "Охлаждение",
];

const configuratorHints = [
  "Цена обновляется в реальном времени",
  "Проверка совместимости",
  "Подбор под игру и бюджет",
  "Подбор под рабочие задачи",
  "Подбор под локальный ИИ",
];

const aiCards = [
  "Локальные нейросети и LLM",
  "Stable Diffusion и ComfyUI",
  "Разработка ИИ-агентов",
  "Python и ML-стек",
  "Docker и контейнеризация",
  "Unreal Engine и 3D",
  "Видеомонтаж и рендер",
  "Многозадачная профессиональная работа",
];

const pricingItems = [
  {
    title: "Базовые игровые сборки",
    text: "Для уверенного старта и популярных игр",
  },
  {
    title: "Продвинутые игровые ПК",
    text: "Для высоких настроек, многозадачности и запаса по мощности",
  },
  {
    title: "Премиальные сборки",
    text: "Для максимального FPS, тяжёлых проектов и флагманского железа",
  },
  {
    title: "Рабочие станции и ИИ-системы",
    text: "Для локальных моделей, генерации, разработки, рендера и тяжёлых вычислений",
  },
];

const processSteps = [
  {
    title: "1. Подбор конфигурации",
    text: "Определяем задачи, бюджет и ожидаемую производительность",
  },
  {
    title: "2. Подготовка комплектующих",
    text: "Подбираем совместимые и оптимальные по соотношению цены и результата компоненты",
  },
  {
    title: "3. Сборка и кабель-менеджмент",
    text: "Собираем аккуратно, чисто и с правильной организацией внутреннего пространства",
  },
  {
    title: "4. Тестирование",
    text: "Проверяем температуры, стабильность и работу под нагрузкой",
  },
  {
    title: "5. Настройка",
    text: "Подготавливаем систему к запуску, обновляем и оптимизируем",
  },
  {
    title: "6. Передача клиенту",
    text: "Ты получаешь готовую к работе систему",
  },
];

const appearancePoints = [
  "RGB и подсветка",
  "Минималистичные сборки",
  "Белые и чёрные конфигурации",
  "Корпуса под любой стиль",
  "Чистый внутренний вид",
];

const advantagePoints = [
  "Подбор под реальные задачи, а не по шаблону",
  "Прозрачная логика выбора комплектующих",
  "Аккуратная сборка и чистый кабель-менеджмент",
  "Проверка совместимости и тестирование",
  "Современные комплектующие",
  "Поддержка и консультация после покупки",
  "Конфигурации под игры, работу, ИИ и тяжёлые вычисления",
  "Грамотный баланс видеокарты, процессора, памяти и охлаждения",
];

const reviewItems = [
  "Получил именно ту производительность, на которую рассчитывал. Всё работает тихо, быстро и стабильно.",
  "Очень понравилась аккуратность сборки и то, как помогли подобрать конфиг без переплаты.",
  "Компьютер выглядит дорого, а в играх показывает отличный результат.",
  "Подобрали систему под локальные модели и тяжёлые рабочие задачи, всё работает очень уверенно.",
];

export default function Home() {
  return (
    <>
      <HomeSnapMode />
      <main>
        <ImmersiveScreen id="hero" background={primaryImages.hero}>
          <div className="hero-block">
            <p className="pill">Премиальная сборка ПК на заказ</p>
            <h1 className="hero-title">
              Максимум мощности.
              <br />
              Собран под тебя.
            </h1>
            <p className="hero-subtitle">
              Кастомные ПК на заказ для игр, стриминга, работы, монтажа, 3D,
              разработки, локального ИИ и тяжёлых задач. Точный подбор
              комплектующих, современный дизайн сборки, тестирование и
              производительность без компромиссов.
            </p>
            <div className="button-row">
              <Link href="/configurator" className="button-primary breath">
                Собрать свой ПК
              </Link>
              <Link href="/catalog" className="button-secondary">
                Посмотреть готовые сборки
              </Link>
            </div>
            <p className="soft-text">
              RTX 50 Series • AMD Ryzen • Intel Core Ultra • Гарантия •
              Стресс-тесты • Чистая сборка
            </p>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="power" background={primaryImages.neonRig}>
          <div className="page-intro">
            <h2>Мощность, которую видно сразу.</h2>
            <p>
              Каждая сборка проектируется под реальные задачи. Без случайных
              комплектующих, без слабых звеньев, без переплаты за ненужное.
              Только сбалансированная производительность, надёжность и запас на
              будущее.
            </p>
            <div className="section-grid section-grid--3">
              {powerCards.map((card, index) => (
                <Reveal key={card} delay={index * 60} className="glass-card">
                  <h3>{card}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="quality" background={primaryImages.quality}>
          <div className="page-intro">
            <h2>
              Не просто компьютер.
              <br />
              Продуманная система.
            </h2>
            <p>
              Мы собираем ПК так, как собирали бы для себя: с вниманием к
              совместимости, охлаждению, шуму, кабель-менеджменту, стабильности
              питания и удобству дальнейшего апгрейда.
            </p>
            <div className="section-grid section-grid--3">
              {qualityPoints.map((point, index) => (
                <Reveal key={point} delay={index * 80} className="glass-card">
                  <h3>{point}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="scenarios" background={primaryImages.workshop}>
          <div className="page-intro">
            <h2>Подбираем не по шаблону, а под твою задачу.</h2>
            <p>
              Игровой ПК, рабочая станция, универсальная домашняя система,
              сборка для стриминга, система для разработки ИИ-агентов или
              мощная машина для 3D и тяжёлых вычислений — конфигурация должна
              подходить именно под твои сценарии использования, бюджет и
              ожидания по производительности.
            </p>
            <div className="section-grid section-grid--3">
              {scenarioCards.map((item, index) => (
                <Reveal key={item.title} delay={index * 70} className="glass-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen
          id="configurator-preview"
          background={primaryImages.components}
        >
          <div className="page-intro">
            <h2>Собери свою конфигурацию.</h2>
            <p>
              Выбирай процессор, видеокарту, память, накопители, корпус и
              охлаждение. Смотри итоговую цену, сравнивай варианты и подбирай
              систему, которая подходит именно тебе.
            </p>
            <div className="section-grid section-grid--2">
              <Reveal className="glass-card">
                <div className="pill-row">
                  {configuratorLabels.map((label) => (
                    <span key={label} className="pill">
                      {label}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal className="glass-card" delay={120}>
                <div className="pill-row">
                  {configuratorHints.map((hint) => (
                    <span key={hint} className="pill">
                      {hint}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="button-row">
              <Link href="/configurator" className="button-primary">
                Открыть полный конфигуратор
              </Link>
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="fps" background={primaryImages.rendering}>
          <div className="page-intro">
            <h2>
              Видно не только по характеристикам.
              <br />
              Видно в реальных задачах.
            </h2>
            <p>
              Ориентируйся не только на список комплектующих, но и на ожидаемую
              производительность в современных играх, рабочих программах и
              тяжёлых сценариях. Наглядные показатели помогают понять, какая
              сборка подходит именно под твои задачи.
            </p>
            <div className="section-grid section-grid--2">
              <Reveal className="glass-card">
                <h3>Игры</h3>
                <div className="pill-row">
                  {performanceGames.map((game) => (
                    <span key={game} className="pill">
                      {game}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal className="glass-card" delay={140}>
                <h3>Современные рабочие и тяжёлые программы</h3>
                <div className="pill-row">
                  {heavyPrograms.map((program) => (
                    <span key={program} className="pill">
                      {program}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <p className="soft-text">
              Показатели FPS и производительности являются ориентировочными и
              зависят от настроек, разрешения, сцены нагрузки, версии ПО и
              конкретной конфигурации.
            </p>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="ai" background={primaryImages.aiDesk}>
          <div className="page-intro">
            <h2>
              Не только игры.
              <br />
              Система для реальной тяжёлой работы.
            </h2>
            <p>
              Подберём конфигурацию для запуска локальных моделей, генерации
              изображений, разработки ИИ-агентов, работы с Python-стеком,
              контейнерами, рендером, 3D, монтажом, симуляциями и многозадачными
              окружениями. Такие сборки должны быть не просто мощными, а
              правильно сбалансированными по видеопамяти, ОЗУ, накопителям,
              охлаждению и стабильности.
            </p>
            <div className="section-grid section-grid--3">
              {aiCards.map((item, index) => (
                <Reveal key={item} className="glass-card" delay={index * 55}>
                  <h3>{item}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="ready-builds" background={primaryImages.studio}>
          <div className="page-intro">
            <h2>Готовые сборки, с которых можно начать.</h2>
            <p>
              Подобрали популярные конфигурации под разный бюджет и задачи.
              Можно выбрать готовый вариант или использовать его как основу для
              своей кастомной сборки.
            </p>
            <div className="section-grid section-grid--3">
              {readyBuildLabels.map((item, index) => {
                const build = catalogBuilds[index];
                return (
                  <Reveal key={item.tier} className="glass-card" delay={index * 90}>
                    <img
                      src={build.image}
                      alt={item.tier}
                      className="image-block"
                      loading="lazy"
                    />
                    <h3>{item.tier}</h3>
                    <p>{item.subtitle}</p>
                    <p className="soft-text">{item.price}</p>
                    <div className="button-row">
                      <Link href={`/catalog/${build.slug}`} className="button-secondary">
                        Подробнее
                      </Link>
                      <Link href="/configurator" className="button-primary">
                        Кастомизировать
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="prices" background={primaryImages.darkLab}>
          <div className="page-intro">
            <h2>
              Понятные цены.
              <br />
              Честный подбор.
            </h2>
            <p>
              Стоимость зависит от задач, комплектующих и уровня
              производительности. Мы не перегружаем сборку лишним, а подбираем
              то, что действительно даёт результат.
            </p>
            <div className="section-grid section-grid--2">
              {pricingItems.map((item, index) => (
                <Reveal key={item.title} className="glass-card" delay={index * 110}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
            <p className="soft-text">
              Можно собрать ПК под конкретный бюджет или подобрать лучший
              вариант в нужном диапазоне стоимости.
            </p>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="brands" background={primaryImages.components}>
          <div className="page-intro">
            <h2>Работаем с лучшими брендами индустрии.</h2>
            <p>
              Используем современные комплектующие и проверенные решения от
              ведущих производителей, чтобы каждая сборка была стабильной,
              производительной и надёжной.
            </p>
            <BrandMarquee brands={brandList} />
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="process" background={primaryImages.workshop}>
          <div className="page-intro">
            <h2>Как рождается твой ПК.</h2>
            <p>
              Каждая сборка проходит путь от подбора комплектующих до финального
              тестирования. Мы уделяем внимание не только мощности, но и тому,
              как система выглядит, охлаждается и ведёт себя под нагрузкой.
            </p>
            <div className="section-grid section-grid--3">
              {processSteps.map((step, index) => (
                <Reveal key={step.title} className="glass-card" delay={index * 70}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="style" background={primaryImages.neonRig}>
          <div className="page-intro">
            <h2>
              Снаружи — эффектно.
              <br />
              Внутри — безупречно.
            </h2>
            <p>
              Красивый ПК — это не только RGB. Это чистая архитектура сборки,
              правильный корпус, аккуратная укладка кабелей, продуманное
              охлаждение и ощущение цельного премиального продукта.
            </p>
            <div className="pill-row">
              {appearancePoints.map((point) => (
                <span key={point} className="pill">
                  {point}
                </span>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="why-us" background={primaryImages.quality}>
          <div className="page-intro">
            <h2>Почему выбирают нас.</h2>
            <div className="section-grid section-grid--2">
              {advantagePoints.map((point, index) => (
                <Reveal key={point} className="glass-card" delay={index * 60}>
                  <h3>{point}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="reviews" background={primaryImages.studio}>
          <div className="page-intro">
            <h2>Что говорят клиенты.</h2>
            <p>
              Для нас важен не только момент покупки, но и то, какое впечатление
              остаётся после первого запуска, первых игр, первых тяжёлых задач и
              первых рабочих проектов. Поэтому мы делаем ставку на качество,
              понятность и результат.
            </p>
            <div className="section-grid section-grid--2">
              {reviewItems.map((review, index) => (
                <Reveal key={review} className="glass-card" delay={index * 120}>
                  <p>«{review}»</p>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="faq" background={primaryImages.hero}>
          <div className="page-intro">
            <h2>Частые вопросы.</h2>
            <div className="section-grid section-grid--2">
              {faqItems.map((item, index) => (
                <Reveal key={item.question} className="glass-card" delay={index * 75}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </ImmersiveScreen>

        <ImmersiveScreen id="final-cta" background={primaryImages.darkLab}>
          <div className="hero-block">
            <h2 className="hero-title" style={{ fontSize: "clamp(2.2rem, 7vw, 4.8rem)" }}>
              Собери ПК, который будет работать на тебя.
            </h2>
            <p className="hero-subtitle">
              От идеи до готовой системы — поможем подобрать, собрать и
              настроить компьютер, который действительно соответствует твоим
              задачам, бюджету и ожиданиям.
            </p>
            <div className="button-row">
              <Link href="/configurator" className="button-primary breath">
                Начать сборку
              </Link>
              <Link href="/contacts" className="button-secondary">
                Получить консультацию
              </Link>
            </div>
          </div>
        </ImmersiveScreen>
      </main>
    </>
  );
}
