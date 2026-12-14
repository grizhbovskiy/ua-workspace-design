# RBUA Mobile — дизайн-хендофф (для новой сессии: дизайн банерів)

Цей файл — повний контекст того, як ми збирали прототип мобільного банкінгу RBUA (головна, деталі картки/рахунку, профіль, «Послуги»), які вимоги діяли, які стилі, бібліотеки й ресурси використовувались. Новій сесії: прочитай повністю перед роботою.

---

## 1. Проєкт і робочий процес

- **Репозиторій:** `grizhbovskiy/ua-workspace-design`. Гілки: `claude/cool-hamilton-yqqh6q` (головна, деталі, профіль, «Послуги», «Усі рахунки») → **`claude/gifted-edison-e55i9e`** (банери, валютна картка, гост-продукт; містить усе з cool-hamilton). AI-гілки — `claude/...`.
- **Мова інтерфейсу/копірайту:** українська. **Спілкування з користувачем:** російська/українська. **Коміти й коментарі в коді:** англійська.
- **Формат прототипів:** один самодостатній HTML (HTML + CSS + vanilla JS, без фреймворків і збірки), ассети поруч у `assets/`.
  - Головний прототип: `prototypes/home-card/index.html`
  - Сторінка варіантів коммуналки: `prototypes/utility-cards/index.html`
  - Дослідження банерів (варіанти 00–14, аналіз): `prototypes/banners/index.html`
  - Банери в контексті головної (підходи A–E): `prototypes/home-card/banners.html` (див. розділ 9)
- **Як ділитися:** артефакт-панель у Claude заблокована безпекою користувача → даємо **посилання на коміт** через raw.githack:
  `https://raw.githack.com/grizhbovskiy/ua-workspace-design/<commit-sha>/prototypes/<folder>/index.html`
  (завжди SHA коміту, не гілку — інакше кеш). Після кожної зміни: commit → push → нове посилання + скріншот.
- **Перевірка:** Playwright (Chromium вже встановлений): десктоп 1280×900 + емуляція iPhone 13 / iPhone SE. Скріншоти надсилати користувачу.
- **Пропонування варіантів:** якщо користувач просить «спочатку запропонуй варіанти» — робимо **окрему сторінку з варіантами** (сітка «екранів» + плюси/мінуси + рекомендація), у прототип не вставляємо, доки не обере.

### Обмеження
- **Шрифт Amalia** — локально в `prototypes/home-card/fonts/` (в `.gitignore`), **не пушити** в публічний репо без дозволу. Онлайн-посилання показують системний fallback.
- Не передавати пошту/персональні дані користувача у зовнішні запити.
- PR не створювати без прохання.

### Середовище (cloud)
- Environment `ua-workspace-design` з дозволеними хостами: `www.figma.com`, `mobbin.com`, `upload.wikimedia.org`, `commons.wikimedia.org`.
- Figma MCP: `create_session` → `get_design_context` / `get_screenshot` / `get_metadata`. Ассети з відповіді (`https://www.figma.com/api/mcp/asset/...`) живуть 7 днів — **одразу завантажувати** `curl -L` в `assets/`.
- Для великих фреймів `get_design_context` повертає лише метадані → запитувати дочірні вузли окремо.

---

## 2. Figma — джерела

| Що | Файл / вузол |
|---|---|
| Концепт (головна) | `ZMDsooeM5BmhouAyHZXL4U` (concept) · `1529:111682` |
| Деталі картки/рахунку | concept · `1550:46876` |
| Профіль | concept · `764:99142` |
| Бейдж «Бізнес» на аватарі (top-right) | concept · `1538:115509` |
| Екран «Послуги» | concept · `1489:94363` |
| Віджет комунальних послуг | concept · `1489:134170` |
| Ілюстрація будинку (empty state) | concept · `1566:225610` |
| Bottom sheet перемикання профілю | concept · `1568:64160` |
| UDS RB Mobile 3.9.0 (компоненти) | `xAgSlipV6sgX0QNk4LeIBF` · Squircle Rounded `11122:356141`, Badge `11122:356153` |
| UDS RB Mobile 3.6.0 | `h0oBAHtTYzp0eKY7aRDJri` · Pill Large `25005:12958` |
| UDS RB Assets 3.8.0 (іконки) | `TSOEfKKm5YaMNnbCSAe2CS` · card-filled `2129:1029`, бібліотека `5:894` |
| UDS RB Theme 3.8.0 (токени) | `ANYaUfZhOvARf7SfD2enbW` · Border Gradient Primary `57:12614` |

Mobbin MCP підключений для референсів (може бути недоступний через проксі).

---

## 3. Дизайн-токени (UDS RB, Light)

### Кольори — поверхні й тінти
| Токен | Значення |
|---|---|
| Surface / Background | `#F8F6F2` |
| Surface / Baseline (картки, віджети) | `#FFFFFF` |
| Surface / Modal | `#FFFFFF` |
| Surface / Accent (бренд-жовтий) | `#FEE600` |
| Surface / Inverted | `#2B2D34` |
| Surface / Info | `#E2F4FC` |
| Surface / Elevation (фон cell у bottom sheet) | `rgba(156,150,127,.10)` |
| Surface / Backdrop | `rgba(0,0,0,.5)` |
| Tint / Primary | `#2B2D34` |
| Tint / Secondary | `#505258` |
| Tint / Tertiary | `#808185` |
| Tint / Action (посилання, шеврони) | `#0077A4` |
| Tint / On Info | `#0077A4` |
| Tint / On Solid | `#FFFFFF` |
| Solid / Info (аватар ФОП, камера) | `#118DB8` |
| Border / Regular Primary (дільники) | `rgba(156,150,127,.24)` |
| Border / Emphasis Primary (notch, бордер пілюлі) | `rgba(156,150,127,.32)` |

### Infographic (кольори сквірклів/іконок)
| Палітра | 100 | 400 | 500 |
|---|---|---|---|
| 02 (зелений) | — | `#5DBE99` | — |
| 04 (фіолетовий) | — | `#A592CF` | — |
| 05 (помаранчевий) | — | `#ED9100` | — |
| 06 (блакитний) | `#CDEEFA` | — | `#1DA1C9` |
| 07 (лайм) | — | `#6ECB41` | — |
| 08 (червоний) | — | `#F47575` | — |
| 09 (бежевий) | `#EEE8CD` | `#A49D8E` | `#8F8574` |
| 10 (коричневий) | — | `#AB653F` | — |

- **Solid-сквіркл** (Послуги/Профіль): фон Infographic X/400, іконка біла 16px.
- **Rounded-сквіркл** (деталі картки): фон Infographic 09/100, іконка 09/500.

### Тіні та бордери
- **Elevation 1:** `0 1px 1px 0 rgba(43,45,52,.2)` — усі білі віджети/плитки.
- **Border Gradient Primary** (Theme 3.8.0, `57:12614`) — на **всіх картках/рахунках** і карточках коммуналки, бейджі «Бізнес»:
  ```css
  .x::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
    background:linear-gradient(180deg,rgba(43,45,52,.08) 0%,rgba(43,45,52,.08) 15%,rgba(43,45,52,.1) 90%,rgba(43,45,52,.2) 100%);
    -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
    mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);}
  ```
- Тінь банківської картки: `0 1.35px 4.05px rgba(43,45,52,.15), 0 .68px .68px rgba(43,45,52,.15)`.
- Для PNG з вирізаним кутом (рахунки) — **без** фону/бордера/box-shadow, тінь через `filter: drop-shadow(...)`.

### Типографіка — Amalia (Regular 400 / Medium 500 / Bold 700)
| Стиль | Розмір / Line-height / Weight |
|---|---|
| Headline 1 (баланс, ціле) | 40 / 44 / 700, letter-spacing −.2 |
| Headline 3 (баланс, копійки) | 24 / 28 / 700 |
| Headline 2 (заголовок профілю) | 24 / 28 / 700 |
| Headline 4 / Widget Header Large | 20 / 26 / 700, −.1 |
| Body 1 | 20 / 30 / 400 |
| Body 2 / Medium (Label Medium) | 16 / 24 / 500 |
| Body 2 / Default (Label) | 16 / 24 / 400 |
| Subtitle (таблиця курсів, Widget Header Default) | 16 / 20 / 500 |
| Caption 1 | 14 / 24 / 400 (кнопка Small) |
| Caption 1 / Medium-Tight (плитки) | 14 / 18 / 500 |
| Caption 2 / Default | 12 / 20 / 400 |
| Tab label | 10 / 12 / 500 |
| Nav title | 17 / 22 / 500 |

**Цифри:** пропорційні (НЕ `tabular-nums` на номерах карт/IBAN/балансі — через нього «1» стає широкою: «UA1 2»).

### Відступи, радіуси, сітка
- Екран 390×844 (Figma концепти 360/400 → адаптуємо під 390). Бокові відступи **16**.
- Сітка 8pt; spacer 16 (theme.spacing(2)), 4 (0.5).
- Радіуси: віджет/плитка/картка **16**, кнопка Small **8**, cell-підкладка **12**, сквіркл 32 ≈ 10 (або Figma-SVG squircle), таб-бар 31, пілюля 100.
- Висоти: List Cell min 56–64 (72 з caption), Widget Header 48, Button Small 40, таб-бар 62.

