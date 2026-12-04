# Галерея работ кафедры компьютерного дизайна

Учебный одностраничный сайт по практическим работам № 3 и 4. Оформление галереи, фильтров и окна работы основано на SVG-макетах «Slide 16_9 - 28», «Slide 16_9 - 4» и «Slide 16_9 - 5».

## Запуск

Откройте `index.html` в браузере. Сборка и установка зависимостей не требуются. Иллюстрации работ сгенерированы для учебной галереи. Названия работ, имена авторов, комментарии и начальные значения счётчиков демонстрационные.

## Интерактивность

| Компонент | Как проверить |
| --- | --- |
| Меню | На узком экране откройте навигацию в шапке. Панель фильтров рядом с поиском доступна на всех ширинах. |
| Вкладки | Перейдите к галерее работ или к списку студентов из шапки. |
| Аккордеон | Откройте «О кафедре» и переключите вопросы. Одновременно раскрывается один ответ. |
| Слайдер | Переключайте карточки стрелками. Счётчик обновляется при циклическом переходе. Название видно при наведении или фокусе с клавиатуры. |
| Модальные окна | Откройте карточку, «О кафедре», «Регистрация» или «Войти». В окне работы видны изображение, сведения о проекте и комментарии. Диалог закрывается кнопкой или клавишей Esc и возвращает фокус на кнопку открытия. |
| Cookies | Нажмите «Принять». Уведомление скрывается, а выбор сохраняется в браузере после перезагрузки. |
| Формы | Отправьте пустую форму, введите неверный email или оставьте согласие пустым. После исправления данных форма покажет сообщение об успешной проверке. Проверка выполняется в браузере. |
| Поиск и фильтры | Введите часть названия или имени автора, выберите курс и направление. Критерии применяются вместе. «Загрузить больше...» раскрывает дополнительные работы. |

## Структура и этапы

- `index.html` — семантическая разметка и начальные состояния компонентов.
- `css/style.css` — адаптивная сетка, оформление и состояния элементов.
- `js/script.js` — диагностика и функции инициализации компонентов по `data-js`.
- `images/` и `fonts/` — графика и локальные шрифты. Иллюстрации работ лежат в `images/works/`, лицензии шрифтов — в `fonts/`.

Локальные теги `practice-3` и `practice-4` отмечают исходные этапы вёрстки и интерактивности. Диагностическое сообщение видно в подвале страницы и консоли браузера.

<details>
<summary>Промпты для иллюстраций</summary>

Все двенадцать иллюстраций созданы встроенным ImageGen. Общие параметры запроса приведены ниже, тема и сценарий указаны для каждого файла.

```text
Asset: landscape thumbnail and large preview in a university computer-design student portfolio.
One finished landscape image, roughly 16:10, centered focal content with a little room at edges for website cropping. No watermarks, no commercial logos, no readable slogans, no website interface or outer frames.
```

| Файл | Use case | Описание |
| --- | --- | --- |
| `city-posters.webp` | `product-mockup` | A closely framed editorial photograph of three student-designed street posters pasted on a concrete urban wall: striking vermilion, ivory and midnight navy compositions, architectural geometry, halftone buildings and abstract Cyrillic-inspired letterforms. Light paper wear, overcast natural daylight, strong rhythmic layout. |
| `northern-light.webp` | `product-mockup` | An overhead editorial photograph of a refined Nordic-culture festival visual identity laid out on ink-blue paper: folded leaflets and tickets printed with an ice-blue aurora ribbon, silvery gradient highlights and pale mint accents. Tactile print and sharp precise edges. |
| `color-museum.webp` | `product-mockup` | A bright minimalist museum design exhibition: three large rectangular pigment studies in electric cobalt blue, lemon yellow and poppy red on a warm white gallery wall, with a matching angled folded brochure on a low plinth in the foreground. Crisp soft gallery lighting, serious contemporary design. |
| `city-letters.webp` | `photorealistic-natural` | An editorial typography research photograph of weathered enamel letters from old Cyrillic street signs collected and arranged on a worn charcoal studio table, close crop with varied letter shapes, red and cream paint, visible patina, natural side lighting. Show isolated letterforms only, no words. |
| `campus-map.webp` | `infographic-diagram` | Student-designed campus wayfinding plan printed on an off-white large-format sheet on a dark green table. Isometric pale ivory campus buildings within a walkable block, courtyards, trees, a clear cobalt path with pictogram waypoints and a muted peach secondary path. Crisp architecture, readable graphic hierarchy, no writing needed. |
| `quiet-hour.webp` | `illustration-story` | A richly textured gouache and colored-pencil editorial illustration of a quiet afternoon break: a single ceramic teacup, open book and a houseplant on a pale table under slanted golden window light. Deep dusty blue walls, warm terracotta and soft greens, gentle hand-painted texture, mature simple composition. |
| `future-window.webp` | `stylized-concept` | A compelling architectural visualization of a futuristic modular exhibition window: a blackened metal display chamber with stacked orange translucent acrylic plinths, lavender spotlight and a single centered sculptural object. Three-quarter perspective, carefully designed reflections and tactile materials, focused framing. |
| `open-workshop.webp` | `photorealistic-natural` | Authentic top-down editorial photograph of a graphic-design workshop table: a small collection of handmade practice zines, screen-printed coral and dark-green abstract squares, colored swatches, masking tape and a metal ruler. Lived-in print-studio textures, daylight, harmonious arrangement with one focal zine. |
| `new-routes.webp` | `product-mockup` | A premium editorial product photograph of pocket-sized city walking guides, one open in an accordion fold revealing an emerald and peach abstract street network and river, with two closed pale-green guide covers beside it, on warm sandy stone. Soft shadows, tangible folds, compact tactile publication-design project. No labels required. |
| `lines-and-rhythm.webp` | `product-mockup` | A minimalist editorial photograph of a student-made print series consisting of one prominent op-art sheet and the edge of a second sheet. Repeated black lines bend, separate and compress in precise wave rhythms on warm ivory paper, with one restrained brick-red geometric registration mark. Angled tabletop view and subtle paper grain. |
| `small-forms.webp` | `photorealistic-natural` | A refined studio photograph of a small collection of handmade ceramic design prototypes: a sage-green arch, cream crescent and clay-red rounded wedge assembled on a natural oak surface. Close framing, pleasing geometric repetition, imperfect matte glaze and soft afternoon shadows. |
| `street-sounds.webp` | `product-mockup` | An editorial photograph of a contemporary screen-printed music and street-noise poster: vivid orange sound waves and irregular black waveform cuts across a saturated deep purple ground, layered xerox grain and an energetic asymmetrical grid. Studio wall, narrow framing, actual matte ink texture. |

</details>

## GitHub Pages

Проект готов к публикации из корня ветки `main`. После загрузки в свой репозиторий выберите в **Settings → Pages** источник **Deploy from a branch**, ветку `main` и папку `/ (root)`.
