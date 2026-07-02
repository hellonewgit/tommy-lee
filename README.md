# Sparta — Landing Page (dark brutalism concept)

Одностраничный интерактивный лендинг-концепт в стиле dark brutalism / raw tech / underground dancehall archive, посвящённый артисту Tommy Lee Sparta. Неофициальный, некоммерческий арт-проект (см. предупреждение в футере страницы).

Экспортирован из **Figma Make**: https://www.figma.com/design/lDzJftLXrIwot4wGNx21kI/Enhance-landing-page-interactions.
Исходный текстовый промпт, по которому Figma Make сгенерировала прототип, сохранён в `src/imports/pasted_text/landing-prototype.md` — полезно для понимания art direction и motion-language, заложенных в дизайн.

## Стек

| Категория | Технология | Версия |
|---|---|---|
| Язык | TypeScript | 6.0 |
| UI-библиотека | React | 18.3 |
| Сборщик | Vite | 6.3 |
| Стили | Tailwind CSS | 4.3 (через `@tailwindcss/vite`) |
| Анимации | Motion (ex. Framer Motion) | 12.42 |
| Пакетный менеджер | pnpm | 10.x |
| Линтер | ESLint (flat config) + typescript-eslint | 10.x / 8.x |

## Быстрый старт

```bash
pnpm install       # установка зависимостей
pnpm dev           # dev-сервер, http://localhost:5173
pnpm build         # production-сборка в dist/
pnpm preview       # локальный просмотр production-сборки
pnpm typecheck     # проверка типов (tsc -b --noEmit)
pnpm lint          # ESLint
```

## Структура проекта

```
├── index.html                  # HTML-шаблон, точка входа для Vite
├── vite.config.ts              # конфиг Vite: алиас "@" → src/, плагины React/Tailwind
├── tsconfig.json                # solution-файл (ссылается на app/node конфиги)
├── tsconfig.app.json            # TS-конфиг для кода приложения (src/)
├── tsconfig.node.json           # TS-конфиг для vite.config.ts (node-окружение)
├── eslint.config.js             # ESLint flat config
├── postcss.config.mjs           # пусто по умолчанию — PostCSS настраивается через @tailwindcss/vite
├── guidelines/Guidelines.md     # шаблон для собственных design-guidelines (сейчас пустой, для Figma Make AI)
├── ATTRIBUTIONS.md               # лицензии: shadcn/ui (MIT), фото Unsplash
└── src/
    ├── main.tsx                 # точка входа React: рендерит <App /> в #root
    ├── styles/
    │   ├── index.css             # агрегатор: импортирует fonts → tailwind → theme
    │   ├── fonts.css             # подключение шрифта JetBrains Mono
    │   ├── tailwind.css          # импорт Tailwind v4 + tw-animate-css
    │   └── theme.css             # CSS-переменные темы (цвета, радиусы, @theme inline)
    ├── app/
    │   └── App.tsx               # ВСЯ логика лендинга: секции, анимации, состояние
    └── imports/                  # ассеты из исходного экспорта Figma Make
        ├── Frame40/
        │   ├── svg-uyvmw2pewn.ts  # словарь SVG path-данных, используется в App.tsx (буквы SPARTA)
        │   └── *.png              # фотографии, используются в App.tsx
        └── pasted_text/
            └── landing-prototype.md # исходный текстовый ТЗ/промпт для Figma Make
```

> Удалены при чистке (были мёртвым кодом, не импортировались): `src/app/components/ui/*` (48 shadcn/ui примитивов), `src/app/components/figma/ImageWithFallback.tsx`, `src/imports/Frame40/index.tsx`, `src/imports/Frame40/motion-context.json`, `src/styles/globals.css`, `default_shadcn_theme.css`, а также ~40 npm-зависимостей, которые использовались только удалёнными компонентами (`@mui/*`, все `@radix-ui/*`, `react-router`, `recharts`, `lucide-react`, `sonner`, `react-hook-form` и др. — полный список см. в истории git). Удалён и неиспользуемый плагин `figmaAssetResolver` из `vite.config.ts` (обрабатывал протокол `figma:asset/`, на который в коде не было ни одной ссылки).

## Как устроены стили

- **Tailwind v4** подключён через плагин `@tailwindcss/vite` (без отдельного `tailwind.config.js` — конфигурация Tailwind v4 живёт прямо в CSS через директивы `@import`/`@theme`).
- **Токены темы** (цвета, радиусы, шрифтовые веса) — CSS-переменные в `src/styles/theme.css`, определены в `:root` (light) и `.dark` (dark-тема, сейчас не активируется явно). Раздел `@theme inline` мапит эти переменные на Tailwind-утилиты (`bg-background`, `text-foreground`, `rounded-lg` и т.д.).
- **Смена цветов/радиусов/шрифтов** → правь переменные в `src/styles/theme.css`, а не хардкодь цвета в компонентах.
- Сама секция `App.tsx` использует много **инлайн-стилей и хардкод-значений** (шрифты `MONO`/`CLASH_SB`/`CREAM` и т.д. заданы как константы в начале файла, абсолютные пиксельные координаты) — это особенность экспорта из Figma Make, см. `CLAUDE.md` для деталей.

## Секции лендинга

Все секции рендерятся последовательно внутри `src/app/App.tsx` (единый файл, компоненты — локальные функции в нём же):

| Секция / визуальный блок | Компонент в `App.tsx` | Описание |
|---|---|---|
| Зернистость экрана (film grain overlay) | `FilmGrain` | Полноэкранный SVG-шум поверх всего контента |
| Верхняя навигация (`[SPARTA]` / `[01_IDENT]...`) | `TopNav` | Переиспользуется в hero и archive секциях |
| Hero-экран (лицо, буквы SPARTA, видео-превью) | `HeroSection` | Первый экран, 900px высоты, scroll-driven анимации через `useScroll`/`useTransform` |
| Отдельная буква SPARTA с разлётом при скролле | `SpartaLetter` | Используется внутри `HeroSection`, 6 экземпляров |
| Инлайн-превью видео (плашка `[▶ PLAY]`) | `VideoPreview` | Показывается по клику в hero-блоках |
| Архивная секция (цитата + список релизов) | `ArchiveSection` | Второй экран, 900px, список `ARCHIVE_ITEMS` |
| Превью архивного пункта при наведении | `ArchivePreview` | Показывается при hover на элемент списка |
| Уличная секция (большой текст, фон, футер) | `StreetSection` | Финальный экран, 1513px, параллакс фона, sticky-текст, футер-ссылки |
| Корневой компонент, порядок секций | `App` (default export) | Просто рендерит `FilmGrain` + три секции подряд |

## Известные особенности / долги

См. `CLAUDE.md` — там подробно расписано, что можно рефакторить, а что трогать не стоит.