### Формати даних (копірайт)
- Гроші: `8 412,50 ₴` (пробіл-розділювач тисяч, кома, «₴» Regular). На балансі копійки меншим кеглем, зазор після коми 1px.
- Номер картки на головній: `4141 •••• •••• 8721` — **18/24 Bold** (letter-spacing −0.1; пробували 16/24 і 20/26). Повний номер у деталях — 22/28 Bold. Повний номер у деталях — 4 групи, по центру.
- Рахунок: `UA12 •••• •••• 33556`; IBAN повністю в деталях `UA12 3808 0500 0000 0026 0071 3355 6`.
- Курс: `41,0223`. Дата: `до 20 жовтня`.
- Усі номери вигадані, унікальні для кожної картки.

---

## 4. Компоненти (як зібрані)

- **Widget:** обгортка `padding 8 16`, всередині білий блок radius 16 + Elevation 1.
- **Widget Header:** Title Large 20/26 Bold + опціональне посилання «Показати всі» (16, Action).
- **Widget Tile:** біла плитка 104–120 высоти, сквіркл 32 зверху-ліворуч, підпис Caption 1 Medium-Tight у 2 рядки. 2 в ряд (gap 16) або 3 в ряд (gap 8, підпис 12).
- **List Cell:** сквіркл 32 → 16 → Label Medium + Caption → шеврон `go-right` 20 (Action). Дільник 1px Border Regular від початку тексту до правого краю.
- **Squircle:** 32×32 (Figma SVG `sv-sq-*.svg`), іконка 16.
- **Button Small Info:** h40, radius 8, фон `#E2F4FC`, текст 14/24 `#0077A4`.
- **Pill Large Accent Subtle** («Активувати»): padding 8 12, radius 100, фон `#FEE600`, бордер 1px `rgba(156,150,127,.32)`, 14/24 + іконка card-filled 16.
- **Badge «Бізнес»:** жовтий, 10/12 Medium, у правому верхньому куті аватара, Border Gradient Primary замість білої обводки.
- **Avatar:** 44 (навбар), 84 (профіль). ФОП — коло `#118DB8` з білою іконкою `case`.
- **Bottom Sheet** (`1568:64160`): білий, radius 16 зверху, notch 36×4, cells з підкладкою Surface Elevation radius 12 (inset 4 16), Label Medium + Caption, backdrop 50% чорного. Тексти: «Шевченко Тарас Григорович / Особисті рахунки», «ФОП Шевченко Т. Г. / Управляйте своїм бізнес рахунком».
- **Таблиця курсів:** прапор 20×15 → валюта → купівля → продаж (праворуч) → іконка `chart-bar-grow-2` 20.
- **Toast:** темний `#2B2D34`, radius 16, зелена галочка `#3DBE6E`.
- **Промо-банер «Пропозиції для вас»** (головна) — **історичний, замінений** каруселлю банерів (розділ 9). Був такий:
  ```css
  .offer{margin:8px 16px;min-height:102px;padding:16px;border:1px solid #C3AAFF;border-radius:16px;
    display:flex;align-items:center;gap:16px;background:linear-gradient(-66.9deg,#F2EDFF 5.69%,#FCF5FF 95.16%);}
  /* title 16/20 Medium · link 12/20 Bold Action + chevron · illustration 70×70 праворуч · close (clear-ring 16) top-right */
  ```
  Копі: «До 100 днів без % з новою кредиткою» / «Оформити картку ›».

### Скло (iOS Liquid Glass наближення)
- **Навбар:** `background: color-mix(in srgb, <колір фону> 62–64%, transparent); backdrop-filter: blur(24px) saturate(185%)`; при скролі тонка лінія знизу.
- **Таб-бар (floating):** left/right 18, bottom 26, h62, radius 31;
  `background: linear-gradient(180deg, rgba(255,255,255,.5), rgba(255,255,255,.34)); backdrop-filter: blur(16px) saturate(220%) brightness(1.06); border: 1px solid rgba(255,255,255,.7);` + внутрішні блики та тінь `0 10px 30px rgba(43,45,52,.16)`.
  Індикатор вибраного пункту — підкладка `rgba(43,45,52,.07)`, **плавно їде** між пунктами (spring). Пункти за шириною вмісту, вільне місце ділиться порівну → **однакові проміжки між підписами** (26 px на 390, від країв 18; не «однакова ширина», бо тоді «Raif+» відривається від сусідів).
- **Glass-кнопки навбару:** `rgba(255,255,255,.38)` + blur(12px) saturate(160%).
- **Профіль:** повноекранний, фон `color-mix(#F8F6F2 72%, transparent)` + `blur(28px)` — під ним видно розмиту головну.

### Іконки (таб-бар)
Головна (house), Кредити, Накопичення (`tab-safe.png`), Послуги, Raif+ (`tab-gift.png`). Активний — Action `#0077A4`, неактивний — Secondary.

---

## 5. Анімації (motion)

| Easing | Значення | Де |
|---|---|---|
| `--ease` | `cubic-bezier(.2,.8,.2,1)` | загальні переходи |
| `--lift` | `cubic-bezier(.22,1,.36,1)` | підйом картки, шит |
| `--spring` | `cubic-bezier(.32,1.28,.52,1)` | бейджі, пружинки |
| tab pill | `cubic-bezier(.3,1.25,.4,1)` .55s + легке сплющення | таб-бар |

- Тап по картці → картка піднімається (.7s lift), край шита **лишається на місці**; блоки деталей з'являються «цеглинками» знизу вгору (WAAPI, fail-safe 2s).
- Фліп картки до CVV (rotateY 3D), long-press на номері → копіювання.
- Лічильник балансу (tween .7s, ease-out cubic).
- Long-press на аватарі (450ms, vibrate) → bottom sheet профілів; короткий тап → профіль. Працює й мишею.
- Перемикання табів: **екран не рухається**, їде лише індикатор.
- Каруселі: свайп/drag мишею, доводка до слайду, пружинка на краях, точки-індикатор, відступ 16 після останнього слайду.

---

## 6. Ассети (у `prototypes/home-card/assets/`)

- Арти карток PNG 272×172 (просимо @3x ≈ 960×606): `card-fishka.png`, `card-100.png`, `card-atb.png`, `card-business.png`, `card-fop-account.png` (чорний рахунок з вирізаним кутом), `card-current-blue.png` (блакитний рахунок). Логотипи з артів прибрані (PIL), Visa — окремий `visa-logo.svg` праворуч угорі.
- Іконки з UDS Assets: `qa-*`, `nav-*`, `op-*`, `ic-*`, `dt-*` (деталі), `pr-*` (профіль), `sup-*` (підтримка, білі), `sv-*` (Послуги: сквірклі, іконки, прапори, `sv-house-ill.svg` ілюстрація будинку), `av-case-white.svg`.
- Ілюстрація промо: `offer-illustration.png` (більше не використовується на головній).
- Банери: `bn-briefcase.svg`, `bn-credit-cards.svg`, `bn-piggy.svg` — ілюстрації з бібліотеки RBUA без жовтого фону.
- Гост-продукт: `ghost-card-100.png` — відрендерена нахилена картка «100 днів» з Visa (755×598, прозорий фон) для банера.
- Квік-екшени валютної картки (Figma App 2026): `qa2-card.svg`, `qa2-exch.svg`, `qa2-wallet.svg` — двоколірні 28 px (білий + `#FFD403`).
- Транзакція EUR: `tx-restaurant.svg` (іконка 20), `tx-sq-violet.svg`.
- Бібліотека ілюстрацій RBUA (архів користувача, 376 SVG) **у репо не покладена** — лише ті, що використано. Скрипт зняття фону: `prototypes/banners/tools/strip_illustration_bg.py`.
- Логотипи мерчантів у колі (Glovo, Нова пошта); для Decathlon/Bolt/Uber поки бренд-кольорові текстові марки — **користувач надасть логотипи**.

---

## 7. Вимоги й уподобання користувача (уроки з ітерацій)

1. **Тільки дизайн-система.** Компоненти, токени, іконки — з UDS/концепту. Якщо чогось немає — питати/брати з Figma, а не вигадувати стиль.
2. **Не ставити ініціали/літери замість логотипів** і не вставляти криві логотипи.
3. **Мінімалізм:** не додавати декоративні іконки, які не несуть інформації (відхилено: іконки послуг у картці коммуналки).
4. **Порожні стани — тієї ж висоти**, що й заповнені, щоб блок не стрибав. Без великих онбординг-карток.
5. **Нічого не «стрибає»:** без зсувів/виїздів екранів при перемиканні табів; край шита фіксований.
6. **Скло помітне:** навбари й таб-бар з виразним блюром, таб-бар не зливається з віджетами (уже за контент).
7. **Відступи по краях** скрізь 16, включно з кінцем каруселі.
8. **Однакова розрядка цифр** на всіх картах/рахунках (без tabular-nums).
9. **Темні/яскраві арти** — затемнення 45% під білий текст (АТБ, Фішка).
10. **Адаптивність:** посилання мають нормально відкриватись на iPhone (safe areas, без фейкового статус-бару, без rubber-band).
11. Коли просять варіанти — показувати окремо й давати рекомендацію; потім робити саме обраний варіант без самодіяльності.
12. Якщо користувач каже «верни як було» — повертати точно, змінюючи лише те, що просили.
13. **Дивитися в контексті прототипу**, а не на окремій сторінці: варіанти, зібрані «у вакуумі», відкидалися — оцінювати треба на головній MyRaif поруч із реальними віджетами.
14. **Банер не має бути «вирви око»**: продає, але не стає нав'язливою плямою. Темний — лише як опція/Hero.
15. **Вирівнювання за найповнішим елементом**: у каруселі контент усіх банерів на одній верхній лінії (не по центру), однакова висота.
16. **Логотип Raiffeisen і плашки на картках не додавати**, якщо їх немає в наших картах; картки однакові за побудовою (назва, номер, Visa справа).
17. **Квік-екшени — 56×56** по всьому прототипу, іконка 28.
18. Кольори тексту на шапці — білі, як на інших картках; сірі токени (Tertiary/Secondary) на кольоровій шапці не читаються.

