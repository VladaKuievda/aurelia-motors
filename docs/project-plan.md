# План та паспорт проєкту AURELIA MOTORS

## 1. Загальна інформація

* **Назва проєкту:** AURELIA MOTORS
* **Тип:** клієнтський вебзастосунок (SPA) преміального автосалону
* **Призначення:** презентація преміальних автомобілів у каталозі та інтерактивному 3D-шоурумі, конфігурація індивідуального оформлення в AURELIA ATELIER і керування персональними заявками.
* **Цільова аудиторія:** відвідувачі автосалону, потенційні покупці ексклюзивних авто, менеджери ательє.

---

## 2. Основні сутності та правила валідації

### Автомобіль (`Car`)
* `id`, `slug` — ідентифікатори моделі;
* `brand`, `model`, `year`, `price`, `available` — базові дані каталогу;
* `has3d`, `modelPath`, `brandLogo`, `scale`, `rotation` — параметри 3D-візуалізації;
* `specs`, `stages` — технічні характеристики та 8 ракурсів огляду в шоурумі.

### Заявка на персоналізацію (`AtelierRequest`)
* `id`, `createdAt`, `createdAtISO` — унікальний номер (`AM-XXXXXX`) і мітки часу;
* `carId`, `carName`, `exterior`, `interior`, `style`, `monogram`, `totalPrice` — параметри конфігурації;
* `name`, `email`, `budget`, `description`, `needConsultation` — дані клієнта.

**Правила валідації (`src/utils/requestValidation.js`):**
1. Ім'я клієнта: обов'язкове, від 2 до 60 символів.
2. Email: обов'язковий, коректний формат.
3. Автомобіль: повинен існувати в каталозі `cars.js`.
4. Бюджет: ціле число від `1 000` до `10 000 000` USD.
5. Додаткові побажання: до 500 символів.
6. Монограма: від 1 до 4 символів, якщо обрано стиль `Personal Monogram`.
7. Бізнес-правило: якщо бюджет нижчий за `totalPrice`, прапорець консультації дизайнера обов'язковий.
8. Під час редагування ідентифікатор заявки й конфігурація залишаються незмінними.

---

## 3. Реалізовані етапи розробки

### Етап 1 (Лабораторна №1.1–1.2) — Базовий застосунок і компонентна архітектура
* Створено проєкт на React + Vite з адаптивним CSS та Docker-конфігурацією.
* Реалізовано макет `AppLayout`, `Header`, `Navigation`, універсальний контейнер `Section`.
* Виділено каталог (`CarList`, `CarCard`, `AvailabilityBadge`) і базовий макет секції `AURELIA ATELIER`.

### Етап 2 (Лабораторна №2.1) — Стан, хуки та Context API
* Додано розгортання деталей автомобіля у картках (`useState`).
* Створено власний хук `useCarFilters` для пошуку й фільтрації за доступністю.
* Додано `CarSelectionProvider` / `CarSelectionContext` для передачі вибраного авто в ательє.
* Додано динамічне оновлення заголовка вкладки браузера (`useEffect`).

### Етап 3 (Лабораторна №2.2 + 3D-шоурум) — Маршрутизація та інтерактивне 3D
* Налаштовано `createBrowserRouter` (`/` , `/catalog`, `/atelier`, `/model/:slug`, `/requests/*`, `*`).
* Реалізовано повноекранний 3D-шоурум (`ShowroomPage`, `ShowroomCanvas`) для 4 моделей `.glb` із 8 ракурсами камери, оглядом 360°, студійним освітленням, GLSL-шейдерами туману/променя та інтерактивною телеметрією фари Porsche 911.
* Секцію `AURELIA ATELIER` оновлено до активного 3D-конфігуратора (`AtelierStage3D`, ізольоване клонування матеріалів у `CarModel.jsx`, живий перерахунок вартості).

### Етап 4 (Лабораторна №3.1) — Форми, валідація, CRUD та URL-фільтрація
* Реалізовано повний цикл CRUD для заявок через `RequestsProvider` зі збереженням у `localStorage` (`aurelia_atelier_requests`).
* Створено спільну форму `RequestForm` з єдиною валідацією (`validateRequest`) та нормалізацією (`normalizeRequest`).
* Додано вкладені маршрути `/requests`, `/requests/new`, `/requests/:id`, `/requests/:id/edit`.
* Реалізовано захист від втрати незбережених змін (`useBlocker`, `beforeunload`), підтвердження видалення та фільтрацію/сортування заявок через `useSearchParams`.

### Етап 5 (Лабораторна №3.2) — Асинхронний сервісний шар та інтеграція із сервісами
* Додано `src/services/` (`ServiceError.js`, `requestContract.js`, `mockRequestService.js`, `apiRequestService.js`, `requestService.js`) та `.env.example` (`VITE_DATA_SOURCE`, `VITE_API_BASE_URL`).
* Оновлено `RequestsProvider` до асинхронного знімка стану (`loading`/`success`/`error`, `reload`, `isMutating`, `AbortController`, захист від застарілих відповідей і подвійного надсилання).
* Додано `RequestsGate` у `RequestsLayout`, блокування форми `fieldset disabled` під час збереження та кнопку повторної спроби при збоях читання.

### Етап 6 (Лабораторна №4.1) — Тестування, оптимізація та підготовка до захисту
* Додано тестову інфраструктуру `Vitest` + `React Testing Library` + `user-event` + `jsdom` (`src/test/setupTests.js`, `src/test/testHelpers.js`, команда `npm test`).
* Реалізовано 5 наборів тестів (17 тестів): модульні (`requestValidation.test.js`, `requestFilters.test.js`), адаптера `fetch` (`apiRequestService.test.js`), компонентні (`RequestForm.test.jsx`) та інтеграційні з `createMemoryRouter` і `vi.mock` (`RequestsIntegration.test.jsx`).
* Застосовано цільову мемоізацію `useMemo` для `carOptions` та `visibleRequests` у `RequestsListPage.jsx`.
* Перевірено виробничу збірку `npm run build` та `npm run preview -- --port 4173` (перевірено приховування dev-кнопки та стан порожньої колекції).

### Підсумковий перелік готовності перед захистом (Таблиця 7.8)
* **Сценарій і маршрути:** працює повний шлях `/atelier` → `/requests` → `/requests/:id` → `/requests/:id/edit` → видалення; `RequestsGate` розрізняє `loading`, `error`, `empty` та неіснуючий запис.
* **Якість і тести:** `npm run lint` (0 помилок), `npm test` (17/17 тестів), `npm run build` (625 модулів).
* **Конфігурація:** змінні середовища у `.env.example` без секретів; основний режим `mock` перевірено, `api`-адаптер підготовлено й протестовано на моку `fetch`.

---

## 4. Подальший розвиток

* Налаштування проєкту в Firebase Console і ввімкнення `VITE_DATA_SOURCE=firebase` у `.env.local` для роботи з Cloud Firestore (реалізовано у `firebaseRequestService.js` та `firestore.rules`).
* Підключення бойового серверного REST API (`VITE_DATA_SOURCE=api`) із відповідними ендпоїнтами `/requests`.
* Додавання `.glb` моделей для *Lamborghini Revuelto* та *Rolls-Royce Ghost*.
* Оптимізація розміру початкового JS-бандла через `React.lazy` для маршруту `/model/:slug`.
* Додавання модульних та інтеграційних тестів (Vitest + React Testing Library).
