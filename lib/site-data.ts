export type CityName = "Москва" | "Санкт-Петербург";

export type BuildCard = {
  slug: string;
  title: string;
  category: string;
  price: string;
  tagline: string;
  image: string;
  chips: string[];
  description: string;
  specs: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    motherboard: string;
    psu: string;
    cooling: string;
  };
  benchmarks: {
    label: string;
    value: number;
  }[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
};

export const navigationLinks = [
  { href: "/", label: "Главная" },
  { href: "/configurator", label: "Конфигуратор" },
  { href: "/catalog", label: "Каталог" },
  { href: "/about", label: "О компании" },
  { href: "/blog", label: "Блог" },
  { href: "/contacts", label: "Контакты" },
];

export const cityOptions: CityName[] = ["Москва", "Санкт-Петербург"];

export const brandList = [
  "ASUS",
  "MSI",
  "GIGABYTE",
  "NVIDIA",
  "AMD",
  "Intel",
  "Kingston",
  "Corsair",
  "DeepCool",
  "be quiet!",
  "Samsung",
  "WD Black",
  "Lian Li",
  "NZXT",
  "ASRock",
  "Noctua",
  "Fractal Design",
  "Cooler Master",
  "Seasonic",
  "Crucial",
];

export const primaryImages = {
  hero:
    "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=2200",
  quality:
    "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=2200",
  workshop:
    "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=2200",
  neonRig:
    "https://images.pexels.com/photos/7915576/pexels-photo-7915576.jpeg?auto=compress&cs=tinysrgb&w=2200",
  aiDesk:
    "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=2200",
  studio:
    "https://images.pexels.com/photos/7862493/pexels-photo-7862493.jpeg?auto=compress&cs=tinysrgb&w=2200",
  components:
    "https://images.pexels.com/photos/7915414/pexels-photo-7915414.jpeg?auto=compress&cs=tinysrgb&w=2200",
  rendering:
    "https://images.pexels.com/photos/7915663/pexels-photo-7915663.jpeg?auto=compress&cs=tinysrgb&w=2200",
  darkLab:
    "https://images.pexels.com/photos/7862509/pexels-photo-7862509.jpeg?auto=compress&cs=tinysrgb&w=2200",
};

export const readyBuildLabels = [
  {
    tier: "Старт",
    subtitle: "Для уверенного Full HD-гейминга",
    price: "от 139 900 ₽",
  },
  {
    tier: "Оптимум",
    subtitle: "Баланс цены и мощности",
    price: "от 189 900 ₽",
  },
  {
    tier: "Производительность",
    subtitle: "Для высоких настроек и серьёзных задач",
    price: "от 259 900 ₽",
  },
  {
    tier: "Премиум",
    subtitle: "Максимум возможностей без компромиссов",
    price: "от 399 900 ₽",
  },
  {
    tier: "ИИ и рабочие станции",
    subtitle: "Для локального ИИ, разработки и тяжёлых рабочих процессов",
    price: "от 479 900 ₽",
  },
];

export const faqItems = [
  {
    question: "Можно ли собрать ПК под мой бюджет?",
    answer: "Да, можно подобрать конфигурацию под конкретную сумму.",
  },
  {
    question: "Можно ли собрать ПК под конкретную игру или программу?",
    answer: "Да, можно подобрать сборку под конкретные игры и рабочие задачи.",
  },
  {
    question: "Вы проверяете совместимость комплектующих?",
    answer: "Да, каждая конфигурация подбирается с учётом совместимости.",
  },
  {
    question: "Будет ли ПК протестирован перед выдачей?",
    answer: "Да, система проходит тестирование перед передачей клиенту.",
  },
  {
    question: "Можно ли потом улучшить сборку?",
    answer:
      "Да, сборка может иметь понятный потенциал для будущего апгрейда.",
  },
  {
    question: "Можно ли собрать ПК под локальный ИИ и нейросети?",
    answer:
      "Да, можно собрать ПК под локальные модели, генерацию и инференс.",
  },
  {
    question:
      "Подойдут ли ваши сборки для разработки ИИ-агентов и тяжёлых рабочих процессов?",
    answer:
      "Да, можно собрать систему под ИИ-агентов, контейнеры, базы данных, Python-стек и тяжёлую многозадачную работу.",
  },
];

