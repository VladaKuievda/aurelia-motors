# AURELIA MOTORS

Вебзастосунок преміального автосалону з каталогом ексклюзивних автомобілів, інтерактивним 3D-шоурумом та цифровим ательє персоналізації **AURELIA ATELIER**.

---

## Основні можливості

* **Каталог автомобілів (`/catalog`)** — перегляд колекції з фотографіями, статусами доступності, пошуком за маркою/моделлю, фільтром наявності та вибором авто для персоналізації.
* **Інтерактивний 3D-шоурум (`/model/:slug`)** — повноекранна WebGL-сцена для 4 суперкарів (*Porsche 911 Carrera GTS*, *Mercedes-Benz AMG GT*, *BMW M4 Competition*, *Bentley Continental GT*) із 8 кінематографічними ракурсами камери, режимом вільного обертання 360°, студійним освітленням, процедурними GLSL-шейдерами туману й світлового променя та інтерактивною 3D-виноскою фари Porsche 911.
* **AURELIA ATELIER (`/atelier`)** — живий 3D-конфігуратор із вибором кольору кузова, матеріалів салону, пакетів *Signature Design* (із золотистими дисками для *Golden Edition*), динамічним перерахунком вартості та формою оформлення замовлення.
* **Керування заявками (`/requests`)** — повний цикл CRUD (створення, перегляд деталей, редагування, видалення з підтвердженням), валідація полів і бізнес-правил, захист незбережених змін (`useBlocker` і `beforeunload`), збереження в `localStorage` та комбінований пошук, фільтрація й сортування через URL-параметри.

---

## Використані технології

* **Frontend:** React 19, Vite 8, React Router 7, HTML5, CSS3
* **3D-графіка:** Three.js, React Three Fiber, Drei, GLSL-шейдери
* **Якість і інфраструктура:** ESLint, Git, Docker, Docker Compose

---

## Структура проєкту

* `src/pages/` — сторінки застосунку (`HomePage`, `CatalogPage`, `AtelierPage`, `ShowroomPage`, `requests/*`).
* `src/components/` — модульні компоненти інтерфейсу (`layout/`, `catalog/`, `atelier/`, `requests/`, `three/`, `ui/`).
* `src/context/` — глобальний стан вибору авто (`CarSelectionProvider`) та асинхронної колекції заявок (`RequestsProvider`).
* `src/services/` — сервісний шар заявок (`ServiceError`, `requestContract`, `mockRequestService`, `apiRequestService`, `requestService`).
* `src/hooks/` — власний хук фільтрації каталогу (`useCarFilters`).
* `src/utils/` — валідація, нормалізація та фільтрація/сортування заявок.
* `src/data/` — демонстраційні дані автомобілів, параметри 3D-моделей і опції ательє.
* `public/` — 3D-моделі (`.glb`), фотографії каталогу та логотипи брендів.
* `docs/` — проєктна документація.
* `Dockerfile`, `compose.yaml` — конфігурація запуску в Docker.

---

## Локальний запуск та перевірка

Встановлення залежностей:

```bash
npm ci
```

Запуск сервера розробки (`http://localhost:5173/`):

```bash
npm run dev
```

Перевірка коду лінтером, запуск тестів, виробнича збірка та перегляд збірки (`http://localhost:4173/`):

```bash
npm run lint
npm test
npm run build
npm run preview -- --port 4173
```

---

## Запуск у Docker

Переконайтеся, що Docker Desktop запущений:

```bash
docker compose up --build
```

Перевірка та зупинка контейнера:

```bash
docker compose ps
docker compose down
```

---

## Підключення Firebase (Cloud Firestore)

За замовчуванням у [.env.example](.env.example) увімкнено автономний режим `VITE_DATA_SOURCE=mock` (`localStorage`). Щоб перемкнути заявки на **Cloud Firestore**:

1. Створіть проєкт у [Firebase Console](https://console.firebase.google.com/), увімкніть **Firestore Database** та додайте Web-застосунок (`</>`).
2. Скопіюйте `.env.example` у `.env.local` (ігнорується Git) і заповніть отримані параметри:

```env
VITE_DATA_SOURCE=firebase
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

3. Застосуйте правила доступу з [firestore.rules](firestore.rules) у вкладці **Firestore → Rules** (колекція `requests`).
4. Перезапустіть сервер розробки (`npm run dev`).

---

## Документація

* [План розвитку проєкту](docs/project-plan.md)
* [Компонентна архітектура](docs/component-architecture.md)
* [Правила доступу Firestore](firestore.rules)
* [Приклад змінних середовища](.env.example)

> **Примітка:** інформація про автомобілі, ціни та заявки є демонстраційною й використовується в навчальних цілях.