---

## 8. Банери — що взяти в нову сесію

- **Бренд:** жовтий `#FEE600` як акцент (одна головна дія на екрані), темний текст `#2B2D34`, фон `#F8F6F2`, білі поверхні.
- **Шрифт:** Amalia (Bold 700 для заголовків 20–24, Medium 500 для 16, Regular для підписів 12–14).
- **Існуючий шаблон промо-банера** (розділ 4, `.offer`): фіолетовий градієнт `#F2EDFF → #FCF5FF`, бордер `#C3AAFF`, radius 16, ілюстрація 70×70 справа, лінк-CTA 12 Bold Action з шевроном, хрестик закриття.
- **Ілюстрації:** ізометричний стиль UDS (приклад — будинок `1566:225610`); бажано брати з Figma, а не малювати.
- **Розміри:** ширина 358 (390 − 2×16) для банерів на головній; висота від 102. Для каруселі банерів — та ж механіка, що в коммуналці (крок = ширина + 12, точки, відступ 16 в кінці).
- **Тексти:** українською, коротко: заголовок ≤ 2 рядки, CTA одне дієслово («Оформити картку», «Додати адресу», «Сплатити»).
- **Процес:** спершу окрема сторінка з 3–4 варіантами (+/−, рекомендація) → вибір користувача → вбудувати в прототип → коміт + githack-посилання + скріншоти (десктоп і iPhone).

---

## 9. Банери — що зроблено (гілка `claude/gifted-edison-e55i9e`)

### 9.1 Хронологія й рішення
1. **Сторінка варіантів** `prototypes/banners/index.html`: 00 «як зараз» + 14 напрямів (пастель з бордером, пілюля + пастель, темний преміум, яскравий Hero, Monzo-обріз, біле коло, велика цифра, скло, висока Hero, плитки-історії, дедлайн-мета, персональний привід, пілюля + дедлайн, віджет-квест), оцінки «Помітність / Пасує до дашборду / Готовність DS», аналіз стилістики дашборду, референси Revolut/Monzo з Mobbin (посилання на екрани) і Playground 2026. **Користувачу не сподобалось** — «не дивляться з ілюстраціями» і поза контекстом.
2. **Підходи в контексті** `prototypes/home-card/banners.html`: A медіа-слот (квадрат з ілюстрацією на жовтому), B квадрат у кольорі категорії, C «колір у колір», D карусель обкладинок, **E темний банер** з концепту `1490:92807` (E1 оригінал, E2 у тонах шапки, E3 стрілка, E4 посилання, E5 кнопка, E6 кольори категорій). **Користувачу сподобався формат E** (пілюля над тайтлом, ілюстрація справа, без кнопки).
3. Темний формат перенесено в головний прототип → користувач попросив **світліше** → зроблено стилі **L1–L4** + «Темний», перемикач у панелі.
4. Додано банер ФОП на екран «Усі рахунки», розділення стилів «головна / інші розділи», кольори для інших розділів, **гост-продукт** з окремим банером, **EUR-картка**, квік-екшени 56.

### 9.2 Ілюстрації
- Бібліотека RBUA намальована як **квадратна сцена на жовтому `#FEE600`** з довгими тінями до країв. Фон знято скриптом (видаляє повнокадровий `rect`/`path` жовтого/білого кольору **поза `<defs>`** — інакше ламаються clip-path). 375 з 376 SVG очищено.
- Урок: без фону на градієнтах ілюстрації виглядають як «наклейки» з обрізаними тінями; в банері вони працюють на середньому розмірі 96 px з власною тінню.

### 9.3 Компонент банера `.bn` (головна, «Пропозиції для вас»)
- Ширина `calc(100vw − 32px)`, max 358; **висота фіксована 124**; radius 16; Elevation 1; бордер 1px `--br`.
- Контент **притиснутий догори** (padding 16 зверху) — за найповнішим банером; ілюстрація 96×96 по центру праворуч (`margin: −6px 8px −14px 0`).
- Пілюля над тайтлом: градієнт `#F8ED81 → #FFF05C`, 10/11 Medium, padding 4 8, radius 100.
- Тайтл 16/20 (Medium у темному, **Bold у світлих**), підпис 12/18. **Без кнопки** — тапається вся картка (scale .98), «×» `clear-ring` 16 праворуч угорі.
- Карусель: механіка як у коммуналці (свайп/drag, пружинка на краях, точки, крок = ширина + 12). «×» плавно згортає банер; коли закрито всі — секція схлопується.
- Банери (дані `BANNERS` в `index.html`): ФОП «Підвищений кешбек» (сланцевий), кредитка «0% до 100 днів» (фіолетовий), депозит «Новинка» (зелений). Кожен має токени `k: { c3, t1, t2, br, glow }` + темний градієнт `bg`.

### 9.4 Стилі банерів (CSS через `data-v` на контейнері)
| Стиль | Фон | Текст |
|---|---|---|
| **L1** Світла пастель | `linear-gradient(74.4deg, t1, t2)` + бордер `br` | темний, тайтл Bold |
| **L2** Пляма за ілюстрацією | білий + `radial-gradient(150×130 at 84% 55%, c3 70% white)` | темний |
| **L3** Колір до ілюстрації | `linear-gradient(90deg, t2 0–38%, c3 80% white 100%)` + світлий спот | темний |
| **L4** Кольоровий контур | `#fff → t2`, бордер 1.5px `c3 75%`, тінь `0 6px 16px −8px glow` | темний |
| **Темний** | `radial(spot) + linear-gradient(74.4deg, c1 → c2 → c3)` | білий, підпис `#D5D5D6` |

Кольорові набори (тони шапок карток):
| Колір | Темний градієнт | c3 | t1 / t2 | br |
|---|---|---|---|---|
| Сланцевий | `#2D3F51 → #5D6B82 → #7E97B8` | `#7E97B8` | `#E3E9F2 / #F4F7FB` | `#C9D5E6` |
| Фіолетовий | `#2E2A40 → #534E6B → #8B84A8` | `#8B84A8` | `#E9E5F5 / #F7F5FC` | `#D5CEEA` |
| Зелений | `#1E3D33 → #3E7F64 → #7DBFA2` | `#7DBFA2` | `#DEF0E7 / #F2F9F5` | `#BFDFCF` |
| Бірюзовий | `#173F4E → #2E6F86 → #6FB3C9` | `#6FB3C9` | `#DDEFF5 / #F2F9FB` | `#BFE0EA` |

### 9.5 Панель налаштувань прототипу (`.controls`, праворуч унизу, лише ширина > 900 px)
Поруч зі слайдером «Видима смуга»:
- **«Банери на головній»** — 5 мініпрев'ю (L1, L2, L3, L4, Темний). Типово **L1**.
- **«Банери в інших розділах (Усі рахунки)»** — рядок кольорів (сланцевий, фіолетовий, зелений, бірюзовий) + 5 стилів; прев'ю перефарбовуються під колір. Типово **Темний сланцевий**.
- **«Гост-продукт («100 днів»)»** — кольори (фіолетовий, синій, графітовий, сланцевий) + 5 стилів. Типово **Темний фіолетовий**.
- Вибір зберігається в `localStorage`: `rbua-banner-style`, `rbua-banner-style-other`, `rbua-banner-color-other`, `rbua-ghost-style`, `rbua-ghost-color`.
- На телефоні (панель прихована) — URL-параметри: `?banner=l1..l4|dark`, `banner2=…`, `color2=slate|violet|green|teal`, `ghost=…`, `gcolor=violet|blue|graphite|slate`.

### 9.6 «Усі рахунки» — банер ФОП
Над усім контентом (над «Рахунки у гривні»), відступи 16 по боках; той самий компонент і стилі, що на головній, але керується блоком «в інших розділах». Тап → тост, «×» згортає.

