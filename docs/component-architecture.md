# Компонентна архітектура AURELIA MOTORS

## 1. Загальна інформація

**AURELIA MOTORS** — клієнтський SPA-застосунок преміального автосалону на базі React, React Router, Vite та Three.js (React Three Fiber + Drei). Архітектура побудована за модульним принципом із чітким розділенням даних, керування станом, інтерфейсу та WebGL-сцени.

---

## 2. Ієрархія застосунку та сторінок

```text
main.jsx (CarSelectionProvider + RequestsProvider)
└── App (RouterProvider / createBrowserRouter)
    ├── "/" → AppLayout (Header, Navigation, Outlet, Footer)
    │   ├── index → HomePage (Hero + CatalogPage + AtelierPreview)
    │   ├── "catalog" → CatalogPage (фільтри + CarList → CarCard → AvailabilityBadge)
    │   ├── "atelier" → AtelierPage → AtelierPreview (Section)
    │   │   ├── AtelierStage3D (3D-конфігуратор на Canvas)
    │   │   ├── ColorSwatches, InteriorOptions, SignatureDesign
    │   │   └── DesignRequestPreview → RequestForm
    │   └── "requests" → RequestsLayout (RequestsGate → Outlet)
    │       ├── index → RequestsListPage (RequestFilters + картки заявок)
    │       ├── "new" → RequestCreatePage → AtelierPreview
    │       ├── ":id" → RequestDetailsPage
    │       └── ":id/edit" → RequestEditPage → RequestForm
    └── "/model/:slug" → ShowroomPage (повноекранний 3D-шоурум)
        └── ShowroomCanvas (ShowroomCameraController, LuxuryStudioLighting,
                            AtmosphericStudioFog, VolumetricGoldenBeam,
                            CarModel, PorscheHeadlightHitbox, GroundFloor)
```

---

## 3. Призначення компонентів та модулів

### Макет, сторінки та загальний UI

| Компонент / модуль | Призначення |
|---|---|
| `App.jsx` | Налаштування маршрутизатора `createBrowserRouter` |
| `AppLayout.jsx` | Спільна оболонка сторінок (шапка, `Outlet`, футер) |
| `Header.jsx`, `Navigation.jsx` | Шапка сайту, навігація `NavLink` з активним індикатором |
| `Section.jsx` | Універсальний контейнер секцій із заголовком |
| `HomePage.jsx` | Головна сторінка: банер, каталог та секція ательє |
| `CatalogPage.jsx` | Сторінка каталогу з пошуком, фільтром і панеллю вибору авто |
| `CarList.jsx`, `CarCard.jsx`, `AvailabilityBadge.jsx` | Сітка карток авто з фото, деталями, вибором для ательє та переходом у 3D |
| `AtelierPage.jsx` | Окрема сторінка цифрового ательє |

### Ательє та керування заявками

| Компонент / модуль | Призначення |
|---|---|
| `AtelierPreview.jsx` | Контейнер конфігуратора: стан опцій, розрахунок вартості, інтеграція з формою |
| `AtelierStage3D.jsx` | Інтерактивна 3D-сцена ательє (перемикання авто, ракурси «Кузов» / «Кокпіт», 360°) |
| `ColorSwatches.jsx`, `InteriorOptions.jsx`, `SignatureDesign.jsx` | Інтерактивні панелі вибору кузова, салону й персональних пакетів |
| `DesignRequestPreview.jsx` | Синхронізація конфігуратора з `RequestForm` та створення заявки |
| `RequestForm.jsx` | Спільна керована форма створення та редагування заявок із полями валідації |
| `RequestsLayout.jsx`, `RequestsGate.jsx`, `RequestsListPage.jsx` | Шлюз стану завантаження/помилки (`loading`/`error`/`retry`), список заявок із фільтрацією й асинхронним видаленням |
| `src/services/*` | Асинхронний сервісний шар (`mockRequestService` / `apiRequestService` / `firebaseRequestService` через `requestService`, `requestContract`, `ServiceError`) |
| `RequestCreatePage.jsx`, `RequestDetailsPage.jsx`, `RequestEditPage.jsx` | Створення, перегляд деталей і редагування із захистом незбережених змін (`useBlocker`, `beforeunload`) |
| `RequestFilters.jsx` | Панель пошуку, фільтрів та сортування заявок |
| `requestValidation.js`, `requestFilters.js` | Єдині функції валідації, нормалізації, фільтрації та сортування |

