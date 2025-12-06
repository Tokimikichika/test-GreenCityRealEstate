# Yokai Monitoring Dashboard

SPA для мониторинга аномалий (духов) в реальном времени.

## Технологии

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **TanStack Query** (state management & async)
- **Zod** (валидация)
- **SCSS Modules** (стилизация)
- **Feature Sliced Design** (архитектура)

## Функциональность

- ✅ Список духов с карточками
- ✅ Фильтрация по статусу (Активен/Пойман)
- ✅ Кнопка Capture с Optimistic Update
- ✅ Обработка ошибок (30% вероятность) с откатом
- ✅ Real-time обновления через Server-Sent Events (SSE)
- ✅ Автоматическое изменение уровня угрозы каждые 5 секунд

## Запуск

### Локальная разработка

```bash
npm install
npm run dev
```

Приложение будет доступно на http://localhost:3000

### Docker

```bash
docker-compose up
```

Или с пересборкой:

```bash
docker-compose up --build
```

## API Endpoints

- `GET /api/yokai` - Получить список духов
- `POST /api/yokai/[id]/capture` - Поймать духа (30% вероятность ошибки)
- `GET /api/yokai/stream` - SSE поток для real-time обновлений

## Особенности реализации

### Optimistic Update
При клике на Capture интерфейс мгновенно обновляется, а затем отправляется запрос. При ошибке происходит откат.

### Real-time обновления
Используется Server-Sent Events для обновления уровня угрозы духов каждые 5 секунд без перезагрузки страницы.

### Валидация
Все входящие данные валидируются через Zod схемы.
