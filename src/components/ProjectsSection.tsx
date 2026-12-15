"use client";

import { useState } from "react";
import { Rocket } from "lucide-react";
import ProjectCard, { type ProjectCardProps } from "./ProjectCard";
import drawitImg from "../../public/drawit.png";
import elouImg from "../../public/elou-avt.jpg";
import crashGameImg from "../../public/crash-game.png";
import finopsImg from "../../public/finops-copilot.png";

type ProjectCategory = "all" | "ai" | "fullstack" | "frontend";

interface PortfolioProject extends Omit<ProjectCardProps, "index"> {
  categories: Exclude<ProjectCategory, "all">[];
}

const CATEGORIES: Array<{ id: ProjectCategory; label: string }> = [
  { id: "all", label: "Все проекты (4)" },
  { id: "fullstack", label: "Fullstack & Real-time" },
  { id: "ai", label: "AI & ML" },
  { id: "frontend", label: "Графика & WebGL" },
];

const projects: PortfolioProject[] = [
  {
    title: "FinOps Copilot",
    categoryLabel: "B2B SaaS & AI Copilot",
    categories: ["fullstack", "ai"],
    description:
      "B2B SaaS-платформа продуктовой и финансовой аналитики на 52 000+ транзакциях с AI-агентом расследования аномалий (Gemini с авто-fallback на demo-режим), SSE-стримингом шагов, гибридным RRF-поиском по pgvector и RBAC.",
    highlights: [
      "Робастный детектор аномалий (Median + MAD) и SQL-агрегации в PostgreSQL с кэшем Redis",
      "AI Copilot по SSE на Gemini (OpenAI-compatible, thought_signature) с авто-fallback на demo; 4 Zod-инструмента, RRF-поиск (pgvector HNSW + FTS) и безопасный Markdown-отчёт с экспортом .md",
      "Фоновый CSV-экспорт: BullMQ с курсорной пагинацией, gzip-сжатие результата в Redis; виртуализированная таблица (TanStack Table + Virtual)",
      "RBAC (OWNER / ANALYST / VIEWER), защита от cross-tenant IDOR и атомарная ротация refresh-токенов",
    ],
    image: finopsImg.src,
    liveUrl: "https://finops-copilot-smoky.vercel.app/",
    sourceUrl: "https://github.com/Arladnice/finops-copilot",
    tags: ["Next.js 16", "NestJS", "PostgreSQL / pgvector", "Redis / BullMQ", "SSE", "TypeScript"],
    architecture: {
      challenge:
        "Объединить быструю аналитику по 52 000+ транзакциям, устойчивый поиск аномалий, потокового AI-агента с инструментами (с деградацией на demo при сбое LLM) и фоновую выгрузку данных без блокировки UI и API, сохранив изоляцию данных между тенантами.",
      solution:
        "Построен pnpm-монорепозиторий с единым пакетом Zod-контрактов (@finops/shared), слоистой архитектурой фронтенда (shared ← entities ← features ← widgets ← app), raw SQL-агрегациями + кэшированием в Redis, гибридным поиском регламентов через RRF (pgvector HNSW + FTS), очередью BullMQ с курсорной пагинацией и gzip-сжатием CSV в Redis, проверкой владельца ресурса (защита от cross-tenant IDOR) и атомарной ротацией refresh-токенов.",
      stackDetails:
        "Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, TanStack Table v8 + Virtual + NestJS, Prisma, PostgreSQL (pgvector HNSW + GIN FTS), Redis (ioredis), BullMQ, Gemini (gemini-3.5-flash-lite, OpenAI-compatible API), OpenAPI Swagger.",
      testsAndDeploy:
        "58 unit/component-тестов (Vitest) и full-stack Playwright E2E в GitHub Actions на PostgreSQL pgvector и Redis, Dependency Cruiser + eslint-plugin-boundaries; деплой на Vercel, Render (Docker), Neon и Redis Cloud.",
    },
  },
  {
    title: "DrawIt Diagram Editor",
    categoryLabel: "Visual Editor & Graphs",
    categories: ["frontend"],
    description:
      "Мощный визуальный редактор диаграмм и архитектурных схем с поддержкой Mermaid (импорт/экспорт и генерация из текста), кастомных узлов, слоёв и авто-компоновки.",
    highlights: [
      "10+ типов интерактивных фигур, ER/табличные узлы, Undo/Redo и привязка к сетке",
      "Двусторонняя поддержка Mermaid (.mmd): парсинг блок-схем и генерация из описания",
      "Экспорт в PNG, SVG, PDF (jsPDF), JSON + горячие клавиши и палитра цветов",
    ],
    image: drawitImg.src,
    liveUrl: "https://arladnice.github.io/drawit/",
    sourceUrl: "https://github.com/Arladnice/drawit",
    tags: ["Next.js 15", "React Flow", "TypeScript", "Zustand", "Mermaid", "Playwright"],
    architecture: {
      challenge:
        "Обеспечить плавную работу сложного графового холста с десятками узлов, историей изменений и двусторонней синхронизацией текстового представления Mermaid.",
      solution:
        "Состояние вынесено в модульный Zustand-стор со слайсами и useShallow-селекторами. Написан собственный Unicode-безопасный парсер и генератор Mermaid с авто-расстановкой узлов.",
      stackDetails:
        "Next.js 15, React, TypeScript, @xyflow/react (React Flow), Zustand + Immer/slices, Tailwind CSS, Radix UI, jsPDF.",
      testsAndDeploy:
        "61 unit-тест (Vitest + Testing Library), набор сквозных Playwright E2E-тестов (включая экспорт/импорт и Mermaid) и автодеплой на GitHub Pages.",
    },
  },
  {
    title: "КТК ЭЛОУ-АВТ (Smart Tutor)",
    categoryLabel: "Industrial ML & WebSocket",
    categories: ["fullstack", "ai"],
    description:
      "Компьютерный тренажёр технологического персонала НПЗ с real-time телеметрией (1 Гц), 3D-визуализацией установки и ML-модуль прогнозирования технологических рисков.",
    highlights: [
      "Живая мнемосхема, 3D-сцены узлов (Three.js) и графики телеметрии через WebSocket",
      "Онлайн-детектор аномалий и прогноз аварийного риска за 15с на PyTorch + ONNX Runtime",
      "7 тренировочных сценариев, RBAC-авторизация (JWT) и защищённый аудит действий (HMAC)",
    ],
    image: elouImg.src,
    liveUrl: "https://elou-avt-smart-tutor-ngjl.onrender.com/",
    sourceUrl: "https://github.com/Arladnice/elou-avt-smart-tutor",
    tags: ["React 19", "FastAPI", "WebSocket", "ONNX Runtime", "Three.js", "Recharts"],
    architecture: {
      challenge:
        "Связать физическую модель ректификации, низколатентный WebSocket-стрим телеметрии и ML-инференс в отзывчивый интерфейс оператора и инструктора.",
      solution:
        "Разделены FastAPI backend (физический симулятор + ONNX-инференс + SQLite журнал с HMAC-подписями) и React 19 UI с ролевым доступом и управлением аварийными сценариями.",
      stackDetails:
        "React 19, TypeScript, Ant Design, styled-components, Recharts, Three.js + Python 3.12, FastAPI, Pydantic v2, PyTorch / ONNX.",
      testsAndDeploy:
        "351 backend-тест и 53 frontend-теста, продакшен-деплой фронтенда на Vercel и API-сервера на Render.",
    },
  },
  {
    title: "Knight's Crash Game",
    categoryLabel: "Real-time 3D WebGL",
    categories: ["fullstack", "frontend"],
    description:
      "Мультиплеерная 3D crash-игра в фэнтези-сеттинге: рыцарь бежит по подземелью с растущим множителем ставок, авто-кэшаутом и локальным Demo-симулятором при оффлайне.",
    highlights: [
      "3D-рендеринг сцены и GLTF-анимаций рыцаря и дракона на Three.js / React Three Fiber",
      "Двусторонний Socket.IO протокол с авторитативным сервером раундов и историей",
      "Автономный клиентский Demo-симулятор с ботами на случай отсутствия сервера",
    ],
    image: crashGameImg.src,
    liveUrl: "https://arladnice.github.io/knights-crash-game/",
    sourceUrl: "https://github.com/Arladnice/knights-crash-game",
    tags: ["React", "Three.js", "Socket.IO", "TypeScript", "Node.js", "Zustand"],
    architecture: {
      challenge:
        "Синхронизировать 3D-анимацию и растущий коэффициент между сервером и клиентами, сохранив работоспособность демонстрации без активного игрового сервера.",
      solution:
        "Реализован единый типизированный контракт событий в shared/ и гибридный Zustand-стор, который автоматически переключается в локальную физическую симуляцию раундов при недоступности WebSocket.",
      stackDetails:
        "React, TypeScript, Three.js / @react-three/fiber & drei, Tailwind CSS, Zustand, Node.js, Socket.IO.",
      testsAndDeploy:
        "Строгая типизация клиент-серверных контрактов, ESLint, Vite production build и настроенный workflow деплоя статического бандла.",
    },
  },
];

/**
 * Секция проектов портфолио с фильтрацией по направлениям и карточками архитектуры.
 */
export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const visibleProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <Rocket className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/70 font-medium">Избранные проекты</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-5 tracking-tight">
            Мои{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Проекты
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/45 mb-8">
            Прикладные fullstack- и frontend-системы: B2B FinOps-платформа с AI-агентом, промышленный тренажёр с ML и WebSocket, редактор диаграмм и 3D WebGL-игра
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                    isActive
                      ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20"
                      : "bg-white/[0.04] text-white/70 border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