### 9.7 Валютна картка EUR (п'ята в каруселі фізособи, перед гостом)
- Вигляд **як жовта «Райфкарта»** (skin `yellow`): назва, номер `6759 •••• •••• 9866`, Visa праворуч + **бейдж «EUR»** біля назви (темний `#2B2D34`, жовтий текст, 11/16 Bold). Без логотипа Raiffeisen і плашок.
- Баланс `1 200,00 €` (знак валюти береться з картки, `cur: '€'`), шапка `#6B86A8`.
- **Свої квік-екшени** (Figma `QgYzNMISEXtElLcZLyVS9y` · `5742:119115`): «Переказати на картку», «Обміняти валюту», «Усі платежі» — двоколірні іконки на темному сквіркл 56. Набір перемикається при свайпі (`qa: 'fx'`).
- Транзакція: Westside Market, «12.02.26 Кафе та ресторани», −50,00 €, іконка ресторану на `#E9E1FC`.

### 9.8 Гост-продукт — передсхвалена кредитка «100 днів» (останній слайд фізособи)
- **Картка:** арт `card-100.png`, затемнений (shade), **без назви, номера, дати** — лише Visa (блок назви лишається невидимим у верстці, щоб Visa мала ті самі відступи 23/11, що й на інших картках). Тап по картці деталі **не відкриває** — тост «Оформлення кредитної картки «100 днів» — наступний крок».
- **Шапка:** підпис «Пільговий період до 100 днів», сума **200 000,00 ₴** (обидва білі, як на інших картках), жовта пілюля «Відкрити кредитну картку».
- **Під карткою:** квік-екшени, операції й звичайні банери сховані; замість них — **висока Hero-картка** «Пропозиція для вас»: картка `ghost-card-100.png` **136 px** (зменшено з 196, щоб не відволікала), пілюля «Схвалено для вас», тайтл 22/26 Bold «До 100 днів без відсотків», текст 14/20 «Користуйтесь коштами під 0% до 100 днів, якщо вноситимете мінімальний щомісячний платіж», кнопка-пілюля «Відкрити картку» (h40; біла на темному, темна на світлих), «×» ховає пропозицію.
- Стилі L1–L4 для вертикального Hero: L1 вертикальний градієнт t1→t2, L2 білий з плямою за карткою, L3 колір зверху → світло знизу, L4 контур і тінь, Темний — `c2 → c1` зі спотом за карткою.

### 9.9 Квік-екшени
Усі **56×56**, radius 12, іконка 28 (`.qa-dark`: `left/top 13px`), підписи 12/14 Medium, висота кнопки 108 (Figma Quick Actions Bar). Гривневі картки — «Переказ на картку», «Платіж за IBAN», «Поповнити мобільний», «Усі платежі»; валютна — набір `fx`.

### 9.10 Відкриті питання
- Ілюстрації RBUA в публічному репо (16 штук + 3D-рендери з Playground) — підтвердити, що можна.
- Деталка по тапу на банер і флоу відкриття гост-кредитки — наступні кроки.
- Фінальний вибір стилю банерів (L1–L4/Темний) для головної й інших розділів — за користувачем; токени тінтів t1/t2 треба затвердити в UDS Theme.

---

## 10. Прототип після банерів — що змінено (гілка `claude/gifted-edison-e55i9e`)

### 10.1 Картки на головній
- **Номер картки** у згорнутій картці — **18/24 Bold**, letter-spacing −0.1 (пробували 16 і 20).
- **EUR-картка** — жовта «Райфкарта» з бейджем «EUR» біля назви (`.cur-tag`: `#2B2D34`, жовтий текст, 11/16 Bold); квік-екшени `fx`.
- **Гост-картка «100 днів»** — арт `card-100.png` затемнений, без назви/номера/дати, лише Visa (блок назви `visibility:hidden`, щоб Visa мала ті самі відступи 23/11).
- **Зворот «Фішки»** (`backColor: '#F4323F'`): суцільний червоний → затемнення → **біла** магнітна смуга → CVV, дата, кнопка фліпу, попередження. Інші картки — як були.
- **Кредитка «100 днів»**: підпис «Використано • 12 750,00 з 50 000,00 ₴», під сумою **пілюля мінімального платежу** (UDS RB Mobile 3.6.0 Pill: Intent Default, Size Medium, State Default, Style Subtle, ліва іконка `card-credit` outlined): фон `rgba(170,171,174,.2)`, бордер `rgba(143,145,153,.32)`, текст білий 14/24, padding 4 8, radius 100 — «Мінімальний платіж • 1 250,00 ₴» (сума умовна). Поле `minPay` у даних картки.
- **Відстань між картками** — CSS-змінна `--card-gap` (типово 12), крок каруселі `STEP = 320 + gap`.
- **Картка позаду основної** (рахунок з кількома картками, `.ghost`) — ширина в змінній `--stack-w` (типово 300 з 320, по 10 з боків), центрується; повзунок «Ширина картки позаду» 200–320 у панелі.

### 10.2 Навбар і таб-бар
- **Навбар нагорі** прозорий — точно колір шапки картки. Скло (`color-mix(header 64%) + blur 24 + saturate 185%`) і тонка лінія з'являються лише після прокрутки (`.scrolled .navbg::before { opacity: 1 }`, .25s).
- **Ефект натискання** на скляних кнопках навбару (iOS): `scale(.86)` + легке висвітлення за .12s, пружинне повернення.
- **Таб-бар**: пункти за шириною вмісту (`flex: 1 1 auto`), вільне місце ділиться порівну → однакові проміжки між підписами (26 px на 390, 12 на iPhone SE, від країв 18).
- **Статус-бар**: живий годинник (`.clock`, формат H:MM, оновлення рівно на зміні хвилини) замість «4:20».

### 10.3 «Усі рахунки» (концепт `ZMDsooeM5BmhouAyHZXL4U` · `1489:92797`)
- Список будується з тих самих даних, що й карусель (`renderAll()`), для фізособи й ФОП. Групи за валютами й «Приховано: N» прибрані.
- Віджет рахунку: сума (24 Bold + копійки 20 + валюта 20 Regular), підпис «назва рахунку • UA67 *** 04519», праворуч «⋯» (`aa-more.svg`); рядки карток з міні-артом 44×28, назвою й `•••• 0451`; внизу «+ Нова картка до рахунку» (Action, `aa-add.svg`). Поточний рахунок обведено 2px Action.
- **Зірочка** (`aa-fav-on/off.svg`) — лише в рахунку з кількома картками. Заповнена = картка, показана на головній. Тап по порожній → вона стає основною (`makeMain` міняє поля картки й `extra`), рахунок переїжджає першим у карусель, екран закривається, головна відкривається на ній + тост «“Фішка” тепер перша на головній».
- Тап по рахунку/картці → перехід на неї на головній; гост-рядок «Тільки для вас» → слайд госту; «⋯», «Нова картка до рахунку», «Відкрити новий рахунок» → тост. ФОП-банер угорі лишився.

### 10.4 Чат Реї (Figma App 2026 `QgYzNMISEXtElLcZLyVS9y`: інтро `5629:263969`, чат `5658:106401`, набір `5658:106955`, «думаю» `5658:110234`)
- **Відкриття**: іконка ✦ у навбарі → повноекранна модалка **знизу вгору** (iOS full-screen cover / Android full-screen dialog). Закрити: «назад» (завжди на дашборд), свайп навбару вниз, Esc.
- **Інтро** «Рея тепер може більше!» (іконка `rea-stars.svg` 90, H3 24/28, текст 16/24 Secondary, кнопка «Відкрити чат» 48 radius 12 Accent) — **раз за завантаження сторінки** (без localStorage); у панелі «Чат Реї: показати інтро знову».
- **Чат**: при кожному вході очищається, Рея «думає» (іконка `rea-ai.svg` + мерехтливе «Зачекайте, я думаю…» Tertiary), потім привітання **стрімиться по 1–2 слова** з миготливим курсором.
- **Поле вводу** працює: поле radius 24, плейсхолдер «Напишіть ваше питання», праворуч при наборі з'являється кнопка 48 Accent зі стрілкою `rea-up.svg`; Enter теж надсилає. Бабл користувача — Accent, radius 24/24/4/24, бейдж «доставлено» `rea-check.svg`. «+» ліворуч — лише іконка.
- **Відповіді** шаблонні за ключовими словами (`REA_KB`): перевипуск, блокування, ліміти, PIN, курс/обмін, кешбек, кредитка «100 днів», ФОП, привітання, подяка; інакше — підказка тем. Відповіді посилаються лише на реальні кнопки прототипу.

### 10.5 Панель налаштувань (оновлено)
«Видима смуга» · **«Ширина картки позаду»** (200–320, типово 300) · **«Відстань між картками»** (4–40, типово 12, значення під повзунком) · «Чат Реї: показати інтро знову» · «Банери на головній» · «Банери в інших розділах» (кольори + стилі) · «Гост-продукт» (кольори + стилі).

### 10.6 Нові ассети
`rea-stars.svg`, `rea-add.svg`, `rea-up.svg`, `rea-check.svg`, `rea-ai.svg`, `pill-card-credit.svg`, `aa-more.svg`, `aa-fav-on.svg`, `aa-fav-off.svg`, `aa-add.svg`, `mini-raif-ua.png`.

### 10.7 Нові правила від користувача
19. Не повторювати неперевірене «виправлення»: якщо правка не дала видимого результату — робити рівно так, як описав користувач, по шарах.
20. Модальні розділи (чат) — знизу вгору; push справа — для кроків усередині розділу («Усі рахунки»).
21. Кнопка «назад» у чаті завжди веде на дашборд.