### 3D-шоурум (`src/components/three/`)

| Компонент | Призначення |
|---|---|
| `ShowroomPage.jsx` | Повноекранний інтерфейс 3D-шоуруму (HUD, таймлайн 8 ракурсів, панель характеристик) |
| `ShowroomCanvas.jsx` | Контейнер `<Canvas>` із камерою, тональною корекцією та перемиканням режимів |
| `CarModel.jsx` | Завантаження `.glb` через `useGLTF`, клонування матеріалів, PBR-корекція та перефарбування |
| `CameraController.jsx` | Плавний переліт камери між 8 ракурсами (`THREE.MathUtils.damp`) і ефект motion blur |
| `LuxuryStudioLighting.jsx` | Студійне освітлення (`Environment`, софтбокси, контурне й акцентне світло) |
| `GroundFloor.jsx` | Подіум із золотим кільцем та динамічними контактними тінями (`ContactShadows`) |
| `AtmosphericStudioFog.jsx` | Процедурний GLSL-шейдер приземного туману з `fbm`-шумом |
| `VolumetricGoldenBeam.jsx` | Об'ємний золотий промінь світла та параметризовані частинки (`FloatingParticles`) |
| `PorscheHeadlightHitbox.jsx` | Невидимий 3D raycasting-об'єм та проєкція координат фари Porsche у 2D SVG-виноску |

---

## 4. Карта маршрутів

| Маршрут | Компонент | Призначення |
|---|---|---|
| `/` | `HomePage` | Головна сторінка |
| `/catalog` | `CatalogPage` | Каталог автомобілів |
| `/atelier` | `AtelierPage` | Конфігуратор AURELIA ATELIER |
| `/model/:slug` | `ShowroomPage` | Повноекранний 3D-шоурум моделі |
| `/requests` | `RequestsListPage` | Список оформлених заявок (URL-фільтри) |
| `/requests/new` | `RequestCreatePage` | Створення нової заявки |
| `/requests/:id` | `RequestDetailsPage` | Детальна інформація про заявку |
| `/requests/:id/edit` | `RequestEditPage` | Редагування заявки із захистом змін |
| `*` | `Navigate` | Перенаправлення на головну сторінку (`/`) |

---

## 5. Управління станом та контракти даних

### Джерела даних
* `src/data/cars.js` — список із 6 автомобілів, технічні характеристики, шляхи до `.glb` моделей, коефіцієнти масштабу/повороту та описи 8 сцен шоуруму.
* `src/data/atelierOptions.js` — палітри кольорів кузова, варіанти салону та пакети *Signature Design* із доплатами.

### Контексти та хуки
* **`useCarFilters(cars)`** — керує локальними фільтрами каталогу (`search`, `onlyAvailable`, `filteredCars`, `resetFilters`).
* **`CarSelectionProvider` / `useCarSelection()`** — спільний стан вибраного автомобіля (`selectedCar`, `selectCar`, `clearSelection`) між каталогом і ательє.
* **`RequestsProvider` / `useRequests()`** — єдиний власник колекції заявок із персистентністю в `localStorage` за ключем `aurelia_atelier_requests`. Контракт операцій:
  * `getAll()` — отримання всіх заявок;
  * `getById(id)` — пошук заявки за ідентифікатором;
  * `createRequest(draft)` — валідація, нормалізація, генерація унікального ID (`AM-XXXXXX`) і збереження;
  * `updateRequest(id, draft)` — валідація та оновлення без мутації початкового масиву;
  * `deleteRequest(id)` — видалення заявки зі сховища.
  Усі операції зміни колекції повертають об'єкт результату `{ success, request?, errors?, message? }`.