export const catalogBuilds: BuildCard[] = [
  {
    slug: "forge-start-fhd",
    title: "FORGE START FHD",
    category: "Игровые ПК",
    price: "149 900 ₽",
    tagline: "Старт без компромиссов в популярных соревновательных играх",
    image:
      "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["Counter-Strike 2", "Fortnite", "Dota 2"],
    description:
      "Сбалансированная сборка для Full HD с высоким FPS, тихой работой и уверенным запасом на апгрейд.",
    specs: {
      cpu: "AMD Ryzen 7 9700X",
      gpu: "NVIDIA GeForce RTX 5070 12 ГБ",
      ram: "32 ГБ DDR5 6000",
      storage: "SSD NVMe 2 ТБ",
      motherboard: "B650 Wi-Fi",
      psu: "750 Вт Gold",
      cooling: "Башенный кулер 240 Вт TDP",
    },
    benchmarks: [
      { label: "Counter-Strike 2 (Full HD)", value: 420 },
      { label: "Warzone (Full HD)", value: 185 },
      { label: "Apex Legends (QHD)", value: 172 },
      { label: "Blender Classroom", value: 82 },
    ],
  },
  {
    slug: "forge-optimum-qhd",
    title: "FORGE OPTIMUM QHD",
    category: "Игровые ПК",
    price: "209 900 ₽",
    tagline: "Идеальный баланс для QHD-гейминга, стриминга и многозадачности",
    image:
      "https://images.pexels.com/photos/2582938/pexels-photo-2582938.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["QHD", "Стриминг", "RTX 50 Series"],
    description:
      "Универсальная игровая система для стабильного FPS в современных AAA-проектах и комфортной трансляции.",
    specs: {
      cpu: "Intel Core Ultra 7 265K",
      gpu: "NVIDIA GeForce RTX 5070 Ti 16 ГБ",
      ram: "32 ГБ DDR5 6400",
      storage: "SSD NVMe 2 ТБ + SSD 1 ТБ",
      motherboard: "Z890 Wi-Fi",
      psu: "850 Вт Gold",
      cooling: "СЖО 360 мм",
    },
    benchmarks: [
      { label: "Cyberpunk 2077 (QHD)", value: 124 },
      { label: "The Finals (QHD)", value: 178 },
      { label: "Helldivers 2 (QHD)", value: 153 },
      { label: "DaVinci Resolve 4K", value: 92 },
    ],
  },
  {
    slug: "forge-performance-4k",
    title: "FORGE PERFORMANCE 4K",
    category: "Премиальные игровые ПК",
    price: "299 900 ₽",
    tagline: "4K-уровень для топовых игр, рендера и тяжёлой работы",
    image:
      "https://images.pexels.com/photos/7915574/pexels-photo-7915574.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["4K Ready", "AAA", "Тихий режим"],
    description:
      "Сборка для тех, кому нужен высокий FPS в 4K и уверенная производительность в рабочих сценариях.",
    specs: {
      cpu: "AMD Ryzen 9 9950X",
      gpu: "NVIDIA GeForce RTX 5080 16 ГБ",
      ram: "64 ГБ DDR5 6400",
      storage: "SSD NVMe Gen5 2 ТБ + SSD 4 ТБ",
      motherboard: "X870E Wi-Fi",
      psu: "1000 Вт Platinum",
      cooling: "СЖО 420 мм",
    },
    benchmarks: [
      { label: "Black Myth: Wukong (4K)", value: 102 },
      { label: "Alan Wake 2 (4K)", value: 97 },
      { label: "Forza Horizon 5 (4K)", value: 148 },
      { label: "After Effects 4K", value: 95 },
    ],
  },
  {
    slug: "forge-premium-flagship",
    title: "FORGE PREMIUM FLAGSHIP",
    category: "Премиальные игровые ПК",
    price: "439 900 ₽",
    tagline: "Флагман для максимального FPS, VR и экстремальной многозадачности",
    image:
      "https://images.pexels.com/photos/7915357/pexels-photo-7915357.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["RTX 5090 class", "VR", "Топ-сегмент"],
    description:
      "Максимальная конфигурация без компромиссов для игр, контента, стриминга и профессиональной работы.",
    specs: {
      cpu: "Intel Core Ultra 9 285K",
      gpu: "NVIDIA GeForce RTX 5090 24 ГБ",
      ram: "96 ГБ DDR5 6800",
      storage: "SSD NVMe Gen5 4 ТБ + SSD 4 ТБ",
      motherboard: "Z890 Creator",
      psu: "1200 Вт Platinum",
      cooling: "Кастомный контур охлаждения",
    },
    benchmarks: [
      { label: "Cyberpunk 2077 (4K + RT)", value: 122 },
      { label: "S.T.A.L.K.E.R. 2 (4K)", value: 118 },
      { label: "Indiana Jones (4K)", value: 128 },
      { label: "Unreal Engine 5 compile", value: 99 },
    ],
  },
  {
    slug: "forge-workstation-creator",
    title: "FORGE WORKSTATION CREATOR",
    category: "ПК для монтажа и 3D",
    price: "319 900 ₽",
    tagline: "Рабочая станция для монтажа, 3D, CAD и сложного рендера",
    image:
      "https://images.pexels.com/photos/2582935/pexels-photo-2582935.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["DaVinci Resolve", "Blender", "Unreal Engine 5"],
    description:
      "Система для длительных профессиональных нагрузок с фокусом на стабильность, ОЗУ и быстрые накопители.",
    specs: {
      cpu: "AMD Ryzen 9 9950X",
      gpu: "NVIDIA GeForce RTX 5080 16 ГБ",
      ram: "96 ГБ DDR5 ECC-ready",
      storage: "SSD NVMe 2 ТБ + SSD NVMe 4 ТБ + HDD 8 ТБ",
      motherboard: "X870E Pro Creator",
      psu: "1000 Вт Gold",
      cooling: "СЖО 360 мм + тихие вентиляторы",
    },
    benchmarks: [
      { label: "Premiere Pro экспорт 4K", value: 94 },
      { label: "Blender BMW render", value: 96 },
      { label: "Maya viewport", value: 89 },
      { label: "Houdini simulation", value: 86 },
    ],
  },
  {
    slug: "forge-ai-lab-pro",
    title: "FORGE AI LAB PRO",
    category: "ПК для локального ИИ",
    price: "489 900 ₽",
    tagline: "Локальные модели, генерация изображений и инференс без облака",
    image:
      "https://images.pexels.com/photos/7862509/pexels-photo-7862509.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["Stable Diffusion", "ComfyUI", "локальные LLM"],
    description:
      "Проектировалась под VRAM, стабильность и долгие вычисления в сценариях локального ИИ.",
    specs: {
      cpu: "AMD Ryzen Threadripper class",
      gpu: "2× NVIDIA GeForce RTX 5090 24 ГБ",
      ram: "192 ГБ DDR5",
      storage: "SSD NVMe Gen5 8 ТБ + SSD 8 ТБ",
      motherboard: "Workstation E-ATX",
      psu: "1600 Вт Titanium",
      cooling: "Гибридное жидкостное охлаждение",
    },
    benchmarks: [
      { label: "Stable Diffusion XL", value: 98 },
      { label: "ComfyUI workflow", value: 95 },
      { label: "Локальная LLM 70B", value: 91 },
      { label: "PyTorch training", value: 93 },
    ],
  },
  {
    slug: "forge-ai-agents-dev",
    title: "FORGE AI AGENTS DEV",
    category: "ПК для разработки и ИИ-агентов",
    price: "359 900 ₽",
    tagline: "Система под Python, контейнеры, базы и мультиконтурную разработку",
    image:
      "https://images.pexels.com/photos/7915288/pexels-photo-7915288.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["Docker", "RAG pipelines", "vector database"],
    description:
      "Оптимизирована под агентные workflows, локальные сервисы, тестирование и автоматизацию.",
    specs: {
      cpu: "Intel Core Ultra 9 285K",
      gpu: "NVIDIA GeForce RTX 5080 16 ГБ",
      ram: "128 ГБ DDR5",
      storage: "SSD NVMe 4 ТБ + SSD 4 ТБ",
      motherboard: "Z890 Workstation",
      psu: "1000 Вт Gold",
      cooling: "СЖО 360 мм",
    },
    benchmarks: [
      { label: "Docker multi-container", value: 94 },
      { label: "RAG pipelines", value: 88 },
      { label: "Browser automation", value: 91 },
      { label: "JetBrains + VS Code workflow", value: 96 },
    ],
  },
  {
    slug: "forge-business-studio",
    title: "FORGE BUSINESS STUDIO",
    category: "Рабочие станции",
    price: "229 900 ₽",
    tagline: "Тихая и надёжная рабочая станция на каждый день",
    image:
      "https://images.pexels.com/photos/4792725/pexels-photo-4792725.jpeg?auto=compress&cs=tinysrgb&w=1800",
    chips: ["Тихий режим", "Многозадачность", "Запас на апгрейд"],
    description:
      "Сборка с приоритетом на надёжность, акустику и долгий ресурс для рабочего темпа 24/7.",
    specs: {
      cpu: "AMD Ryzen 9 9900X",
      gpu: "NVIDIA GeForce RTX 5070 12 ГБ",
      ram: "64 ГБ DDR5",
      storage: "SSD NVMe 2 ТБ + SSD 2 ТБ",
      motherboard: "B650E",
      psu: "850 Вт Gold",
      cooling: "Тихий башенный кулер + Noctua",
    },
    benchmarks: [
      { label: "AutoCAD complex scene", value: 87 },
      { label: "Revit", value: 85 },
      { label: "Photoshop batch", value: 92 },
      { label: "Figma large files", value: 90 },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "kak-vybrat-pk-dlya-igr-2026",
    title: "Как выбрать ПК для игр в 2026 году",
    excerpt:
      "Разбираем, какие связки CPU/GPU актуальны для Full HD, QHD и 4K, и где не стоит переплачивать.",
    image:
      "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Игры",
    readTime: "8 минут",
  },
  {
    slug: "videokarta-dlya-stable-diffusion-comfyui",
    title: "Какая видеокарта нужна для Stable Diffusion и ComfyUI",
    excerpt:
      "Почему VRAM важнее «сухих» TFLOPS, и какой объём памяти нужен под реальные workflow.",
    image:
      "https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Локальный ИИ",
    readTime: "11 минут",
  },
  {
    slug: "pk-dlya-lokalnyh-llm-chto-vazhno",
    title: "ПК для локальных LLM: что важно",
    excerpt:
      "CPU, VRAM, RAM, SSD и пропускная способность: собираем систему под инференс и агентные сценарии.",
    image:
      "https://images.pexels.com/photos/7915584/pexels-photo-7915584.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "ИИ-агенты",
    readTime: "9 минут",
  },
  {
    slug: "sborka-dlya-unreal-engine-5",
    title: "Сборка для Unreal Engine 5",
    excerpt:
      "Как сбалансировать компиляцию, рендер и комфортную работу с большими сценами.",
    image:
      "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "3D и разработка",
    readTime: "10 минут",
  },
  {
    slug: "luchshiy-pk-dlya-davinci-resolve",
    title: "Лучший ПК для монтажа и DaVinci Resolve",
    excerpt:
      "Какие узлы ускоряют экспорт, цветокор и работу с тяжёлым 4K/8K-материалом.",
    image:
      "https://images.pexels.com/photos/2582939/pexels-photo-2582939.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Монтаж",
    readTime: "7 минут",
  },
  {
    slug: "skolko-ozu-nuzhno-dlya-agentov",
    title: "Сколько ОЗУ нужно для ИИ-агентов и контейнеров",
    excerpt:
      "Практические сценарии с Docker, базами и браузерной автоматизацией без дефицита ресурсов.",
    image:
      "https://images.pexels.com/photos/4009409/pexels-photo-4009409.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "Разработка",
    readTime: "6 минут",
  },
];

export const performanceGames = [
  "Counter-Strike 2",
  "ARC Raiders",
  "Resident Evil 9",
  "Cyberpunk 2077",
  "Warzone",
  "Dota 2",
  "Apex Legends",
  "Black Myth: Wukong",
  "Alan Wake 2",
  "S.T.A.L.K.E.R. 2",
  "GTA V / GTA VI ready",
  "Forza Horizon 5",
  "Red Dead Redemption 2",
  "PUBG",
  "Fortnite",
  "Escape from Tarkov",
  "The Finals",
  "Helldivers 2",
  "Indiana Jones and the Great Circle",
];

export const heavyPrograms = [
  "Blender",
  "Unreal Engine 5",
  "Unity",
  "Adobe Premiere Pro",
  "DaVinci Resolve",
  "After Effects",
  "Photoshop",
  "Illustrator",
  "Figma",
  "AutoCAD",
  "Revit",
  "3ds Max",
  "Maya",
  "ZBrush",
  "Houdini",
  "Visual Studio Code",
  "JetBrains IDE",
  "Docker",
  "WSL",
  "Python",
  "PyTorch",
  "TensorFlow",
  "Stable Diffusion",
  "ComfyUI",
  "Ollama",
  "LM Studio",
  "локальные LLM",
  "AI agents workflow",
  "RAG pipelines",
  "vector database workloads",
  "multiple browser automation",
  "multi-container development environments",
];