### 10.8 FAB-кнопка Реї (Expandable button, UDS RB Mobile 3.9.0 `xAgSlipV6sgX0QNk4LeIBF` · `40014867:23552`)
- **Перемикач у панелі «FAB-кнопка Реї»** (типово вимкнено). Увімкнено → над таб-баром FAB, а ✦ у навбарі ховається; вимкнено → усе як раніше (✦ у навбарі). URL: `?fab=1`.
- **Розташування:** 16 px над таб-баром і 16 px від правого краю (на телефоні з урахуванням safe area). Ховається, коли відкрито деталі картки.
- **Вигляд:** фон білий, бордер 2 px градієнтом Gradient point 1 `#7CD5F1` → point 2 `#6A4CAD`, radius 24/24/4/24, Elevation 3 (`0 2px 6px rgba(43,45,52,.15), 0 6px 20px rgba(43,45,52,.2)`), іконка `star-multiple-2` 32 (`fab-stars.svg`).
- **Стани:** Згорнута — 48×48; Розгорнута — ширина екрана − 32, текст Body 2 Medium 16/24 (padding 12/12/12/16 з бордером), плавне розгортання ширини/висоти .45s; **Авто** — розгортається через 1,2 с після появи, згортається через 6 с або щойно користувач почне прокрутку.
- **Текст** розгорнутої кнопки редагується в панелі (типово «Підкажу, як перевипустити картку чи змінити PIN»). **Бейдж** (Danger `#D62C2C`, «1») — перемикач; зникає після тапу.
- **Тап** — та сама логіка, що й у ✦: відкриває чат Реї (інтро раз за завантаження, далі привітання друкується заново).
- Налаштування FAB зберігаються в `localStorage` (`rbua-fab`).
- **Прокрутка з FAB:** головна й «Послуги» докручуються далі (`padding-bottom = таб-бар + 16 + висота FAB + 16`), тож останній віджет закінчується щонайменше на 16 px вище FAB — кнопка лежить на фоні, а не на віджеті. Для «Розгорнутої» резервується її повна висота, для «Згорнутої»/«Авто» — 48.

### 10.9 Взаємодії головної (оновлення)
- **Перетягування карток:** картка їде за пальцем/курсором (з 6 px руху по горизонталі; вертикальний рух лишається прокруткою), на краях — гумовий опір ×0.35. Відпускання: якщо зсув > 22% кроку або швидкий фліп (> 0.35 px/мс) — перехід на сусідню, інакше повернення. Під час перетягування **колір шапки плавно змішується** між кольорами поточної й сусідньої картки (`mixHex`), разом зі склом навбара (`--header`). Тап по картці, як і раніше, відкриває деталі.
- **Подвійний тап по балансу** (тач і миша, < 320 мс): сума зникає (blur + scale), на її місці пружинно з'являється прапор України (`aa-flag-ua.svg`, 52×39, radius 6); повторний подвійний тап повертає. Діє на всі картки до перезавантаження. Взяв SVG замість емодзі 🇺🇦, бо на Windows емодзі-прапори показуються як «UA».
- **Бейдж «Бізнес»** на аватарі — **Pill Small** (padding 0 4 1, 10/12 Medium). Medium пробували — завеликий для аватара 44, проміжного розміру в DS немає.
- **Пілюля мінімального платежу** при прихованому балансі: сума замінюється міні-прапором 16×12 («Мінімальний платіж • 🇺🇦»).
- **Гост-слот:** заголовок «Пропозиція для вас» над банером прибрано, банер має відступ 16 зверху.
- **FAB:** градієнтний бордер переливається — `conic-gradient(from var(--fab-a), #7CD5F1, #6A4CAD, #A592CF, #7CD5F1)`, кут анімується через `@property --fab-a` (4 с, по колу; вимикається при reduced motion).

### 10.10 «Усі рахунки» — групи за валютами (повернуто)
- Рахунки згруповані дропдаунами «Рахунки у гривні / у доларах США / у євро» (прапор 20×15, назва 16/20 Medium, шеврон `aa-hide.svg` повертається на 180° при згортанні). Група показується, лише якщо в ній є рахунки.
- Унизу «Приховано: N рахунків», коли є згорнуті групи. Стан згортання зберігається, поки відкрита сторінка.
- Крім рахунків з головної, тут є рахунки без картки (`AA_EXTRA`): «Поточний рахунок для виплат» 500,55 $ і «Депозитний рахунок» 3 000,00 € — тап → тост.
- Зірочка, «⋯», «Нова картка до рахунку», ФОП-банер — як у 10.3.
- **Sticky Container з кнопкою «Відкрити новий рахунок»:** прозорий, поки контент закінчується вище кнопки; щойно контент заходить під неї — **Translucent**: фон дашборду 80% + blur 24 + saturate 180% і лінія зверху. Точне значення токена `Light/Surface/Translucent` (UDS RB Theme 3.9.0) MCP не віддав — значення наближене, звірити з темою.


## 11. Navbar icons and Android platform

- **Navbar icons are white** on the coloured header (QR, bell, cards, ✦, and close/⋯ in card details). Glass pills are toned down to `rgba(255,255,255,.2)` so the white icons keep contrast.
- **Android version:** the same prototype opened with `?platform=android`. It uses the UDS RB Mobile 3.8.0 `Platform=Android` variants:
  - System / Status Bar: 32 px high, time on the left, cellular / Wi-Fi / battery icons on the right, no notch.
  - Navigation Bar: 56 px toolbar with plain 24 px icons and no glass pills.
  - Tab Bar: full width on a solid sticky surface (`#F8F6F2`), 50 px of tabs plus a 32 px gesture area with a 72×2 indicator.
    - The selected tab is `tint-primary`; there is no floating pill or sliding indicator.
  - The FAB and bottom paddings follow the new tab bar height.
  - On a real phone the mock gesture bar is hidden and the system safe area is used instead.

## 12. Control panel: platform and theme switchers

- **Платформа iOS / Android** and **Тема Світла / Темна** are toggled live in the control panel. They are written to the URL (`?platform=android`, `?theme=dark`), so any state can be shared as a link.
- **Dark theme:** UDS RB Theme 3.8.0, mode Dark.
  - Tokens:
    - Surfaces: Background `#2B2D34`, Baseline `#35373C`, Inverted `#EAEAEB`.
    - Tints: Primary `#F9F9F9`, Secondary `#D5D5D6`, Tertiary `#AAABAE`, Action `#FEE600`.
    - Surface/Info `#115F7B` with Tint/On Info `#BFE9F8`; Border `rgba(143,145,153,.24)`.
  - Card faces and offer banners keep their light artwork palette. Text on yellow surfaces stays `#2B2D34` (Tint / On Accent).
  - Monochrome icon assets are recoloured with CSS filters: dark glyphs become light, action glyphs become Tint / Action (yellow).
  - The iOS glass tab bar becomes dark glass; the Android tab bar uses the dark solid surface.
- **Dark theme, second pass:**
  - **Header backgrounds:** the per-product colour is pulled 30% towards Dark / Surface / Background `#2B2D34`, keeping its hue (60% merged with the sheet). This also applies while dragging between cards.
  - **Quick actions:** Surface / Accent `#FEE600` tiles with Tint / On Accent `#2B2D34` glyphs. The accent details of the glyphs become white. These are separate `*-dk.svg` assets, swapped with CSS `content: url()`.
  - **Dark squircles** («Ваш преміум», «Рахунок»): switch to the dark-mode Inverted surface `#EAEAEB` with a dark glyph.
  - **Raster tab icons** («Накопичення», «Raif+»): recoloured to the tab tint, including the selected state.
- **Card details:** the card is centred between the navbar and the sheet with equal 26 px gaps (`--top-open` 118 → 132).
- **Quick actions, dark theme:** the accent details of the glyphs use Tint / Accent On Inverted, whose Dark value is `#2B2D34`. No white remains on the yellow tiles.
- **Credit card, double tap:** the whole «Мінімальний платіж» pill is replaced by the mini UA flag (20×15). The pill background, border, icon and text are hidden.
- **Hidden balance (double tap), emoji version:** the balance, the sum in the min-payment pill and the last operation amount are replaced by 4 **native system emoji** (Apple on iOS, Noto/Segoe elsewhere): 28 px on the balance, 14 px in the pill and in the operation.
  - The Twemoji SVGs were dropped: they looked too large and foreign next to the system UI.
  - **Default set:** Смаколики 🍕🍔🍩🍦.
  - **Other sets in the panel:** Мавпочки, Секрет, Звірята, Настрій, Природа.
