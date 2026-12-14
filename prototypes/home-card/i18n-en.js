// English localisation for the prototype: index.html?lang=en
// Translates static and dynamically rendered Ukrainian UI text (text nodes + aria-label / title / placeholder / alt).
(function () {
  if (new URLSearchParams(location.search).get('lang') !== 'en') return;
  document.documentElement.lang = 'en';
  document.documentElement.classList.add('lang-en');

  const EN = {
    // Products & names
    'Райфкарта': 'Raifcard', 'Фішка': 'Fishka', '100 днів': '100 Days', 'Картка АТБ': 'ATB Card', 'Поточний рахунок': 'Current account',
    'Поточний рахунок для виплат': 'Payout current account', 'Депозитний рахунок': 'Deposit account', 'Бізнес картка': 'Business card',
    'ФОП рахунок': 'FOP account', 'ФОП': 'FOP', 'Бізнес': 'Business', 'Шевченко Тарас': 'Taras Shevchenko',
    'Шевченко Тарас Григорович': 'Taras Hryhorovych Shevchenko', 'ФОП Шевченко Тарас': 'FOP Taras Shevchenko',
    'ФОП Шевченко Тарас Григорович': 'FOP Taras Hryhorovych Shevchenko', 'ФОП Шевченко Т. Г.': 'FOP Shevchenko T. H.',
    'Нова пошта': 'Nova Poshta', 'Кредитна картка «100 днів»': '“100 Days” credit card',
    // Home: balance, navbar, tabs
    'Власні кошти': 'Own funds', 'Залишок на рахунку': 'Account balance', 'Пільговий період до 100 днів': 'Grace period up to 100 days',
    'Баланс приховано': 'Balance hidden', 'Мінімальний платіж •': 'Minimum payment •', 'Активувати картку': 'Activate card',
    'Відкрити кредитну картку': 'Open credit card', 'Асистент': 'Assistant', 'Асистент Рея': 'Rea assistant', 'QR-код': 'QR code',
    'Сповіщення': 'Notifications', 'Усі рахунки': 'All accounts', 'Профіль': 'Profile', 'Головна': 'Home', 'Кредити': 'Loans',
    'Накопичення': 'Savings', 'Послуги': 'Services', 'Основна навігація': 'Main navigation',
    // Quick actions (label lines are separate text nodes around <br>)
    'Переказ': 'Transfer', 'на картку': 'to card', 'Платіж': 'Pay', 'за IBAN': 'by IBAN', 'Поповнити': 'Top up', 'мобільний': 'mobile',
    'Усі': 'All', 'Платежі': 'Payments', 'платежі': 'payments', 'Переказати': 'Transfer', 'Обміняти': 'Exchange', 'валюту': 'currency',
    // Operations widget
    'Всі операції': 'All transactions', 'Доставка їжі': 'Food delivery', 'Спорттовари': 'Sporting goods', 'Таксі': 'Taxi',
    'Переказ на рахунок': 'Transfer to account', 'Поповнення': 'Top-up', 'Кафе та ресторани': 'Cafés and restaurants',
    // Banners
    'Підвищений кешбек': 'Higher cashback', 'Відкрити ФОП-рахунок': 'Open a FOP account', 'Отримайте до 400 ₴ кешбеку': 'Get up to ₴400 cashback',
    'Закрити пропозицію': 'Close offer', 'Приховати пропозицію': 'Hide offer', 'Пропозицію приховано': 'Offer hidden',
    'Новинка': 'New', 'Депозит до 15% річних': 'Deposit up to 15% p.a.', 'До 100 днів без %': 'Up to 100 days at 0%',
    'До 100 днів без відсотків': 'Up to 100 days interest-free', 'Оформіть онлайн за 5 хвилин': 'Apply online in 5 minutes',
    'Відкривається за хвилину': 'Opens in a minute', 'Схвалено для вас': 'Approved for you', 'Відкрити картку': 'Open card',
    'Користуйтесь коштами під 0% до 100 днів, якщо вноситимете мінімальний щомісячний платіж': 'Use funds at 0% for up to 100 days when you make the minimum monthly payment',
    'Поточний ліміт': 'Current limit', 'Поточний ліміт 50 000 ₴': 'Current limit ₴50,000', 'Змінити кредитний ліміт': 'Change credit limit',
    'з новою кредиткою': 'with a new credit card', '0% до 100 днів': '0% for up to 100 days',
    // Widgets
    'Курс обміну валют': 'Exchange rates', 'Графік USD': 'USD chart', 'Графік EUR': 'EUR chart', 'Підтримка': 'Support',
    'Написати в чат': 'Chat with us', 'Служба': 'Support', 'підтримки': 'line', 'Поширені': 'FAQ', 'запитання': '',
    'Мапа банкоматів': 'ATM map', 'Ліміти по рахунках': 'Account limits', 'Ліміти по рахунку': 'Account limits',
    'Встановлені законодавством України': 'Set by Ukrainian law',
    // Card details
    'Закрити деталі картки': 'Close card details', 'Більше дій': 'More actions', 'Надіслати': 'Send', 'реквізити': 'details',
    'Деталі': 'Account', 'рахунку': 'details', 'Виписка': 'Account', 'за рахунком': 'statement', 'Рахунок': 'Account',
    'Скопіювати IBAN': 'Copy IBAN', 'Обслуговування пакету': 'Package service', 'Налаштувати Apple Pay': 'Set up Apple Pay',
    'Картку не підключено': 'Card not added', 'Заблокувати картку': 'Block card', 'Ви завжди зможете її розблокувати': 'You can always unblock it',
    'Перевипустити картку': 'Reissue card', 'Налаштувати PIN': 'Set PIN', 'Додаткова картка до рахунку': 'Additional card for the account',
    'Тарифи та умови': 'Fees and terms', 'SMS-інформування': 'SMS notifications', 'Номер підтвердження оплат': 'Payment confirmation number',
    'Перекази за номером телефону': 'Transfers by phone number', 'Отримувати зарплату на цей рахунок': 'Receive salary to this account',
    'Заява на зарплату': 'Salary application', 'Показати CVV-код': 'Show CVV', 'Не розголошуйте CVV-код': 'Do not share the CVV',
    'іншим особам': 'with anyone', 'Повернутися до номера картки': 'Back to card number', 'Утримуйте, щоб скопіювати': 'Hold to copy',
    'Кредитний ліміт': 'Credit limit', 'Доступний кредитний ліміт': 'Available credit limit',
    // Toasts
    'IBAN скопійовано': 'IBAN copied', 'Номер картки скопійовано': 'Card number copied', 'Розділ ще не зібрано в прототипі': 'This section is not in the prototype yet',
    'На головній має лишитися хоча б один рахунок': 'At least one account must stay on home',
    'Порядок рахунків оновлено — так вони йдуть на головній': 'Account order updated — this is how they appear on home',
    'Відкриття нового рахунку — наступний крок': 'Opening a new account — next step', 'Нова картка до рахунку — наступний крок': 'New card for the account — next step',
    'Рахунок без картки — наступний крок': 'Account without a card — next step', 'Рахунок приховано на головній — поверніть через ⋯': 'Account is hidden from home — bring it back via ⋯',
    'Додавання адреси — наступний крок прототипу': 'Adding an address — next prototype step', 'Оформлення кредитної картки «100 днів» — наступний крок': 'Applying for the “100 Days” credit card — next step',
    'Інтро Реї покажеться при наступному відкритті': 'Rea intro will show next time',
    // All accounts
    'Назад': 'Back', 'Рахунки у гривні': 'Accounts in hryvnia', 'Рахунки у доларах США': 'Accounts in US dollars', 'Рахунки у євро': 'Accounts in euro',
    'Нова картка до рахунку': 'New card for the account', 'Відкрити новий рахунок': 'Open a new account', 'Тільки для вас': 'Just for you',
    'Відкрийте кредитну картку': 'Open a credit card', 'Кредитний ліміт уже схвалено': 'Credit limit already approved', '«100 днів» · до 100 днів без %': '“100 Days” · up to 100 days interest-free', 'Відкриття онлайн за кілька хвилин': 'Open online in a few minutes', '(DS 4.0 Squircle)': '(DS 4.0 Squircle)', '«100 днів» · пільговий період до 100 днів': '“100 Days” · grace period up to 100 days',
    'Дії з рахунком': 'Account actions', 'Показувати на головній': 'Show on home', 'Показується на головній': 'Shown on home',
    'Приховано на головній': 'Hidden from home', 'Порядок карток на головній': 'Card order on home',
    // Context menu
    'Копіювати IBAN': 'Copy IBAN', 'Реквізити рахунку': 'Account details', 'Виписка за рахунком': 'Account statement',
    'Приховати на головній': 'Hide from home', 'Показати на головній': 'Show on home',
    // Services
    'Пошук': 'Search', 'Платежі ': 'Payments', 'Поповнити мобільний': 'Top up mobile', 'Поповнюйте мобільний': 'Top up your phone',
    'Міжнародні платежі': 'International payments', 'Комунальні послуги': 'Utilities', 'Показати всі': 'Show all', 'Сплатити': 'Pay',
    'Батьки': 'Parents', 'Мій дім': 'My home', 'вул. Нижній Вал, буд. 22, кв. 12': '22 Nyzhnii Val St, apt 12', 'просп. Берестейський, 47, кв. 88': '47 Beresteiskyi Ave, apt 88',
    '4 рахунки · найближчий до 20 жовтня': '4 bills · next due Oct 20', '3 рахунки · найближчий до 25 жовтня': '3 bills · next due Oct 25',
    'Додайте адресу — рахунки': 'Add an address — we’ll find', 'ми знайдемо самі': 'the bills ourselves', 'Додати адресу': 'Add address',
    'Валютні послуги': 'Currency services', 'Замовити': 'Order', 'Валютний': 'Currency', 'депозит': 'deposit', 'Додаткові послуги': 'More services',
    'Страхування': 'Insurance', 'Медицина, авто, захист від шахраїв': 'Health, car, fraud protection', 'Комісії та послуги банку': 'Bank fees and services',
    'Оплата комісій і послуг': 'Pay fees and services', 'Благодійність': 'Charity', 'Донати на благодійність': 'Donate to charity',
    'Доставка відправлень': 'Parcel delivery',
    // Profile
    'Закрити профіль': 'Close profile', 'Фото профілю': 'Profile photo', 'Змінити фото': 'Change photo', 'Перемкнути профіль': 'Switch profile',
    'Управляйте своїм бізнес рахунком': 'Manage your business account', 'Особисті дані': 'Personal data', 'Переглядайте і редагуйте': 'View and edit',
    'Ваш преміум': 'Your premium', 'Привілеї пакету, персональний менеджер': 'Package perks, personal manager', 'Запросіть друзів': 'Invite friends',
    'Сервіси': 'Services', 'Довідки та виписки': 'Certificates and statements', 'За рахунком, кредитом чи депозитом': 'For an account, loan or deposit',
    'Відкритий банкінг': 'Open banking', 'Доступ до рахунків і платежів': 'Access to accounts and payments', 'Налаштування': 'Settings',
    'Налаштування застосунку': 'App settings', 'Змінити мову, вибрати тему': 'Change language, choose theme', 'Приватність і безпека': 'Privacy and security',
    'Змінити пароль, вхід за біометрією, налаштування доступів': 'Change password, biometric login, access settings', 'Вийти із застосунку': 'Log out',
    'Особисті рахунки': 'Personal accounts', 'Фізична особа · особисті рахунки': 'Individual · personal accounts', 'Особистий рахунок · UAH': 'Personal account · UAH',
    'Поточний рахунок · UAH': 'Current account · UAH', 'Ви в особистому профілі': 'You are in your personal profile', 'Ви в профілі ФОП Шевченко Т. Г.': 'You are in the FOP Shevchenko T. H. profile',
    // Rea chat
    'Підтримка MyRaif': 'MyRaif Support', 'Рея тепер може більше!': 'Rea can do more now!', 'Відкрити чат': 'Open chat',
    'Рея використовує штучний інтелект і може переглядати ваші операції, щоб відповідати на запитання. Відкриваючи чат, ви погоджуєтеся на це.':
      'Rea uses artificial intelligence and may review your transactions to answer questions. By opening the chat you agree to this.',
    'Напишіть ваше питання': 'Type your question', 'Ваше питання': 'Your question', 'Додати файл': 'Add file', 'Доставлено': 'Delivered',
    'Зачекайте, я думаю…': 'One moment, I’m thinking…', 'Підкажу, як перевипустити картку чи змінити PIN': 'I can help you reissue a card or change your PIN',
    'Вітаю! Мене звати Рея. Я - віртуальна помічниця Райффайзен Банку Україна. Будь ласка, напишіть Ваше запитання. З радістю допоможу.':
      'Hello! My name is Rea, the virtual assistant of Raiffeisen Bank Ukraine. Please type your question — I’ll be happy to help.',
    'Перевипустити картку можна прямо в застосунку:\n1. На головній натисніть на потрібну картку.\n2. У деталях оберіть «Перевипустити картку».\n3. Підтвердьте адресу або відділення для отримання.\nНова картка буде готова за 5–7 робочих днів, старою можна користуватися до її отримання.':
      'You can reissue a card right in the app:\n1. On Home, tap the card.\n2. In the details, choose “Reissue card”.\n3. Confirm the address or branch for pickup.\nThe new card will be ready in 5–7 business days; you can keep using the old one until then.',
    'Якщо картку втрачено або вкрадено, заблокуйте її одразу: натисніть на картку на головній → «Заблокувати картку». Розблокувати її можна там само, якщо знайдете. Після блокування раджу перевипустити картку.':
      'If your card is lost or stolen, block it right away: tap the card on Home → “Block card”. You can unblock it in the same place if you find it. After blocking, I recommend reissuing the card.',
    'Ліміти на перекази й зняття готівки встановлені законодавством України. Переглянути їх можна на головній у віджеті «Ліміти по рахунках».':
      'Transfer and cash withdrawal limits are set by Ukrainian law. You can see them on Home in the “Account limits” widget.',
    'Змінити PIN-код можна в деталях картки: натисніть на картку на головній → «Налаштувати PIN». Новий PIN діятиме одразу.':
      'You can change your PIN in the card details: tap the card on Home → “Set PIN”. The new PIN works immediately.',
    'Актуальні курси купівлі й продажу видно на головній у віджеті «Курс обміну валют». Обміняти валюту можна на валютній картці кнопкою «Обміняти валюту».':
      'Current buy and sell rates are on Home in the “Exchange rates” widget. You can exchange currency from a currency card with the “Exchange currency” button.',
    'Кешбек нараховується за покупки в категоріях Raif+. Активні пропозиції дивіться у розділі «Raif+» на нижній панелі.':
      'Cashback is credited for purchases in Raif+ categories. See active offers in the “Raif+” tab at the bottom.',
    'Для вас уже схвалено кредитну картку «100 днів» з лімітом 200 000 ₴ і пільговим періодом до 100 днів. Щоб відкрити її, на головній перегорніть картки до останньої та натисніть «Відкрити кредитну картку».':
      'A “100 Days” credit card with a ₴200,000 limit and a grace period of up to 100 days is already approved for you. To open it, swipe to the last card on Home and tap “Open credit card”.',
    'Відкрити ФОП-рахунок можна онлайн за кілька хвилин. Зараз діє пропозиція з підвищеним кешбеком до 400 ₴ — знайдете її в банері «Пропозиції для вас».':
      'You can open a FOP account online in a few minutes. There is a higher-cashback offer of up to ₴400 right now — you’ll find it in the offers banner on Home.',
    'Завжди рада допомогти! Якщо будуть ще запитання — пишіть.': 'Always happy to help! Write if you have more questions.',
    'Добрий день! Чим можу допомогти? Наприклад, підкажу, як перевипустити картку, змінити PIN чи подивитися ліміти.':
      'Good afternoon! How can I help? For example, I can explain how to reissue a card, change your PIN or check limits.',
    'Дякую за запитання! Я ще вчуся відповідати на таке. Спробуйте запитати про перевипуск картки, PIN, ліміти, курс валют або кешбек — або я з’єднаю вас з оператором.':
      'Thanks for your question! I’m still learning to answer this. Try asking about card reissue, PIN, limits, exchange rates or cashback — or I can connect you to an operator.',
    // Control panel
    'Налаштування прототипу': 'Prototype settings', 'Платформа': 'Platform', 'Тема': 'Theme', 'Світла': 'Light', 'Темна': 'Dark',
    'Видима смуга': 'Visible strip', 'Прихований баланс (подвійний тап)': 'Hidden balance (double tap)', 'FAB-кнопка Реї': 'Rea FAB button',
    'FAB-кнопка': 'FAB button', 'Згорнута': 'Collapsed', 'Розгорнута': 'Expanded', 'Авто': 'Auto', 'Бейдж': 'Badge',
    'Текст розгорнутої кнопки': 'Expanded button text', 'Ширина картки позаду': 'Back card width', 'Відстань між картками': 'Gap between cards',
    'Чат Реї: показати інтро знову': 'Rea chat: show intro again', 'Банери на головній': 'Banners on Home', 'Банери в інших розділах': 'Banners in other sections',
    // v2+: DS 2026 offer banners, client segments (NAC, closed all accounts), onboarding checklist
    'До 100 днів без % з новою кредиткою': 'Up to 100 days at 0% with a new credit card', 'Безкоштовно': 'Free',
    'Відкрийте Райфкарту': 'Open a Raifcard', 'Оформлення онлайн за кілька хвилин': 'Apply online in a few minutes',
    'Відкриття Райфкарти — наступний крок': 'Opening a Raifcard — next step', 'Дебетова картка · обслуговування 0 ₴': 'Debit card · ₴0 maintenance',
    'Завершіть налаштування': 'Finish setting up', 'Виконайте кілька простих кроків, аби скористатися усіма можливостями MyRaif.': 'Complete a few simple steps to use everything MyRaif offers.',
    'Додайте картку в Apple\u00a0Wallet': 'Add your card to Apple Wallet', 'Додайте картку в Apple Wallet': 'Add your card to Apple Wallet',
    'Внесіть кошти на рахунок': 'Add money to your account', 'Зробіть першу операцію': 'Make your first transaction', 'Поповніть мобільний': 'Top up your mobile',
    'Показати більше': 'Show more', 'Іконки': 'Icons', 'Платіть телефоном на касі': 'Pay by phone at the till', 'З картки будь-якого банку': 'From any bank card', 'Оплатіть покупку карткою': 'Pay for a purchase by card', 'Без комісії, за секунди': 'No fee, in seconds', 'Виконано': 'Done', 'Кроки налаштування NAC': 'NAC setup steps', '(виконані)': '(done)', 'Внести кошти': 'Add money', 'Перша операція': 'First payment', 'Мобільний': 'Mobile', 'Усі кроки налаштування': 'All setup steps', 'Тут будуть показані ваші нещодавні операції.': 'Your recent transactions will appear here.',
    'Крок виконано': 'Step done', 'Налаштування завершено': 'Setup complete', 'Усі кроки налаштування — наступний крок прототипу': 'All setup steps — next prototype step',
    'Клієнт': 'Client', '(особистий профіль)': '(personal profile)', 'Звичайний': 'Regular', 'Закрив рахунки': 'Closed accounts',
    'Новий клієнт (NAC)': 'New client (NAC)', 'Клієнт закрив усі рахунки': 'Client closed all accounts', 'Звичайний клієнт': 'Regular client',
    'Пілюля': 'Pill', 'Як у Figma': 'As in Figma', 'Жовта': 'Yellow', 'Чорна': 'Black', '(«100 днів»; колір — для кредитки)': '(“100 Days”; colour applies to the credit card)',
    'Neutral → жовта, Surface Accent → чорна (депозит, гост)': 'Neutral → yellow, Surface Accent → black (deposit, ghost)',
    'Appearance: Neutral — Intent Accent': 'Appearance: Neutral — Intent Accent', 'Appearance: Surface Accent — усі банери': 'Appearance: Surface Accent — all banners',
    'Гост-продукт': 'Ghost product', '(Усі рахунки)': '(All accounts)', '(«100 днів», останній слайд)': '(“100 Days”, last slide)',
    'Світла пастель': 'Light pastel', 'Темний': 'Dark', 'Темний градієнт': 'Dark gradient', 'Сланцевий': 'Slate', 'Фіолетовий': 'Violet',
    'Зелений': 'Green', 'Бірюзовий': 'Teal', 'Синій': 'Blue', 'Графітовий': 'Graphite', 'Кольоровий контур': 'Coloured outline',
    'Колір до ілюстрації': 'Colour behind illustration', 'Пляма за ілюстрацією': 'Blob behind illustration', 'Мова': 'Language',
    'Свайп або точки — гортати картки. Тап по картці — відкрити; у «Райфкарти» до рахунку є ще «Фішка». Аватар — профіль і перемикання на ФОП. «CVV» — перевернути. Утримуйте картку на головній або номер у деталях — скопіювати. Esc — назад.':
      'Swipe or dots — browse cards. Tap a card — open it; the Raifcard account also has a Fishka card. Avatar — profile and switching to FOP. “CVV” — flip. Hold a card on Home or the number in details — copy. Esc — back.',
    'Головна — картка в кишені': 'Home — card in your pocket',
    '100 днів Premium': '100 Days Premium', 'Електроніка': 'Electronics',
    'Ваш ліміт до 200 000 ₴ уже схвалено': 'Your limit of up to ₴200,000 is approved',
    'Покупки онлайн': 'Online shopping', 'Швидкі дії · темна тема': 'Quick actions · dark theme', 'Чорні': 'Black', 'Чорна плитка #15161A, білий значок (v4)': 'Black tile #15161A, white glyph (v4)', 'Жовті': 'Yellow', 'Тональні': 'Tonal', 'Колір рахунку': 'Account colour', 'Контур': 'Outline',
    'Surface / Accent — як у v2': 'Surface / Accent — as in v2', 'Нейтральна плитка + жовті деталі (рекомендую)': 'Neutral tile + yellow details (recommended)', 'Плитка в кольорі рахунку': 'Tile in the account colour', 'Прозора плитка з тонким контуром': 'Transparent tile with a hairline border', 'Використано': 'Used', 'Оплатити': 'Pay', 'США': 'USA', 'ЄС': 'EU', 'Бізнес-профіль': 'Business profile'
  };
  const PAT = [
    [/^(\d) з (\d)$/, (m) => m[1] + ' of ' + m[2]],
    [/^«(.+)» приховано на головній$/, (m) => '“' + t1(m[1]) + '” is hidden from home'],
    [/^«(.+)» знову на головній$/, (m) => '“' + t1(m[1]) + '” is back on home'],
    [/^«(.+)» тепер перша на головній$/, (m) => '“' + t1(m[1]) + '” is now first on home'],
    [/^Реквізити рахунку «(.+)» — наступний крок$/, (m) => 'Account details for “' + t1(m[1]) + '” — next step'],
    [/^Виписка за рахунком «(.+)» — наступний крок$/, (m) => 'Statement for “' + t1(m[1]) + '” — next step'],
    [/^Приховано: (\d+) (рахунок|рахунки|рахунків)$/, (m) => 'Hidden: ' + m[1] + ' account' + (m[1] === '1' ? '' : 's')],
    [/^Використано • (.+) з (.+)$/, (m) => 'Used • ' + m[1] + ' of ' + m[2]],
    [/^Оплата комуналки: (.+)$/, (m) => 'Utility payment: ' + t1(m[1])],
    [/^(.+), картка закінчується на (\d+)$/, (m) => t1(m[1]) + ', card ending in ' + m[2]],
    [/^Активувати картку, закінчується на (\d+)$/, (m) => 'Activate card ending in ' + m[1]],
    [/^Картку •• ?(\d+) активовано$/, (m) => 'Card •• ' + m[1] + ' activated'],
    [/^(.+?) ([\d\s]+,\d\d) гривень$/, (m) => t1(m[1]) + ' ₴' + m[2]],
    [/^(.+?) ([\d\s]+,\d\d) євро$/, (m) => t1(m[1]) + ' €' + m[2]],
    [/^(\d\d\.\d\d\.\d\d) (.+)$/, (m) => m[1] + ' ' + t1(m[2])],
    [/^(.+) (EUR|USD)$/, (m) => t1(m[1]) + ' ' + m[2]],
    [/^Рахунки у (.+)$/, (m) => 'Accounts in ' + m[1]],
    [/^(.+) — наступний крок$/, (m) => t1(m[1]) + ' — next step']
  ];
  const CYR = /[А-Яа-яІіЇїЄєҐґ]/;
  function t1(s) {
    if (!CYR.test(s)) return s;
    if (EN[s] !== undefined) return EN[s];
    for (const [re, fn] of PAT) { const m = s.match(re); if (m) return fn(m); }
    // Compound captions: «Name • IBAN», «A · B»
    for (const sep of [' • ', ' · ']) if (s.includes(sep)) return s.split(sep).map(t1).join(sep);
    return s;
  }
  function tr(s) {
    if (!s || !CYR.test(s)) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    const out = t1(core);
    return out === core ? s : lead + out + trail;
  }
  window.trEN = tr;
  const ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  function walk(root) {
    if (root.nodeType === 3) { const v = tr(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType !== 1 || root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
    for (const a of ATTRS) { const v = root.getAttribute(a); if (v && CYR.test(v)) { const t = tr(v); if (t !== v) root.setAttribute(a, t); } }   // only when changed, or the observer loops
    for (let c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function start() {
    document.title = tr(document.title);
    walk(document.body);
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === 'characterData') walk(m.target);
        else if (m.type === 'attributes') walk(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
