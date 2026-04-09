# Афиша мероприятий

Веб-приложение для просмотра и управления мероприятиями. Включает публичную афишу с фильтрацией и административную панель для создания, редактирования и удаления событий.

## Стек технологий

| Инструмент | Назначение |
|---|---|
| Vite 5 | Сборщик и дев-сервер |
| React 18 | UI-библиотека |
| TypeScript 5 | Типизация |
| Material UI 5 | Компонентная библиотека |
| Zustand 4 | Управление состоянием |
| React Router 6 | Маршрутизация |
| React Hook Form 7 | Управление формами |
| date-fns 3 | Работа с датами |

---

## Быстрый старт

```bash
# Установить зависимости
npm install

# Запустить дев-сервер
npm run dev

# Собрать продакшн-билд
npm run build

# Предпросмотр билда
npm run preview
```

---

## Архитектура: Feature-Sliced Design

Проект построен на методологии [Feature-Sliced Design](https://feature-sliced.design/). Код разделён на слои, каждый из которых может импортировать только из слоёв **ниже** себя.

```
app → pages → widgets → features → entities → shared
```

### Структура директорий

```
src/
├── app/                        # Инициализация приложения
│   ├── App.tsx                 # Корневой компонент: роутер + тема
│   ├── providers/
│   │   └── theme.ts            # MUI createTheme
│   └── styles/
│       └── global.css
│
├── pages/                      # Страницы — точки входа маршрутов
│   ├── poster/
│   │   └── ui/PosterPage.tsx   # Публичная афиша
│   └── admin/
│       └── ui/AdminEventsPage.tsx  # Панель управления
│
├── widgets/                    # Самодостаточные блоки интерфейса
│   ├── header/                 # Шапка с навигацией
│   ├── event-grid/             # Сетка карточек с применением фильтров
│   └── admin-event-table/      # Таблица событий для админки
│
├── features/                   # Изолированные пользовательские сценарии
│   ├── filter-events/          # Фильтрация: состояние + UI
│   ├── event-form/             # Форма создания/редактирования события
│   └── delete-event/           # Диалог подтверждения удаления
│
├── entities/                   # Бизнес-сущности
│   └── event/
│       ├── model/
│       │   ├── types.ts        # Event, EventFormData, EventCategory
│       │   ├── eventStore.ts   # Zustand store + localStorage persist
│       │   └── selectors.ts    # filterEvents() — чистая функция
│       └── ui/
│           └── EventCard.tsx   # Карточка мероприятия
│
└── shared/                     # Переиспользуемое, не связанное с бизнесом
    ├── config/
    │   └── routes.ts           # Константы путей ROUTES
    ├── lib/
    │   └── formatDate.ts       # Форматирование дат через date-fns
    └── ui/
        ├── PageLoader.tsx      # Спиннер загрузки
        ├── EmptyState.tsx      # Заглушка «нет данных»
        └── ConfirmDialog.tsx   # Универсальный диалог подтверждения
```

---

## Маршруты

| Путь | Компонент | Описание |
|---|---|---|
| `/` | `PosterPage` | Публичная афиша с сеткой событий и фильтрами |
| `/admin` | `AdminEventsPage` | Административная панель: таблица + CRUD |
| `*` | redirect → `/` | Любой неизвестный путь |

---

## Управление состоянием

Используются **два независимых Zustand-стора**:

### `useEventStore` (`entities/event`)
```typescript
{
  events: Event[]
  addEvent(data: EventFormData): void
  updateEvent(id: string, data: EventFormData): void
  deleteEvent(id: string): void
  getById(id: string): Event | undefined
}
```
Персистируется в `localStorage`.

### `useFilterStore` (`features/filter-events`)
```typescript
{
  category: EventCategory | 'Все'
  dateFrom: string | null
  dateTo:   string | null
  search:   string
  setCategory / setDateFrom / setDateTo / setSearch / reset
}
```
Не персистируется — сбрасывается при перезагрузке страницы.

---

## Path Aliases

В `vite.config.ts` и `tsconfig.json` настроены псевдонимы, соответствующие слоям FSD:

```typescript
import { useEventStore } from '@entities/event'
import { EventFilters }  from '@features/filter-events'
import { EventGrid }     from '@widgets/event-grid'
import { ROUTES }        from '@shared/config/routes'
```

---

## Добавление нового мероприятия

1. Открыть `/admin`
2. Нажать кнопку **Добавить событие**
3. Заполнить форму: название, описание, дата, время, место, категория, URL изображения, цена (опционально)
4. Нажать **Создать событие**

Событие сразу появится на главной странице `/` в сетке афиши.

---

## Расширение проекта

### Добавить новую категорию
Отредактировать массив `EVENT_CATEGORIES` в [src/entities/event/model/types.ts](src/entities/event/model/types.ts) — все Select, Chip и фильтры обновятся автоматически.

### Добавить новую страницу
1. Создать `src/pages/my-page/ui/MyPage.tsx` и `src/pages/my-page/index.ts`
2. Добавить константу в `src/shared/config/routes.ts`
3. Зарегистрировать `<Route>` в `src/app/App.tsx`
4. Добавить ссылку в `src/widgets/header/ui/Header.tsx`

### Подключить реальный API
Заменить Zustand `persist` на вызовы API в `src/entities/event/model/eventStore.ts`. Интерфейс стора (`addEvent`, `updateEvent`, `deleteEvent`) не изменится — компоненты обновлять не придётся.