- **Dark theme, home sheet:** the sheet takes the widget colour, Surface / Baseline `#35373C`. Widgets on it step up to Surface / Foreground `#404248`.
- **Control panel:** scrolls when it is taller than the window.
- **Dark theme, category icons** (operation icons such as «Переказ на рахунок» and «Кафе та ресторани», plus the beige and blue squircles in card details and limits): these are DS Squircle · Infographic · Subtle swatches, and each has its own dark-mode value. Merchant brand logos keep their own colours.

  | Infographic swatch | Light | Dark |
  |---|---|---|
  | 01 | `#FEF384` | `#EECF4A` |
  | 02 | `#D2F1E5` | `#94E5C8` |
  | 03 | `#FFDBD2` | `#FFB69D` |
  | 04 | `#E9E1FC` | `#CEBFEE` |
  | 05 | `#FFE6A5` | `#FFC650` |
  | 06 | `#CDEEFA` | `#88E1FC` |
  | 07 | `#D9F5C8` | `#A6E985` |
  | 08 | `#FDDCDC` | `#FFB3B3` |
  | 09 | `#EEE8CD` | `#CECAB3` |
  | 10 | `#F3B575` | `#FFD3B1` |
- **Current accounts (Поточний рахунок):** no «Нова картка до рахунку» row in «Усі рахунки», because cards are not issued to current accounts.
- **Dark theme, card-details nav tiles** («Надіслати реквізити», «Деталі рахунку», «Виписка»): the glyph is Tint / Primary `#F9F9F9` and the accent is Tint / Action `#FEE600` instead of blue (`dt-*-dk.svg`).

## 13. Усі рахунки: drag & drop to reorder

- **How it works:** long-press an account (320 ms; it lifts with a haptic tick on Android), then drag it up or down.
  - Other accounts slide out of the way. The list auto-scrolls near its edges.
  - On release the card settles into its new slot.
- **Scope:** reordering works across the whole screen. On lift, the list switches to one flat list in home order («Порядок карток на головній»): currency headers, hidden accounts, card-less accounts and the ghost offer are left out. The card can then be dropped anywhere, for example a EUR account between UAH ones. After the drop the list returns to the currency groups.
- **Effect on home:** the new order is applied to the home carousel right away. The currently open card stays selected, and a toast confirms the change.
- **Gesture conflicts:** moving more than 8 px before the hold completes is treated as a scroll. A short tap still opens the account, and ★ / ⋯ / «Нова картка» keep working.

## 14. Account context menu (⋯) and «Приховати на головній»

- **Where:** ⋯ on every account in «Усі рахунки» and ⋯ in the card-details navbar open a native-style menu:
  - Копіювати IBAN: copies the full IBAN and shows a toast.
  - Реквізити рахунку: toast stub for now.
  - Виписка за рахунком: toast stub for now.
  - Приховати на головній / Показати на головній.
- **iOS menu:** pull-down menu on a translucent material, 22 px radius, 52 px rows with 17 px text and the icon on the right, hairline separators. It opens below the button (above it near the bottom) with a spring scale.
- **Android menu:** Material 3 menu on a solid surface, 4 px radius, elevation shadow, 48 px rows with a leading icon and 14 px text, no separators. It opens over the anchor.
- **Dark theme:** the iOS material turns dark; the Android menu uses Surface / Modal `#404248`.
- **Приховати на головній:** removes the account from the home carousel.
  - Not allowed for the last remaining account.
  - From card details, the details close first.
  - In «Усі рахунки» the account stays in its currency group at full opacity, with only a «Приховано на головній» label (eye-off icon) in DS Meaning / Info: `#118DB8` light, `#47C5E9` dark. It is not draggable.
  - Its ⋯ menu then shows **Показати на головній** with the open-eye icon. This puts the account back on home at its previous position, before the ghost offer.
- **Closing the menu:** tap outside, Esc, or scrolling the list.

## 15. Home: long press on a card copies its number

- **Gesture:** on home, with the carousel closed, hold the current card for 500 ms.
  - The card dims slightly while held, flashes on copy, and gives a haptic tick on Android.
  - It copies the full card number, e.g. `4149 6093 2718 0451`, and shows the toast «Номер картки скопійовано».
- **Current account:** copies the IBAN without spaces and shows «IBAN скопійовано».
- **Ghost offer:** nothing is copied.
- **Gesture conflicts:** moving more than 8 px cancels the hold, so swiping the cards still works. A short tap still opens card details. The iOS callout menu is suppressed.
- **Card details:** the existing «hold the number to copy» stays as is.

## 16. Tab bar: tap the active tab to scroll to top

- **Behaviour:** tapping «Головна» while on home, or «Послуги» while on services, smoothly scrolls that screen back to the top. This follows the usual iOS and Android convention.
- **Card details:** when details are open on home, the tap does nothing.
- **Other tabs:** switching between tabs works as before.

## 17. Home: no «Пропозиції для вас» header

- **What changed:** the section header «Пропозиції для вас» with «Показати всі» above the offer banners is removed for every card.
- **Spacing:** the banner carousel now follows the operations widget with the same 16 px gap as between other widgets.

## 18. English version (`?lang=en`)

- **How it works:** the same prototype opened with `?lang=en` is in English. In the control panel, **Мова UA / EN** switches between the two by reloading the page, and it combines with `?platform=android` and `?theme=dark`.
- **Implementation:** `prototypes/home-card/i18n-en.js` holds a dictionary of all UI strings plus patterns for dynamic text («“X” is hidden from home», «Hidden: N accounts», «Used • A of B», card aria-labels, …). A MutationObserver translates static and dynamically rendered text and the `aria-label` / `title` / `placeholder` / `alt` attributes.
  - Rea's answers are translated before they stream in.
  - Rea also understands English keywords (block, lost, reissue, PIN, limit, rate, cashback, credit, FOP, thanks, hello).
- **Naming:**
  - Райфкарта → Raifcard, Фішка → Fishka, «100 днів» → “100 Days”, ФОП → FOP.
  - Currency amounts keep the Ukrainian format (`8 412,50 ₴`).
  - Text baked into card images (e.g. “100 днів” on the card art) stays as is.
- **Checking:** an automated walk-through covers Home (all cards), scroll, details, menu, All accounts, Services, Profile, FOP and the Rea chat. It finds no Cyrillic text left in the DOM or in attributes.

## 19. Lighter dimming on card art

- **Front of Фішка and АТБ:** the black overlay is lighter, 30% instead of 45%. The number, name and date get a soft text shadow so white text stays readable.
- **Unchanged:** the ghost card keeps 45%, and card backs keep their own 60% dimming.
- **Fix:** the FAB ↔ navbar ✦ switch now uses a class (`.js-rea-nav`) instead of the Ukrainian `aria-label`. In the English version the label is translated, so the ✦ stayed visible together with the FAB. Now they are mutually exclusive in both languages.

## 20. Hidden balance also covers «Усі рахунки»

- **What hides:** double tap on the home balance now also hides every account balance in «Усі рахунки», using the same emoji set. This includes accounts without cards and accounts hidden from home.
- **What stays:** the “Тільки для вас” credit-limit offer stays visible, because it is a product term, not the client's money.
- **Restore:** a second double tap brings all amounts back.
- **Hidden balance, full scope:**
  - Hidden: home balance; the credit card label «Використано • A з B ₴», which keeps its word and shows emoji instead of the amounts; the min-payment sum; the last operation; all balances in «Усі рахунки».
  - Visible: card numbers, IBAN, product limits, exchange rates and utility bills in «Послуги».

## 21. Account backgrounds from DS Foundation (Beta)

Header backgrounds use DS Foundation → Semantic Background → Accent, Solid style. Light values come from Figma `FfSKs4PIDotdS1NCH9D8bb` node 8831:26161, dark values from node 8889:23674.

| Account | Token | Light | Dark |
|---|---|---|---|
| Райфкарта | Bg / Accent 3 | `#076B99` | `#71C8FF` |
| 100 днів | Bg / Accent 4 | `#464ED1` | `#A9B9FF` |
| Картка АТБ | Bg / Accent 2 | `#2C7257` | `#67D6AA` |
| Поточний рахунок | Bg / Accent 1 | `#9F422B` | `#FFA28A` |
| Райфкарта EUR | Bg / Accent 6 | `#616368` | `#C5BCB1` |
| Ghost «100 днів» | Bg / Accent 5 (was Accent Primary-Strong: the yellow Accent pill disappeared on the yellow header) | `#A42D6F` | `#FF98C8` |
| ФОП рахунок | Bg / Accent 5 | `#A42D6F` | `#FF98C8` |
| Бізнес картка | Bg / Accent 3 | `#076B99` | `#71C8FF` |

- **Light backgrounds** (luminance > 0.55) switch the header to dark content. That covers the ghost in both themes and every accent in the dark theme.
  - The balance and labels use `#2B2D34`, and the status bar and navbar icons turn dark.
  - The min-payment pill turns dark-on-light.
  - The yellow CTA pill becomes Mono (`#2B2D34`, white text).
- **Dark theme:** the previous 30% darkening is removed; each token uses its own DS dark value.
- **Swipe:** the colour blend between accounts works as before.

## 22. Min-payment pill = UDS RB Mobile 4.0.0 Pill (Intent Default · Style Subtle · Size Medium)

Spec source: Figma `p3YK7z6mIPbU19vCed4neu`, node 11872:438842.

- **Geometry:** 32 px tall, core padding 4/8 (the 1 px inside stroke is included), label padding 2/4, radius 999, icon 16.
- **Text:** Caption Regular 14/20, letter-spacing 0.2.

| Token | Light | Dark |
|---|---|---|
| Fill: Bg / Mono-Subtle | `#2B2D33` @ 10% | `#FFFFFF` @ 10% |
| Stroke: Border / Weak | `#2B2D33` @ 20% | `#FFFFFF` @ 30% |
| Text and icon: Fg / Default | `#2B2D33` | `#FFFFFF` @ 98% |

- **Which column applies:** on a dark account header the dark-mode values are used; on a light header (the ghost, and every accent in the dark theme) the light-mode values are used.
- **Activation / ghost pills** («Активувати картку» on АТБ, «Відкрити кредитну картку» on the ghost) use UDS 4.0 Pill · Intent Accent · Style Subtle · Size Medium.
  - Tokens: fill Bg / Accent Primary `#FEE600`; text and icon Fg / On Accent Primary `#2B2D33`; stroke Border / Weak (white @ 30% on a dark header, `#2B2D33` @ 20% on a light header).
  - Box: the same 32 px box as the min-payment pill (padding 4/8, label 2/4, Caption 14/20, icon 16).
  - The previous Mono override on the ghost is removed.

## 23. Prototype versions (v1 / v2 / v3)

Three versions are kept side by side. v1 is not changed any more.

| Version | File | Short link |
|---|---|---|
| v1 | `prototypes/home-card/index.html` | https://is.gd/myraif3_prototype |
| v2 | `prototypes/home-card/v2-app.html` (opened via the `v2.html` launcher) | https://is.gd/myraif3_v2 |
| v3 | `prototypes/home-card/v3-app.html` (via `v3.html`) | https://is.gd/myraif3_v3 |
| v4 | `prototypes/home-card/v4-app.html` (via `v4.html`) | https://is.gd/myraif3_v4 |

### v2 changes

**Cards and colours**

- **Card stack:** the back card (Райфкарта stack) is 278 px by default, and the gap between cards is 16 px. Both sliders remain in the panel.
- **Account colours** (DS Foundation, Solid):

  | Account | Token | Value |
  |---|---|---|
  | Райфкарта | Accent 3 | `#076B99` (corrected from Accent 1) |
  | 100 днів | Accent 6 | `#616368` |
  | Ghost | Accent 6 | `#616368` |
  | Райфкарта EUR | Accent 4 | `#464ED1` |
  | **New** Райфкарта USD (1 850,40 $) | Accent 2 | `#2C7257` |
  | Картка АТБ | Interactive-Strong | `#095255` |
  | Поточний рахунок | Interactive | `#007176` |

- **Dark theme headers:** the same colours, darkened 30% towards `#2B2D34`.
- **Current account art:** the folded corner is redrawn smaller and subtler (`card-current-blue-v2.png`).
- **Category squircle glyphs:** use Infographic NN/500.

  | Palette | Light | Dark |
  |---|---|---|
  | 09 (bank) | `#8F8574` | `#534E45` |
  | 04 (restaurant) | `#8B74CA` | `#583E93` |

**Banners**

- **Styles:** only L1 and «Темний» are left in the panel.
- **L1 gradient:** Accent *-Subtle on the left, fading towards white on the right.
- **Colours per placement:**

  | Placement | Colours |
  |---|---|
  | Home | FOP Accent 4 Subtle, credit Accent 5 Subtle, deposit Accent 2 Subtle |
  | «Усі рахунки» | Accent 3 / 4 / 2 / 1 / 5 Subtle |
  | Ghost | Accent 3 / 4 Subtle |

- **Dark theme:** banners use the dark Accent *-Subtle values fading into the widget surface. Their text turns light; the yellow pills keep dark text.
- **Ghost banner layout:** text on the left, card art on the right, full-width CTA below. It is about 200 px tall, so the CTA stays visible on a 375×667 phone. Its close button now matches the other banners.

### v3

v3 is v2 plus a «Швидкі дії · темна тема» switch in the panel. It only affects the dark theme.

| Option | Look |
|---|---|
| Жовті | Surface / Accent tiles, as in v2 |
| Тональні (default) | Neutral `#4A4C52` tile with the light-theme glyph: white with yellow details |
| Колір рахунку | Tile in the account's header colour, white glyph |
| Контур | Transparent tile, hairline border, white glyph |

The variant can also be set with `?qa=yellow|tonal|account|outline`.

### v4

v4 is v3 with **Чорні** quick actions in the dark theme as the default.

- **Tile:** DS Foundation dark Surface / Neutral / Background `#15161A`.
- **Glyph:** white with yellow details.
- **Why:** the tiles are darker than the sheet (`#35373C`) while widgets are lighter (`#404248`), so tiles and widgets no longer merge. The «Тональні» tiles (`#4A4C52`) sat too close to the widget surface.
- **Other variants:** still available in the panel.

### Snackbar (v2–v4)

- **Look:** a compact white pill centred at the top, sized to its text. It has radius 999, padding 10/20, a 22 px green check, Medium 15/20 text in `#2B2D33` and a soft shadow.
- **Dark theme:** it stays white.
- **Copy:** follows the guide: say what happened to what, e.g. «Номер картки скопійовано».

### Why the v2–v4 links go through a launcher

raw.githack caches branch URLs for a long time, so pushes showed up late, while commit URLs are always fresh. Because of that, `v2.html`, `v3.html` and `v4.html` are now small launcher pages:

1. The launcher asks the GitHub API for the head commit of the branch.
2. It redirects to `https://raw.githack.com/…/<sha>/prototypes/home-card/vN-app.html`, keeping `?query#hash`.
3. If the API is unavailable, it falls back to the branch URL.

The prototypes themselves live in `v2-app.html`, `v3-app.html` and `v4-app.html`.

### v2–v4 update

- **Райфкарта USD:** Interactive-Strong `#095255`.
- **Картка АТБ:** Accent 2 `#2C7257`.
- **New «100 днів Premium» credit card** (Raiffeisen Premium Banking), placed after «100 днів»:
  - background Accent 6, the same as the other credit cards;
  - art `card-100-premium.png`: the 100-days art recoloured to a grey band `#A8A19A`, a white «100 днів» pattern and a cream body `#EFEBE5`;
  - dark text and Visa.
- **Card shadow (v2–v4), made deeper** so light cards such as «100 днів Premium» separate from grey or light headers: `0 1px 2px rgba(20,21,26,.18), 0 10px 24px -4px rgba(20,21,26,.34)`. The current-account card uses the same depth as a `drop-shadow`.
- **Ghost banner caption:** at most 2 lines (CSS line-clamp). The new copy is «Ваш ліміт до 200 000 ₴ уже схвалено» (EN: “Your limit of up to ₴200,000 is approved”). The title already carries the 0% for 100 days.
- **Ghost banner size board:** `prototypes/home-card/ghost-banner-sizes.html` shows the scalable L / M / S sizes, each with 1 or 2 actions, in light and dark.

## 24. v2–v4: DS 2026 banners, card details colours, client segments

### Card details: coloured icons
In «Деталі картки» (all profiles), the rows from «Обслуговування пакету» to «Номер підтвердження оплат» now use the same pattern as the «Послуги» screen:
- a solid Infographic squircle (`sv-sq-*.svg`) with a white 16 px glyph (`dt-*-w.svg`);
- colours: premium → purple, Apple Pay → grey, lock → red, card settings → blue, PIN → orange, credit → green, add card → blue, suitcase → brown, office → green, notifications → orange, mobile → purple.

«Рахунок» and «Ліміти по рахунку» keep their own squircles.

### Home banners · DS 2026 (Figma `1680:47620`)
This is the new default home banner style, «DS 2026» in the panel. The old L1 and Темний styles stay available.

| Property | Value |
|---|---|
| Size | 130 px tall, padding 16/8/16/16, gap 12, radius 16 |
| Background | diagonal gradient from the banner's accent-subtle colour to white at 70% |
| Border | 1 px `#2B2D33` at 20% |
| Shadow | `0 2px 6px`, `0 1px 4px` at 15% and `0 0 1px` at 20% |
| Text | pill 24 px (14/20), title 16/24 Bold, caption 12/20 Fg / Weak |
| Art | 3D illustration, 88 px |

| Banner | Gradient token | Art | Appearance |
|---|---|---|---|
| ФОП | Accent 4-Subtle `#D4DCFF` | `bn3d-fop.png` | Neutral, yellow pill |
| Кредитка | Warning-Subtle `#FFD6A8` | `bn3d-credit.png` | Neutral, yellow pill |
| Депозит | Accent 2-Subtle `#B2EED2` | `bn3d-safe.png` | Surface Accent, black pill |

**Pill switch (panel → «Пілюля», `?pill=auto|y|k`):**
- **Як у Figma** follows each banner's Appearance.
- **Жовта** is Appearance Neutral (Intent Accent renders yellow).
- **Чорна** is Surface Accent on every banner (Intent Accent renders `#2B2D33` with white text).

In the dark theme the black pill becomes light.

### Ghost banner · DS 2026 (Figma `1697:126607`)
- **Layout:** black pill, title 18/28 Bold, caption 14/20 (max 2 lines), 3D card art 110 px on the right, full-width dark button 40 px (radius 12), same gradient, border and shadow as the banners.
- **Content:** comes from the ghost product itself (`gh` in `PROFILES`), so each ghost card has its own banner, CTA text, flow toast and «Усі рахунки» row.
- **Defaults:** the panel's ghost colour applies to the «100 днів» banner. The Райфкарта ghost has its own Accent 4-Subtle.

### Client segments (panel → «Клієнт», `?seg=std|nac|closed`)
These only change the personal profile. ФОП is unchanged.

- **NAC (New Active Customer):**
  - only the yellow Райфкарта, balance 0, quick actions;
  - «Завершіть налаштування (0/4)» (Figma `878:149787`): a horizontal rail of four 170×145 tiles (Apple Wallet, внесіть кошти, перша операція, поповніть мобільний) plus «Показати більше». Tapping a tile marks it done (green check, counter goes up);
  - empty transaction history (Figma `896:56137`): a 44 px mint circle with a dashed clock and «Тут будуть показані ваші нещодавні операції.»;
  - offer banners are hidden.
- **Закрив рахунки** (closed all accounts): two ghost products.
  - **Райфкарта:** yellow card with no number, «Власні кошти 0,00 ₴», a «Відкрити картку» pill and a ghost banner «Відкрийте Райфкарту».
  - **«100 днів»:** the pre-approved credit card with the updated ghost banner.

### New assets
- `bn3d-fop.png`, `bn3d-credit.png`, `bn3d-safe.png`, `gh3d-card100.png`: 3D illustrations exported from Figma.
- `nac-wallet.png`, `nac-topup.png`, `nac-first.png`, `nac-mobile.png`: setup-tile illustrations at 3×.
- `tx-empty.svg`: the empty-history icon.
- `dt-*-w.svg`: white card-details glyphs.

### Follow-up (review 1)
- **NAC:** the empty transaction history now sits above «Завершіть налаштування».
- **Closed accounts:** the yellow ghost card gets the same dimming as the ghost credit card (`shade`).
- **Bigger, animated 3D art:**
  - **Sizes:** banners 88 → 120 px, ghost banner 110 → 136 px; negative margins keep the banner at 130 px.
  - **How the art is split:** each PNG is cut into a base and the separate splash strokes. Splitting is by connected components of the alpha channel; the files are `ani-*-base.png` and `ani-*-d*.png`.
  - **Animation:** 3.2 s loop. The strokes burst with a bounce, staggered by 70 ms, from the side facing the object. The object does a small squash-and-hop.
  - **Safe:** the top coin is a separate layer clipped at the slot line. It drops into the slot and pops back out. The slot behind it was rebuilt (`ani-safe-base.png`).
  - **Reduced motion:** with `prefers-reduced-motion` the art stays still.
- **EUR Райфкарта background:** DS / RBI / Color / Secondary / Solid / Navy Blue / 45 (3-Strong). The value `#3C3DC1` was sampled from the token swatch; replace it with the exact hex if it differs.

### Follow-up (review 2)
- **NAC «Завершіть налаштування»:**
  - **Carousel:** works with touch (native scroll with snap) and with a mouse (drag, then snap to the nearest tile).
  - **Tiles:** informational only, not tappable. Title top-left, new 3D illustration (96 px) bottom-right: Apple Wallet, внесіть кошти, перша операція, поповніть мобільний. The splash strokes bounce, like on the banners.
  - **«Показати більше»:** a tile with a yellow 48 px arrow button, the label and the caption «Усі кроки налаштування». It is the only tappable tile.
- **Yellow card face:** one raster `card-raif-yellow.png`, from the supplied PNG, replaces the CSS yellow plus `card-graphic.svg` everywhere: home, details, currency cards and the ghost card. The ghost dimming now covers the whole face evenly. `mini-raif-ua.png` was regenerated from the same art.
- **Райфкарта ghost banner:** the new 3D card illustration (`gh3d-raif.png`) with bouncing strokes.

### Follow-up (review 3)

- **Райфкарта ghost art:** `gh3d-raif.png` and its animation layers were re-cut from the source art at the same visual size as the credit-card art (content about 246 px wide on a 264 px canvas), so both ghost banners match.
- **«Завершіть налаштування» carousel:**
  - **Swipe:** the rail is now a transform track, like the banner and utilities carousels. It follows the finger or cursor, rubber-bands at the edges and snaps to the nearest stop. A short flick still moves one page.
  - **Stops:** each tile's left edge, with the last stop clamped so the final tile ends at the right gutter. That gives 4 stops for 4 tiles plus «Показати більше».
  - **Page indicator:** under the rail, in the same style as the banner dots: 6 px dots, with a 16 px pill for the active one.
- **Card page indicator:** hidden when the dashboard has only one card (NAC).
- **Distinct motion per illustration** (the loops use different durations, so tiles never move in sync):

  | Illustration | Base motion | Stroke motion |
  |---|---|---|
  | ФОП | Hop | Splash |
  | 100 днів | Hop | Splash |
  | Credit banner | Rocking | Strokes drawing out |
  | Safe | — | Coin drops into the slot |
  | Apple Wallet | Wiggle | Strokes blink in turn |
  | Внесіть кошти | Heartbeat pulse | Strokes radiate out |
  | Перша операція | Pendulum swing | Strokes wave |
  | Поповніть мобільний | Phone-ring buzz | Strokes flash |
  | Райфкарта ghost | Slow levitation | Strokes twinkle |

### Follow-up (review 4): «Завершіть налаштування», variant B2

- **Progress:** under the subtitle sits DS 4.0 Beta «Stepper Bar v2 / Progress» (Amount=4, Gap=Default), with the counter «N з 4» to its right. «(0/4)» was removed from the title.
  - Segments are 4 px high with an 8 px gap and full radius.
  - Inactive segments use `DS/Color/Bg/Mono-Subtle` (#2B2D33 at 10 %).
  - Done segments use State=Accent, which is `DS/Color/Bg/Interactive` (#007176).
- **Step cards:** horizontal, 262 × 84. The animated art (68 px) is on the left; the title and a short caption are on the right. The captions are placeholder copy until approved.
  - Apple Wallet uses the new stacked-cards art.
  - «Показати більше» is the same size as the step cards (262 × 84): a 48 px yellow arrow button in the 68 px art zone, plus the title and the caption «Усі кроки налаштування».
- **Done steps:** a done card moves to the end of the rail, just before «Показати більше». Its art fades and stops animating, and the caption is replaced by «✓ Виконано» in the stepper colour. Undone steps always come first. Reordering animates with FLIP.
- **Prototype panel:** «Кроки налаштування NAC (виконані)» has four toggles. Turning one on switches to NAC, marks the step done and scrolls the rail to that card. The state persists in localStorage and in `?done=wallet,topup,…`.

### Follow-up (review 5)

- **Усі рахунки banner:** the default style is now DS 2026 (`fig`), the same banner as on home: FOP 3D art, pill and the Accent 4-Subtle colour. The storage keys were bumped, so old saved L1 or blue choices do not override it.
- **Підтримка widget:** «Написати в чат» was removed. Three actions remain: Служба підтримки, Поширені запитання, Мапа банкоматів.
- **Icons on DS 4.0 «Avatar» (Contents=Icon)** in card details, Послуги (tiles, list cells, utilities) and Підтримка:
  - **Shape and size:** a circle. Extra Small is 32 px with a 16 px glyph; Small (Підтримка) is 44 px with a 20 px glyph.
  - **Tokens:** DS Foundation Beta `Bg/Info`, `Bg/Success`, `Bg/Warning`, `Bg/Error`, `Bg/Mono` (each with its `-Subtle` pair) and `Surface/Accent/Primary`. The dark theme uses the «Accent Dark / Inverted» mode values.
  - **Old colour → appearance:** purple → Info; green and lime → Success; orange and brown → Warning; red → Danger; blue, grey and dark → Default (DS has no blue appearance); yellow → Accent.
  - **Panel «Іконки»:** Solid (token background, inverted glyph) or Subtle (`-Subtle` background, glyph in the base token). The choice persists and is also available as `?av=subtle`.

### Follow-up (review 6)

- **Icon squircles → DS 4.0 «Squircle», Shape = Rounded** (UDS RB Mobile 4.0.0 Beta): Small 32 / icon 16, Large 44 / icon 20, in card details, services, profile and the support widget.
  Allowed appearances only: Default, Accent 1–6, Danger, Info, Success, Warning, Interactive (no deprecated Infographic 01/05/07/10).
  Tokens from DS Foundation (Beta): `Bg/<Appearance>` + `Fg/On <Appearance>` (Solid), `Bg/<Appearance>-Subtle` + `Fg/On <Appearance>-Subtle` (Subtle); light = «Neutral», dark = «Accent Dark».
  Card details: Рахунок — Default; Обслуговування пакету — Accent 4; Apple Pay — Accent 1; Заблокувати — Danger; Перевипустити — Accent 3; PIN — Interactive;
  Додаткова картка — Accent 5; Заява на зарплату — Accent 6 (no colour repeats inside a block). Panel «Іконки (DS 4.0 Squircle)»: Solid / Subtle (Interactive has no Subtle — stays Solid).
- **All accounts · ghost product (variant B)**: account-shaped card on the offer-banner gradient (yellow → white), 3D animated card art, «Кредитний ліміт уже схвалено», action row «Відкрити кредитну картку ›». No «Тільки для вас» ribbon.
