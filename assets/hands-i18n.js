/* Aidford landing texts. English, Ukrainian and French are offered to visitors.
   Russian stays in the dictionary but is not listed in the switcher and is never
   picked automatically; it opens only with ?lang=ru. Every language must keep the
   same shape: hands-smoke.cjs compares them. */
window.AIDFORD_I18N = {

en: {
  title: "Aidford — hands for your AI",
  description: "Aidford connects the AI you already use to your computer, phone, home and tasks.",
  navAria: "Sections", navLive: "Scenarios", navDev: "For developers", navTogether: "All together", navPrice: "Pricing",
  langAria: "Language",
  ctaTry: "Install from Google Play", ctaTryShort: "Google Play",
  ctaAvailability: "Internal test · invited accounts only",
  ctaWindows: "Windows V33 preview (ZIP)",
  ctaWindowsAvailability: "Phone QR sign-in · direct Google sign-in not configured · unsigned · manual updates",
  eyebrow: "For people who already use ChatGPT, Claude or Gemini",
  h1a: "Your AI can think.", h1b: "Aidford gives it hands.",
  subLong: "ChatGPT answers when you ask. Aidford gets things done on your computer, on your phone, and at home on its own, and messages you when it’s done.",
  subShort: "ChatGPT answers when asked. Aidford acts on its own and tells you when done.",
  inputHint: "Say it or type it…", flowPhone: "Phone",
  nowDemo: "Now in the demo", demoTag: "demo scenario",
  demoNote: "This is a demonstration: some of these chains are still in development.",
  trustAria: "Why it is safe",
  pause: "Pause", play: "Play",
  carDoc: "Deck · slide 4", carUpdated: "updated", carTitle: "Prices for 2027",
  carRows: [["Basic", "€1,200", "€1,350"], ["Team", "€2,900", "€3,200"], ["Support per month", "€400", "€450"]],
  callTitle: "Call with the contractor", callSub: "24 min · recorded on your device", callTranscript: "Transcript",
  callState: ["done", "in progress", "waiting"],
  callLines: ["“…I’ll send you the estimate by Friday”", "“…I’ll check the delivery dates and call back”", "“…send me the contract for review”"],
  noteTitle: "Pizza dough", noteTag: "mini app", noteTimer: "Proofing timer", tagNew: "new",
  noteCells: [["Dough balls", "4"], ["Ball weight", "280 g"], ["Flour", "648 g"], ["Water", "454 g"]],
  log: ["Scanning the home network", "Found an inverter, Modbus protocol", "Reading: charge 64%, grid on, 1.2 kW", "Outage schedule: today 18–22", "Charge lasts 3 h 10 min of 4 h", "Waiting for the owner’s answer", "Charging to 100% started"],
  mo: {
    booked: "The mechanic confirmed: Saturday, 10:00",
    idle: "One message at 08:00 — only what needs your attention",
    src: [["Calendar", "Meeting at 11:00"], ["Outages", "18:00–22:00"], ["Car", "Service in 400 km", "Service: Saturday, 10:00"], ["Tasks", "2 waiting for your yes"]]
  },
  chains: [
    {
      label: "Driving", head: "You are driving. The laptop at home is already fixing the deck.",
      title: "ASSISTANT", ctx: "09:41 · driving", world: "Laptop at home", node: "Laptop",
      bub: [
        { t: "In the client deck, change the prices to the new ones and send me the PDF" },
        { t: "Opening the file on the laptop at home" },
        { t: "Prices replaced. I kept the previous version" },
        { t: "Client-deck-v2.pdf", sub: "PDF · 2.4 MB · from the laptop" }
      ],
      pills: ["Waiting", "Got the task", "Working", "Working", "Done"],
      rows: ["Found the file “Client deck”", "Replaced three prices on slide 4", "Saved the previous version next to it", "Built the PDF and sent it to the phone"],
      caps: ["You said it by voice while driving", "The AI opened the file on the laptop at home", "It fixed it and kept a copy", "The PDF is already on your phone"],
      flow: ["", "voice", "command", "edits", "file"]
    },
    {
      label: "Call", head: "You hung up — the to-dos are already in your inbox.",
      title: "INBOX", ctx: "11:24 · after the call", world: "Call recording", node: "Recording",
      bub: [
        { t: "Call ended · 24 min" },
        { t: "I went through the call. Three to-dos for you:" },
        { t: "Send the estimate by Friday", tag: "Inbox · due Fri" },
        { t: "Check delivery dates and call back", tag: "Inbox" },
        { t: "Send the contract for review", tag: "Inbox" }
      ],
      pills: ["Waiting", "Transcribing", "Analyzing", "Analyzing", "Done"],
      rows: ["Recording saved on your device", "Transcribed the call: 3,200 words", "Found three promises and one deadline", "Created three cards in the inbox"],
      caps: ["You hung up", "The recording is transcribed", "Agreements found", "The cards are in your inbox"],
      flow: ["", "recording", "text", "to-dos", "cards"]
    },
    {
      label: "Note", head: "A note became an app and improved itself on request.",
      title: "NOTES", ctx: "14:02 · idea", world: "Your system", node: "System",
      bub: [
        { t: "Pizza tonight", sub: "flour 650, water 70%, 4 balls", tag: "Note" },
        { t: "I turned the note into a dough calculator" },
        { t: "Add a proofing timer" },
        { t: "Wrote the task, built it and tested it. The timer is already in the app" }
      ],
      pills: ["Waiting", "Reading the note", "Building", "Improving", "Done"],
      rows: ["Note → structure → tool", "The request became a task with criteria", "Autopilot built and tested it", "The app updated on all your devices"],
      caps: ["You jotted down a thought", "The note became a mini app", "You asked for an improvement", "The feature appeared by itself"],
      flow: ["", "note", "tool", "task", "update"]
    },
    {
      label: "Home & power", head: "The AI found the inverter itself and got the house ready for a power cut.",
      title: "HOME", ctx: "14:05", world: "Home network", node: "Inverter",
      bub: [],
      pills: ["Not connected", "Connected", "Checking", "Waiting for your yes", "Ready by 18:00"],
      rows: ["Found the inverter and connected it by itself", "Checked the charge against the outage schedule", "Not enough charge — it asked you", "Started charging after your yes"],
      caps: ["The AI found the inverter itself", "It checked the outage schedule", "It asked for permission", "The house is ready for the power cut"],
      flow: ["", "discovery", "data", "question", "command"]
    },
    {
      label: "Writes first", head: "At 08:00 the assistant writes first and books the car in with the mechanic.",
      title: "ASSISTANT", ctx: "08:00 · Telegram", world: "How it knows", node: "Sources",
      bub: [
        { t: "You did not ask anything" },
        { t: "Good morning. Three things for today:" },
        { t: "Power will be cut 18:00–22:00", sub: "Meeting at 11:00 · car service due in 400 km" },
        { t: "Your mechanic has a free slot on Saturday at 10:00. Book it?", btn: "Book it", done: "You said yes" },
        { t: "Booked: Saturday, 10:00. The mechanic confirmed, the event is in your calendar" }
      ],
      pills: ["Night", "08:00", "Gathering", "Waiting for your yes", "Booked"],
      rows: ["Wrote by itself, without a request", "Gathered what matters from four sources", "Found a free slot at the mechanic", "Messaged the mechanic and got a confirmation"],
      caps: ["It wrote first", "It gathered what matters overnight", "It offered to book the mechanic", "It booked after your yes"],
      flow: ["", "summary", "sources", "question", "booking"]
    }
  ],
  trust: [
    ["Your AI", "ChatGPT, Claude, Gemini or a local model. No new AI subscription to buy."],
    ["Your devices", "Files, home and memory stay with you. Aidford only connects them."],
    ["Your yes", "Send, delete, switch on — only after you confirm."]
  ],
  devTitle: "A free alternative to Claude Code and a board where tasks get themselves done",
  tagFree: "free",
  codeDesc: "An agent in the terminal on your computer: reads the project, writes code, runs tests. Runs on the AI you already have.",
  projTag: "autopilot and control",
  projDesc: "You write what you need. Autopilot shapes the task, does it, tests it and brings it to you for review.",
  dev1: ["Your AI: ChatGPT, Claude, Gemini or a local model", "Code and keys stay on your computer", "Takes a card from the board and brings it to review"],
  dev2: ["Autopilot: the queue moves while you are busy", "Control: plan and result only after your yes", "Every step is in the feed, any of them can be stopped"],
  togTitle: "All together: you said it while driving — by evening your home can do it",
  togDesc: "One sentence starts the whole chain: voice, board, Aidford Code and home. You step in twice — to approve the plan and to accept the result.",
  asstCaps: "ASSISTANT", listening: "Listening…",
  boardTitle: "Aidford Projects · Home", cardShort: "Floor heating", cardTitle: "Floor heating during outages",
  critTitle: "Acceptance criteria", termWhere: "laptop at home",
  stage: {
    st: ["new", "shaped", "in progress", "in review", "accepted"],
    ap: ["Autopilot on", "Autopilot took the card", "Waiting for your yes: plan", "Autopilot is working", "Waiting for your yes: review", "Done"],
    cols: ["Inbox", "Shaping", "In progress", "In review", "Done"],
    ghosts: ["Fuel report", "Proofing timer"],
    crit: ["Turn the floor heating off during an outage", "A message in Telegram", "Restore everything when power is back"],
    term: ["Card “Floor heating during outages” · plan approved", "Reading the house rules and the inverter adapter", "Tests: 14 of 14. Sent for review", "Accepted by the owner. The rule is on"],
    say: "When the power goes out, turn the floor heating off by itself and send me a message",
    plan: { t: "I shaped the task: three acceptance criteria. Approve the plan?", btn: "Approve", done: "Plan approved" },
    accept: { t: "Done and tested: 14 tests. Accept?", btn: "Accept", done: "Accepted" },
    caps: ["You said it while driving", "The card appeared on the board", "Task shaped: three criteria", "You approved the plan", "Code wrote and tested it", "You accepted the result", "Power went out — it worked"],
    ctxHome: "18:00 · home", ctxTask: "task", ctxCar: "09:40 · driving"
  },
  priceTitle: "Pay for the connection, not for another brain",
  priceDesc: "Your ChatGPT, Claude or Gemini subscription stays yours. Aidford connects your AI to your devices, files and memory.",
  perMonth: "per month",
  freeDesc: "One computer. Local tools and memory. Aidford Code. Can be self-hosted.",
  ctaStart: "Start free", tagPlanned: "planned",
  personalDesc: "Up to 5 devices. Remote access — from the car and from your phone. Sync and automations.",
  notSold: "Not on sale yet. The price is preliminary.",
  endTitle: "Start with one computer",
  endDesc: "Connect your AI and ask it to do something while you are away.",
  ctaAgain: "Watch the scenarios again", docs: "Docs",
  h: {
    theme: "Toggle theme", hello: "Good afternoon!", ask: "How can I help?",
    talk: "Talk", scan: "Scanner", add: "Add", quick: "Quick access",
    tasks: "Tasks", garage: "Garage", home: "Home", money: "Finance", know: "Knowledge", apps: "Apps",
    working: "Assistant is running", chat: "Chat with the Assistant", msg: "Message...",
    navAria: "Navigation", navHome: "Home", navDev: "Devices", navMore: "More"
  },
  d: {
    back: "Back", title: "HOME", netOn: "Grid on", netOff: "Grid off", asst: "Assistant",
    yes: "Yes, charge it", no: "No, thanks",
    inverter: "Inverter", isNew: "new", load: "Load", runtime: "Runtime", powerToday: "Power today",
    floor: "Floor heating", light: "Lighting", boiler: "Boiler",
    locked: "locked", closed: "Closed", gate: "Garage door", still: "no motion for 2 hours",
    off: "Off", floorOn: "on · target 24°", offRule: "off by rule", offPlain: "off",
    lightsOf: " of 8", rooms: "living room, kitchen", allOff: "all off", heated: "heated", waitGrid: "waiting for the grid",
    sc: {
      warn: { title: "Power cut today", sub: "The battery may not last", left: "3 h 10 min", load: "1.2 kW", invPill: "On grid", invSub: "Lasts 3 h 10 min, but the outage is 4 hours", outVal: "18:00 – 22:00", outPill: "in 3 h 55 min" },
      calm: { title: "All quiet at home", sub: "6 devices · updated just now", left: "5 h 20 min", load: "0.9 kW", invSub: "Running on grid, battery in reserve", outVal: "No outages", outPill: "today" },
      found: { title: "New device found", sub: "The Assistant connected the inverter itself", invPill: "Connected", invSub: "Found on the home network. Data is read directly", outPill: "on schedule" },
      ask: { title: "Your answer is needed", sub: "The Assistant suggests charging the battery", say: "Power will be cut at 18:00, and the battery lasts 3 h 10 min. Charge to 100% by 17:30?" },
      charged: { title: "The house is ready for the outage", sub: "Charging started after your yes", left: "5 h 20 min", invPill: "Charged", invSub: "100% by 17:30. Enough for the whole outage", say: "Charging. It will be 100% by 17:30." },
      outage: { title: "Power is out", sub: "The house runs on battery", left: "until 22:40", load: "0.5 kW", invPill: "On battery", invSub: "Load reduced: floor heating and boiler are off", outPill: "now", say: "Power is out. I turned the floor heating off. The battery lasts until 22:40." }
    }
  }
},

uk: {
  title: "Aidford — руки для вашого ШІ",
  description: "Aidford підключає ШІ, яким ви вже користуєтеся, до вашого комп’ютера, телефона, дому й завдань.",
  navAria: "Розділи", navLive: "Сценарії", navDev: "Розробникам", navTogether: "Усе разом", navPrice: "Ціна",
  langAria: "Мова",
  ctaTry: "Встановити з Google Play", ctaTryShort: "Google Play",
  ctaAvailability: "Внутрішнє тестування · лише для запрошених облікових записів",
  ctaWindows: "Windows V33 (ZIP), тестова версія",
  ctaWindowsAvailability: "Вхід через QR із телефона · прямий вхід через Google ще не налаштовано · без підпису · ручне оновлення",
  eyebrow: "Для тих, хто вже користується ChatGPT, Claude або Gemini",
  h1a: "Ваш ШІ вміє думати.", h1b: "Aidford дає йому руки.",
  subLong: "ChatGPT відповідає, коли ви його запитуєте. Aidford сам виконує справи на вашому комп’ютері, телефоні й удома та пише вам, коли все готово.",
  subShort: "ChatGPT відповідає на запит. Aidford діє сам і пише, коли готово.",
  inputHint: "Скажіть або напишіть…", flowPhone: "Телефон",
  nowDemo: "Зараз у демо", demoTag: "демо-сценарій",
  demoNote: "Це демонстрація: частина ланцюжків ще в розробці.",
  trustAria: "Чому це безпечно",
  pause: "Пауза", play: "Дивитися",
  carDoc: "Презентація · слайд 4", carUpdated: "оновлено", carTitle: "Ціни на 2027 рік",
  carRows: [["Базовий", "1 200 €", "1 350 €"], ["Команда", "2 900 €", "3 200 €"], ["Підтримка на місяць", "400 €", "450 €"]],
  callTitle: "Дзвінок із підрядником", callSub: "24 хв · запис на вашому пристрої", callTranscript: "Розшифровка",
  callState: ["готово", "триває", "чекає"],
  callLines: ["«…кошторис надішлю вам до п’ятниці»", "«…терміни доставки уточню й передзвоню»", "«…договір надішліть мені на перевірку»"],
  noteTitle: "Тісто для піци", noteTag: "мінізастосунок", noteTimer: "Таймер вистоювання", tagNew: "нове",
  noteCells: [["Кульки", "4 шт"], ["Вага кульки", "280 г"], ["Борошно", "648 г"], ["Вода", "454 г"]],
  log: ["Сканую домашню мережу", "Знайшов інвертор, протокол Modbus", "Читаю: заряд 64 %, мережа є, 1,2 кВт", "Графік відключень: сьогодні 18–22", "Заряду вистачить на 3 год 10 хв із 4 год", "Чекаю відповіді власника", "Заряджання до 100 % увімкнено"],
  mo: {
    booked: "Механік підтвердив: субота, 10:00",
    idle: "Одне повідомлення о 08:00 — лише те, що потребує вашої уваги",
    src: [["Календар", "Зустріч об 11:00"], ["Відключення", "18:00–22:00"], ["Машина", "До ТО 400 км", "ТО: субота, 10:00"], ["Завдання", "2 чекають вашого «так»"]]
  },
  chains: [
    {
      label: "За кермом", head: "Ви за кермом. Ноутбук удома вже править презентацію.",
      title: "АСИСТЕНТ", ctx: "09:41 · за кермом", world: "Ноутбук удома", node: "Ноутбук",
      bub: [
        { t: "У презентації для клієнта заміни ціни на нові й надішли мені PDF" },
        { t: "Відкриваю файл на ноутбуці вдома" },
        { t: "Ціни замінив. Попередню версію зберіг" },
        { t: "Презентація-v2.pdf", sub: "PDF · 2,4 МБ · з ноутбука" }
      ],
      pills: ["Чекає", "Отримав завдання", "Працює", "Працює", "Готово"],
      rows: ["Знайшов файл «Презентація для клієнта»", "Замінив три ціни на слайді 4", "Зберіг попередню версію поруч", "Зібрав PDF і надіслав на телефон"],
      caps: ["Сказали голосом за кермом", "ШІ відкрив файл на ноутбуці вдома", "Виправив і зберіг копію", "PDF уже в телефоні"],
      flow: ["", "голос", "команда", "правки", "файл"]
    },
    {
      label: "Дзвінок", head: "Поклали слухавку — справи вже у вхідних.",
      title: "ВХІДНІ", ctx: "11:24 · після дзвінка", world: "Запис дзвінка", node: "Запис",
      bub: [
        { t: "Дзвінок завершено · 24 хв" },
        { t: "Розібрав розмову. Три справи для вас:" },
        { t: "Надіслати кошторис до п’ятниці", tag: "Вхідні · термін пт" },
        { t: "Уточнити терміни доставки й передзвонити", tag: "Вхідні" },
        { t: "Надіслати договір на перевірку", tag: "Вхідні" }
      ],
      pills: ["Чекає", "Розшифровка", "Розбір", "Розбір", "Готово"],
      rows: ["Запис збережено на вашому пристрої", "Розшифрував розмову: 3 200 слів", "Знайшов три обіцянки й один термін", "Створив три картки у вхідних"],
      caps: ["Поклали слухавку", "Запис розшифровано", "Знайдено домовленості", "Картки лежать у вхідних"],
      flow: ["", "запис", "текст", "справи", "картки"]
    },
    {
      label: "Нотатка", head: "Нотатка стала застосунком і допрацювала себе на прохання.",
      title: "НОТАТКИ", ctx: "14:02 · ідея", world: "Ваша система", node: "Система",
      bub: [
        { t: "Піца на вечір", sub: "борошно 650, вода 70 %, 4 кульки", tag: "Нотатка" },
        { t: "Зробив із нотатки калькулятор тіста" },
        { t: "Додай таймер вистоювання" },
        { t: "Оформив завдання, зробив і перевірив. Таймер уже в застосунку" }
      ],
      pills: ["Чекає", "Читає нотатку", "Збирає", "Допрацьовує", "Готово"],
      rows: ["Нотатка → структура → інструмент", "Прохання стало завданням із критеріями", "Автопілот зібрав і перевірив", "Застосунок оновився на всіх пристроях"],
      caps: ["Записали думку", "Нотатка стала мінізастосунком", "Попросили допрацювати", "Функція з’явилася сама"],
      flow: ["", "нотатка", "інструмент", "завдання", "оновлення"]
    },
    {
      label: "Дім і світло", head: "ШІ сам знайшов інвертор і підготував дім до відключення.",
      title: "ДІМ", ctx: "14:05", world: "Домашня мережа", node: "Інвертор",
      bub: [],
      pills: ["Не підключено", "Підключено", "Перевірка", "Чекає вашого «так»", "Готовий до 18:00"],
      rows: ["Сам знайшов інвертор і підключив його", "Звірив заряд із графіком відключень", "Заряду не вистачить — запитав вас", "Увімкнув заряджання після вашого «так»"],
      caps: ["ШІ сам знайшов інвертор", "Звірив із графіком відключень", "Запитав дозвіл", "Дім готовий до відключення"],
      flow: ["", "пошук", "дані", "запитання", "команда"]
    },
    {
      label: "Пише сам", head: "О 08:00 асистент пише першим і сам записує машину до механіка.",
      title: "АСИСТЕНТ", ctx: "08:00 · Telegram", world: "Звідки він це знає", node: "Джерела",
      bub: [
        { t: "Ви нічого не питали" },
        { t: "Доброго ранку. Три речі на сьогодні:" },
        { t: "Світло вимкнуть 18:00–22:00", sub: "Зустріч об 11:00 · до ТО машини 400 км" },
        { t: "У вашого автомеханіка вільно в суботу о 10:00. Записати?", btn: "Запиши", done: "Ви відповіли «так»" },
        { t: "Записав: субота, 10:00. Механік підтвердив, подія в календарі" }
      ],
      pills: ["Ніч", "08:00", "Збирає", "Чекає вашого «так»", "Записано"],
      rows: ["Написав сам, без запиту", "Зібрав важливе з чотирьох джерел", "Знайшов вільний час у механіка", "Написав механіку й отримав підтвердження"],
      caps: ["Написав першим", "Зібрав важливе за ніч", "Запропонував запис до механіка", "Записав після вашого «так»"],
      flow: ["", "зведення", "джерела", "запитання", "запис"]
    }
  ],
  trust: [
    ["Ваш ШІ", "ChatGPT, Claude, Gemini або локальна модель. Нову підписку на ШІ купувати не треба."],
    ["Ваші пристрої", "Файли, дім і пам’ять залишаються у вас. Aidford лише з’єднує."],
    ["Ваше «так»", "Надіслати, видалити, увімкнути — лише після вашого підтвердження."]
  ],
  devTitle: "Безкоштовний аналог Claude Code і дошка, де завдання виконують себе самі",
  tagFree: "безкоштовно",
  codeDesc: "Агент у терміналі на вашому комп’ютері: читає проєкт, пише код, запускає тести. Працює на ШІ, який у вас уже є.",
  projTag: "автопілот і контроль",
  projDesc: "Ви пишете, що потрібно. Автопілот уточнює завдання, робить, перевіряє та приносить на приймання.",
  dev1: ["Ваш ШІ: ChatGPT, Claude, Gemini або локальна модель", "Код і ключі залишаються на вашому комп’ютері", "Бере картку з дошки й доводить до перевірки"],
  dev2: ["Автопілот: черга рухається, поки ви зайняті", "Контроль: план і результат — лише після вашого «так»", "Кожен крок видно у стрічці, будь-який можна зупинити"],
  togTitle: "Усе разом: сказали за кермом — до вечора дім це вміє",
  togDesc: "Одна фраза запускає весь ланцюжок: голос, дошка, Aidford Code і дім. Ви втручаєтеся двічі — затвердити план і прийняти результат.",
  asstCaps: "АСИСТЕНТ", listening: "Слухаю…",
  boardTitle: "Aidford Projects · Дім", cardShort: "Тепла підлога", cardTitle: "Тепла підлога під час відключення",
  critTitle: "Критерії приймання", termWhere: "ноутбук удома",
  stage: {
    st: ["нова", "уточнена", "в роботі", "на прийманні", "прийнята"],
    ap: ["Автопілот увімкнено", "Автопілот узяв картку", "Чекає вашого «так»: план", "Автопілот працює", "Чекає вашого «так»: приймання", "Готово"],
    cols: ["Вхідні", "Шейпінг", "В роботі", "На перевірці", "Готово"],
    ghosts: ["Звіт про пальне", "Таймер вистоювання"],
    crit: ["Вимкнути теплу підлогу під час відключення", "Повідомлення в Telegram", "Повернути як було, коли світло дадуть"],
    term: ["Картка «Тепла підлога під час відключення» · план затверджено", "Читаю правила дому й адаптер інвертора", "Тести: 14 із 14. Надіслав на приймання", "Прийнято власником. Правило увімкнено"],
    say: "Коли вимикають світло, хай тепла підлога вимикається сама, а мені надходить повідомлення",
    plan: { t: "Уточнив завдання: три критерії приймання. Затвердити план?", btn: "Затвердити", done: "План затверджено" },
    accept: { t: "Зроблено й перевірено: 14 тестів. Прийняти?", btn: "Прийняти", done: "Прийнято" },
    caps: ["Сказали за кермом", "Картка з’явилася на дошці", "Завдання уточнено: три критерії", "Ви затвердили план", "Code написав і перевірив", "Ви прийняли результат", "Світло вимкнули — спрацювало"],
    ctxHome: "18:00 · дім", ctxTask: "завдання", ctxCar: "09:40 · за кермом"
  },
  priceTitle: "Платіть за підключення, а не за ще один мозок",
  priceDesc: "Підписка на ChatGPT, Claude або Gemini залишається вашою. Aidford з’єднує ваш ШІ з вашими пристроями, файлами та пам’яттю.",
  perMonth: "на місяць",
  freeDesc: "Один комп’ютер. Локальні інструменти й пам’ять. Aidford Code. Можна розгорнути в себе.",
  ctaStart: "Почати безкоштовно", tagPlanned: "планується",
  personalDesc: "До 5 пристроїв. Віддалене підключення — з машини та з телефона. Синхронізація й автоматизації.",
  notSold: "Поки не продається. Ціна попередня.",
  endTitle: "Почніть з одного комп’ютера",
  endDesc: "Підключіть свій ШІ й попросіть його зробити щось, поки вас немає поруч.",
  ctaAgain: "Ще раз переглянути сценарії", docs: "Документація",
  h: {
    theme: "Перемкнути тему", hello: "Добрий день!", ask: "Чим допомогти?",
    talk: "Говорити", scan: "Сканер", add: "Додати", quick: "Швидкий доступ",
    tasks: "Завдання", garage: "Гараж", home: "Дім", money: "Фінанси", know: "Знання", apps: "Програми",
    working: "Асистент працює", chat: "Чат з Асистентом", msg: "Повідомлення...",
    navAria: "Навігація", navHome: "Головна", navDev: "Пристрої", navMore: "Ще"
  },
  d: {
    back: "Назад", title: "ДІМ", netOn: "Мережа є", netOff: "Мережі немає", asst: "Асистент",
    yes: "Так, заряди", no: "Не треба",
    inverter: "Інвертор", isNew: "нове", load: "Навантаження", runtime: "Запас ходу", powerToday: "Світло сьогодні",
    floor: "Тепла підлога", light: "Освітлення", boiler: "Бойлер",
    locked: "під замком", closed: "Зачинені", gate: "Ворота гаража", still: "без руху 2 години",
    off: "Вимк", floorOn: "увімкнено · ціль 24°", offRule: "вимкнено правилом", offPlain: "вимкнено",
    lightsOf: " з 8", rooms: "вітальня, кухня", allOff: "усе вимкнено", heated: "нагрітий", waitGrid: "чекає мережу",
    sc: {
      warn: { title: "Сьогодні вимкнуть світло", sub: "Батареї може не вистачити", left: "3 год 10 хв", load: "1,2 кВт", invPill: "Від мережі", invSub: "Вистачить на 3 год 10 хв, а відключення — 4 год", outVal: "18:00 – 22:00", outPill: "через 3 год 55 хв" },
      calm: { title: "Удома все спокійно", sub: "6 пристроїв · оновлено щойно", left: "5 год 20 хв", load: "0,9 кВт", invSub: "Працює від мережі, батарея в резерві", outVal: "Без відключень", outPill: "сьогодні" },
      found: { title: "Знайдено новий пристрій", sub: "Асистент сам підключив інвертор", invPill: "Підключено", invSub: "Знайдено в домашній мережі. Дані читаються напряму", outPill: "за графіком" },
      ask: { title: "Потрібна ваша відповідь", sub: "Асистент пропонує зарядити батарею", say: "Світло вимкнуть о 18:00, а батареї вистачить на 3 год 10 хв. Зарядити до 100 % до 17:30?" },
      charged: { title: "Дім готовий до відключення", sub: "Заряджання увімкнено після вашого «так»", left: "5 год 20 хв", invPill: "Заряджено", invSub: "До 17:30 — 100 %. Вистачить на все відключення", say: "Заряджаю. До 17:30 буде 100 %." },
      outage: { title: "Світло вимкнули", sub: "Дім працює від батареї", left: "до 22:40", load: "0,5 кВт", invPill: "Від батареї", invSub: "Знижено: теплу підлогу й бойлер вимкнено", outPill: "триває", say: "Світло вимкнули. Теплу підлогу вимкнув. Батареї вистачить до 22:40." }
    }
  }
},

fr: {
  title: "Aidford — des mains pour votre IA",
  description: "Aidford relie l’IA que vous utilisez déjà à votre ordinateur, votre téléphone, votre maison et vos tâches.",
  navAria: "Sections", navLive: "Scénarios", navDev: "Développeurs", navTogether: "Tout ensemble", navPrice: "Tarifs",
  langAria: "Langue",
  ctaTry: "Installer via Google Play", ctaTryShort: "Google Play",
  ctaAvailability: "Test interne · comptes invités uniquement",
  ctaWindows: "Windows V33 (ZIP), aperçu",
  ctaWindowsAvailability: "Connexion par QR depuis le téléphone · connexion Google directe non configurée · non signé · mise à jour manuelle",
  eyebrow: "Pour ceux qui utilisent déjà ChatGPT, Claude ou Gemini",
  h1a: "Votre IA sait réfléchir.", h1b: "Aidford lui donne des mains.",
  subLong: "ChatGPT répond quand vous lui posez une question. Aidford agit de lui-même sur votre ordinateur, sur votre téléphone et chez vous, puis vous écrit quand c’est fait.",
  subShort: "ChatGPT répond sur demande. Aidford agit seul et vous prévient à la fin.",
  inputHint: "Dites-le ou écrivez…", flowPhone: "Téléphone",
  nowDemo: "En ce moment dans la démo", demoTag: "scénario de démo",
  demoNote: "Ceci est une démonstration : certaines chaînes sont encore en développement.",
  trustAria: "Pourquoi c’est sûr",
  pause: "Pause", play: "Lecture",
  carDoc: "Présentation · diapo 4", carUpdated: "mis à jour", carTitle: "Tarifs 2027",
  carRows: [["Base", "1 200 €", "1 350 €"], ["Équipe", "2 900 €", "3 200 €"], ["Support mensuel", "400 €", "450 €"]],
  callTitle: "Appel avec le prestataire", callSub: "24 min · enregistré sur votre appareil", callTranscript: "Transcription",
  callState: ["terminé", "en cours", "en attente"],
  callLines: ["« …je vous envoie le devis avant vendredi »", "« …je vérifie les délais et je vous rappelle »", "« …envoyez-moi le contrat pour relecture »"],
  noteTitle: "Pâte à pizza", noteTag: "mini-appli", noteTimer: "Minuteur de pousse", tagNew: "nouveau",
  noteCells: [["Pâtons", "4"], ["Poids du pâton", "280 g"], ["Farine", "648 g"], ["Eau", "454 g"]],
  log: ["Analyse du réseau domestique", "Onduleur trouvé, protocole Modbus", "Lecture : charge 64 %, secteur présent, 1,2 kW", "Planning des coupures : aujourd’hui 18–22", "La charge tient 3 h 10 sur 4 h", "En attente de la réponse du propriétaire", "Charge jusqu’à 100 % lancée"],
  mo: {
    booked: "Le garagiste a confirmé : samedi, 10:00",
    idle: "Un seul message à 08:00 — uniquement ce qui demande votre attention",
    src: [["Agenda", "Réunion à 11:00"], ["Coupures", "18:00–22:00"], ["Voiture", "Révision dans 400 km", "Révision : samedi, 10:00"], ["Tâches", "2 attendent votre « oui »"]]
  },
  chains: [
    {
      label: "Au volant", head: "Vous conduisez. Le portable à la maison corrige déjà la présentation.",
      title: "ASSISTANT", ctx: "09:41 · au volant", world: "Portable à la maison", node: "Portable",
      bub: [
        { t: "Dans la présentation client, mets les nouveaux prix et envoie-moi le PDF" },
        { t: "J’ouvre le fichier sur le portable à la maison" },
        { t: "Prix remplacés. J’ai gardé l’ancienne version" },
        { t: "Presentation-v2.pdf", sub: "PDF · 2,4 Mo · depuis le portable" }
      ],
      pills: ["En attente", "Tâche reçue", "En cours", "En cours", "Terminé"],
      rows: ["Fichier « Présentation client » trouvé", "Trois prix remplacés sur la diapo 4", "Ancienne version conservée à côté", "PDF généré et envoyé sur le téléphone"],
      caps: ["Vous l’avez dit à voix haute au volant", "L’IA a ouvert le fichier sur le portable", "Elle a corrigé et gardé une copie", "Le PDF est déjà sur votre téléphone"],
      flow: ["", "voix", "commande", "modifs", "fichier"]
    },
    {
      label: "Appel", head: "Vous raccrochez — les tâches vous attendent déjà.",
      title: "À TRAITER", ctx: "11:24 · après l’appel", world: "Enregistrement de l’appel", node: "Audio",
      bub: [
        { t: "Appel terminé · 24 min" },
        { t: "J’ai analysé l’appel. Trois choses à faire :" },
        { t: "Envoyer le devis avant vendredi", tag: "À traiter · échéance ven." },
        { t: "Vérifier les délais de livraison et rappeler", tag: "À traiter" },
        { t: "Envoyer le contrat pour relecture", tag: "À traiter" }
      ],
      pills: ["En attente", "Transcription", "Analyse", "Analyse", "Terminé"],
      rows: ["Enregistrement conservé sur votre appareil", "Appel transcrit : 3 200 mots", "Trois engagements et une échéance trouvés", "Trois cartes créées dans « À traiter »"],
      caps: ["Vous raccrochez", "L’enregistrement est transcrit", "Les engagements sont repérés", "Les cartes vous attendent"],
      flow: ["", "audio", "texte", "tâches", "cartes"]
    },
    {
      label: "Note", head: "Une note est devenue une appli, puis s’est améliorée sur demande.",
      title: "NOTES", ctx: "14:02 · idée", world: "Votre système", node: "Système",
      bub: [
        { t: "Pizza ce soir", sub: "farine 650, eau 70 %, 4 pâtons", tag: "Note" },
        { t: "J’ai fait de la note un calculateur de pâte" },
        { t: "Ajoute un minuteur de pousse" },
        { t: "Tâche rédigée, réalisée et testée. Le minuteur est déjà dans l’appli" }
      ],
      pills: ["En attente", "Lit la note", "Assemble", "Améliore", "Terminé"],
      rows: ["Note → structure → outil", "La demande est devenue une tâche avec critères", "L’autopilote a construit et testé", "L’appli s’est mise à jour sur tous vos appareils"],
      caps: ["Vous notez une idée", "La note devient une mini-appli", "Vous demandez une amélioration", "La fonction arrive toute seule"],
      flow: ["", "note", "outil", "tâche", "mise à jour"]
    },
    {
      label: "Maison", head: "L’IA a trouvé l’onduleur toute seule et préparé la maison à la coupure.",
      title: "MAISON", ctx: "14:05", world: "Réseau domestique", node: "Onduleur",
      bub: [],
      pills: ["Non connecté", "Connecté", "Vérification", "Attend votre « oui »", "Prêt pour 18:00"],
      rows: ["A trouvé l’onduleur et l’a connecté seule", "A comparé la charge au planning des coupures", "Charge insuffisante — elle vous a demandé", "A lancé la charge après votre « oui »"],
      caps: ["L’IA a trouvé l’onduleur toute seule", "Elle a vérifié le planning des coupures", "Elle a demandé la permission", "La maison est prête pour la coupure"],
      flow: ["", "recherche", "données", "question", "commande"]
    },
    {
      label: "Il vous écrit", head: "À 08:00, l’assistant écrit le premier et prend rendez-vous chez le garagiste.",
      title: "ASSISTANT", ctx: "08:00 · Telegram", world: "Comment il le sait", node: "Sources",
      bub: [
        { t: "Vous n’avez rien demandé" },
        { t: "Bonjour. Trois choses pour aujourd’hui :" },
        { t: "Coupure de courant 18:00–22:00", sub: "Réunion à 11:00 · révision de la voiture dans 400 km" },
        { t: "Votre garagiste a un créneau samedi à 10:00. Je réserve ?", btn: "Réserve", done: "Vous avez dit oui" },
        { t: "Réservé : samedi, 10:00. Le garagiste a confirmé, c’est dans l’agenda" }
      ],
      pills: ["Nuit", "08:00", "Rassemble", "Attend votre « oui »", "Réservé"],
      rows: ["A écrit de lui-même, sans demande", "A rassemblé l’essentiel de quatre sources", "A trouvé un créneau chez le garagiste", "A écrit au garagiste et reçu la confirmation"],
      caps: ["Il écrit le premier", "Il rassemble l’essentiel pendant la nuit", "Il propose un rendez-vous au garage", "Il réserve après votre « oui »"],
      flow: ["", "résumé", "sources", "question", "réservation"]
    }
  ],
  trust: [
    ["Votre IA", "ChatGPT, Claude, Gemini ou un modèle local. Aucun nouvel abonnement IA à payer."],
    ["Vos appareils", "Fichiers, maison et mémoire restent chez vous. Aidford ne fait que relier."],
    ["Votre « oui »", "Envoyer, supprimer, allumer — seulement après votre confirmation."]
  ],
  devTitle: "Une alternative gratuite à Claude Code et un tableau où les tâches se réalisent toutes seules",
  tagFree: "gratuit",
  codeDesc: "Un agent dans le terminal de votre ordinateur : il lit le projet, écrit le code, lance les tests. Il fonctionne avec l’IA que vous avez déjà.",
  projTag: "autopilote et contrôle",
  projDesc: "Vous écrivez ce qu’il faut. L’autopilote cadre la tâche, la réalise, la teste et vous la soumet pour validation.",
  dev1: ["Votre IA : ChatGPT, Claude, Gemini ou un modèle local", "Le code et les clés restent sur votre ordinateur", "Prend une carte du tableau et la mène jusqu’à la revue"],
  dev2: ["Autopilote : la file avance pendant que vous êtes occupé", "Contrôle : plan et résultat seulement après votre « oui »", "Chaque étape est visible dans le fil, chacune peut être arrêtée"],
  togTitle: "Tout ensemble : dit au volant — le soir, la maison sait le faire",
  togDesc: "Une phrase lance toute la chaîne : voix, tableau, Aidford Code et maison. Vous intervenez deux fois — approuver le plan et accepter le résultat.",
  asstCaps: "ASSISTANT", listening: "J’écoute…",
  boardTitle: "Aidford Projects · Maison", cardShort: "Sol chauffant", cardTitle: "Sol chauffant en cas de coupure",
  critTitle: "Critères d’acceptation", termWhere: "portable à la maison",
  stage: {
    st: ["nouvelle", "cadrée", "en cours", "à valider", "acceptée"],
    ap: ["Autopilote activé", "L’autopilote a pris la carte", "Attend votre « oui » : plan", "L’autopilote travaille", "Attend votre « oui » : recette", "Terminé"],
    cols: ["À traiter", "Cadrage", "En cours", "En revue", "Terminé"],
    ghosts: ["Rapport carburant", "Minuteur de pousse"],
    crit: ["Couper le sol chauffant pendant la coupure", "Un message dans Telegram", "Tout rétablir au retour du courant"],
    term: ["Carte « Sol chauffant en cas de coupure » · plan approuvé", "Lecture des règles de la maison et de l’adaptateur de l’onduleur", "Tests : 14 sur 14. Envoyé pour validation", "Accepté par le propriétaire. Règle activée"],
    say: "Quand le courant est coupé, que le sol chauffant s’éteigne tout seul et que je reçoive un message",
    plan: { t: "Tâche cadrée : trois critères d’acceptation. Approuver le plan ?", btn: "Approuver", done: "Plan approuvé" },
    accept: { t: "Fait et testé : 14 tests. Accepter ?", btn: "Accepter", done: "Accepté" },
    caps: ["Vous l’avez dit au volant", "La carte apparaît sur le tableau", "Tâche cadrée : trois critères", "Vous approuvez le plan", "Code écrit et teste", "Vous acceptez le résultat", "Coupure de courant — ça a marché"],
    ctxHome: "18:00 · maison", ctxTask: "tâche", ctxCar: "09:40 · au volant"
  },
  priceTitle: "Payez la connexion, pas un cerveau de plus",
  priceDesc: "Votre abonnement ChatGPT, Claude ou Gemini reste le vôtre. Aidford relie votre IA à vos appareils, vos fichiers et votre mémoire.",
  perMonth: "par mois",
  freeDesc: "Un ordinateur. Outils et mémoire en local. Aidford Code. Auto-hébergement possible.",
  ctaStart: "Commencer gratuitement", tagPlanned: "prévu",
  personalDesc: "Jusqu’à 5 appareils. Accès à distance — depuis la voiture et le téléphone. Synchronisation et automatisations.",
  notSold: "Pas encore en vente. Prix indicatif.",
  endTitle: "Commencez avec un seul ordinateur",
  endDesc: "Connectez votre IA et demandez-lui de faire quelque chose en votre absence.",
  ctaAgain: "Revoir les scénarios", docs: "Documentation",
  h: {
    theme: "Changer de thème", hello: "Bonjour !", ask: "Comment puis-je aider ?",
    talk: "Parler", scan: "Scanner", add: "Ajouter", quick: "Accès rapide",
    tasks: "Tâches", garage: "Garage", home: "Maison", money: "Finances", know: "Savoirs", apps: "Applis",
    working: "L’assistant est actif", chat: "Discuter avec l’Assistant", msg: "Message...",
    navAria: "Navigation", navHome: "Accueil", navDev: "Appareils", navMore: "Plus"
  },
  d: {
    back: "Retour", title: "MAISON", netOn: "Secteur OK", netOff: "Pas de secteur", asst: "Assistant",
    yes: "Oui, charge", no: "Non merci",
    inverter: "Onduleur", isNew: "nouveau", load: "Conso", runtime: "Autonomie", powerToday: "Courant aujourd’hui",
    floor: "Sol chauffant", light: "Éclairage", boiler: "Chauffe-eau",
    locked: "verrouillé", closed: "Fermé", gate: "Porte du garage", still: "immobile depuis 2 h",
    off: "Arrêt", floorOn: "allumé · cible 24°", offRule: "coupé par la règle", offPlain: "éteint",
    lightsOf: " sur 8", rooms: "salon, cuisine", allOff: "tout éteint", heated: "chaud", waitGrid: "attend le secteur",
    sc: {
      warn: { title: "Coupure prévue aujourd’hui", sub: "La batterie risque de ne pas suffire", left: "3 h 10", load: "1,2 kW", invPill: "Sur secteur", invSub: "Tient 3 h 10, mais la coupure dure 4 heures", outVal: "18:00 – 22:00", outPill: "dans 3 h 55" },
      calm: { title: "Tout est calme à la maison", sub: "6 appareils · mis à jour à l’instant", left: "5 h 20", load: "0,9 kW", invSub: "Sur secteur, batterie en réserve", outVal: "Aucune coupure", outPill: "aujourd’hui" },
      found: { title: "Nouvel appareil trouvé", sub: "L’Assistant a connecté l’onduleur tout seul", invPill: "Connecté", invSub: "Trouvé sur le réseau local. Données lues en direct", outPill: "selon le planning" },
      ask: { title: "Votre réponse est attendue", sub: "L’Assistant propose de charger la batterie", say: "Coupure à 18:00, et la batterie tient 3 h 10. Charger à 100 % pour 17:30 ?" },
      charged: { title: "La maison est prête", sub: "Charge lancée après votre « oui »", left: "5 h 20", invPill: "Chargé", invSub: "100 % à 17:30. Assez pour toute la coupure", say: "Je charge. 100 % à 17:30." },
      outage: { title: "Le courant est coupé", sub: "La maison tourne sur batterie", left: "jusqu’à 22:40", load: "0,5 kW", invPill: "Sur batterie", invSub: "Conso réduite : sol chauffant et chauffe-eau coupés", outPill: "en cours", say: "Courant coupé. J’ai éteint le sol chauffant. La batterie tient jusqu’à 22:40." }
    }
  }
},

ru: {
  title: "Aidford — руки для вашего ИИ",
  description: "Aidford подключает ИИ, которым вы уже пользуетесь, к вашему компьютеру, телефону, дому и задачам.",
  navAria: "Разделы", navLive: "Сценарии", navDev: "Разработчикам", navTogether: "Всё вместе", navPrice: "Цена",
  langAria: "Язык",
  ctaTry: "Установить из Google Play", ctaTryShort: "Google Play",
  ctaAvailability: "Внутренний тест · только приглашённые аккаунты",
  ctaWindows: "Windows V33 (ZIP), тестовая версия",
  ctaWindowsAvailability: "Вход по QR с телефона · прямой вход через Google ещё не настроен · без подписи · ручное обновление",
  eyebrow: "Для тех, кто уже пользуется ChatGPT, Claude или Gemini",
  h1a: "Ваш ИИ умеет думать.", h1b: "Aidford даёт ему руки.",
  subLong: "ChatGPT отвечает, когда вы его спросили. Aidford сам делает дела на вашем компьютере, телефоне и дома и пишет вам, когда готово",
  subShort: "ChatGPT отвечает на запрос. Aidford сам действует и пишет, когда готово.",
  inputHint: "Скажите или напишите…", flowPhone: "Телефон",
  nowDemo: "Сейчас в демо", demoTag: "демо-сценарий",
  demoNote: "Это демонстрация: часть цепочек ещё в разработке.",
  trustAria: "Почему это безопасно",
  pause: "Пауза", play: "Смотреть",
  carDoc: "Презентация · слайд 4", carUpdated: "обновлено", carTitle: "Цены на 2027 год",
  carRows: [["Базовый", "1 200 €", "1 350 €"], ["Команда", "2 900 €", "3 200 €"], ["Поддержка в месяц", "400 €", "450 €"]],
  callTitle: "Звонок с подрядчиком", callSub: "24 мин · запись на вашем устройстве", callTranscript: "Расшифровка",
  callState: ["готово", "идёт", "ждёт"],
  callLines: ["«…смету пришлю вам до пятницы»", "«…сроки доставки уточню и перезвоню»", "«…договор отправьте мне на проверку»"],
  noteTitle: "Тесто для пиццы", noteTag: "мини-приложение", noteTimer: "Таймер расстойки", tagNew: "новое",
  noteCells: [["Шарики", "4 шт"], ["Вес шарика", "280 г"], ["Мука", "648 г"], ["Вода", "454 г"]],
  log: ["Сканирую домашнюю сеть", "Нашёл инвертор, протокол Modbus", "Читаю: заряд 64 %, сеть есть, 1,2 кВт", "График отключений: сегодня 18–22", "Заряда хватит на 3 ч 10 мин из 4 ч", "Жду ответа владельца", "Зарядка до 100 % включена"],
  mo: {
    booked: "Механик подтвердил: суббота, 10:00",
    idle: "Одно сообщение в 08:00 — только то, что требует вашего внимания",
    src: [["Календарь", "Встреча в 11:00"], ["Отключения", "18:00–22:00"], ["Машина", "До ТО 400 км", "ТО: суббота, 10:00"], ["Задачи", "2 ждут вашего «да»"]]
  },
  chains: [
    {
      label: "За рулём", head: "Вы за рулём. Ноутбук дома уже правит презентацию.",
      title: "АССИСТЕНТ", ctx: "09:41 · за рулём", world: "Ноутбук дома", node: "Ноутбук",
      bub: [
        { t: "В презентации для клиента поменяй цены на новые и пришли мне PDF" },
        { t: "Открываю файл на ноутбуке дома" },
        { t: "Цены заменил. Прежнюю версию сохранил" },
        { t: "Презентация-v2.pdf", sub: "PDF · 2,4 МБ · с ноутбука" }
      ],
      pills: ["Ждёт", "Получил задачу", "Работает", "Работает", "Готово"],
      rows: ["Нашёл файл «Презентация для клиента»", "Заменил три цены на слайде 4", "Сохранил прежнюю версию рядом", "Собрал PDF и отправил на телефон"],
      caps: ["Сказали голосом за рулём", "ИИ открыл файл на ноутбуке дома", "Исправил и сохранил копию", "PDF уже в телефоне"],
      flow: ["", "голос", "команда", "правки", "файл"]
    },
    {
      label: "Звонок", head: "Положили трубку — дела уже во входящих.",
      title: "ВХОДЯЩИЕ", ctx: "11:24 · после звонка", world: "Запись звонка", node: "Запись",
      bub: [
        { t: "Звонок завершён · 24 мин" },
        { t: "Разобрал разговор. Три дела для вас:" },
        { t: "Отправить смету до пятницы", tag: "Входящие · срок пт" },
        { t: "Уточнить сроки доставки и перезвонить", tag: "Входящие" },
        { t: "Прислать договор на проверку", tag: "Входящие" }
      ],
      pills: ["Ждёт", "Расшифровка", "Разбор", "Разбор", "Готово"],
      rows: ["Запись сохранена на вашем устройстве", "Расшифровал разговор: 3 200 слов", "Нашёл три обещания и один срок", "Создал три карточки во входящих"],
      caps: ["Положили трубку", "Запись расшифрована", "Найдены договорённости", "Карточки лежат во входящих"],
      flow: ["", "запись", "текст", "дела", "карточки"]
    },
    {
      label: "Заметка", head: "Заметка стала приложением и доработала себя по просьбе.",
      title: "ЗАМЕТКИ", ctx: "14:02 · идея", world: "Ваша система", node: "Система",
      bub: [
        { t: "Пицца на вечер", sub: "мука 650, вода 70 %, 4 шарика", tag: "Заметка" },
        { t: "Сделал из заметки калькулятор теста" },
        { t: "Добавь таймер расстойки" },
        { t: "Оформил задачу, сделал и проверил. Таймер уже в приложении" }
      ],
      pills: ["Ждёт", "Читает заметку", "Собирает", "Дорабатывает", "Готово"],
      rows: ["Заметка → структура → инструмент", "Просьба стала задачей с критериями", "Автопилот собрал и проверил", "Приложение обновилось на всех устройствах"],
      caps: ["Записали мысль", "Заметка стала мини-приложением", "Попросили доработать", "Фича появилась сама"],
      flow: ["", "заметка", "инструмент", "задача", "обновление"]
    },
    {
      label: "Дом и свет", head: "ИИ сам нашёл инвертор и подготовил дом к отключению.",
      title: "ДОМ", ctx: "14:05", world: "Домашняя сеть", node: "Инвертор",
      bub: [],
      pills: ["Не подключён", "Подключён", "Проверка", "Ждёт вашего «да»", "Готов к 18:00"],
      rows: ["Сам нашёл инвертор и подключил его", "Сверил заряд с графиком отключений", "Заряда не хватит — спросил вас", "Включил зарядку после вашего «да»"],
      caps: ["ИИ сам нашёл инвертор", "Сверил с графиком отключений", "Спросил разрешение", "Дом готов к отключению"],
      flow: ["", "поиск", "данные", "вопрос", "команда"]
    },
    {
      label: "Пишет сам", head: "В 08:00 ассистент пишет первым и сам записывает машину к механику.",
      title: "АССИСТЕНТ", ctx: "08:00 · Telegram", world: "Откуда он это знает", node: "Источники",
      bub: [
        { t: "Вы ничего не спрашивали" },
        { t: "Доброе утро. Три вещи на сегодня:" },
        { t: "Свет отключат 18:00–22:00", sub: "Встреча в 11:00 · до ТО машины 400 км" },
        { t: "У вашего автомеханика свободно в субботу в 10:00. Записать?", btn: "Запиши", done: "Вы ответили «да»" },
        { t: "Записал: суббота, 10:00. Механик подтвердил, событие в календаре" }
      ],
      pills: ["Ночь", "08:00", "Собирает", "Ждёт вашего «да»", "Записано"],
      rows: ["Написал сам, без запроса", "Собрал важное из четырёх источников", "Нашёл свободное время у механика", "Написал механику и получил подтверждение"],
      caps: ["Написал первым", "Собрал важное за ночь", "Предложил запись к механику", "Записал после вашего «да»"],
      flow: ["", "сводка", "источники", "вопрос", "запись"]
    }
  ],
  trust: [
    ["Ваш ИИ", "ChatGPT, Claude, Gemini или локальная модель. Новую подписку на ИИ покупать не нужно."],
    ["Ваши устройства", "Файлы, дом и память остаются у вас. Aidford только соединяет."],
    ["Ваше «да»", "Отправить, удалить, включить — только после вашего подтверждения."]
  ],
  devTitle: "Бесплатный аналог Claude Code и доска, где задачи выполняют себя сами",
  tagFree: "бесплатно",
  codeDesc: "Агент в терминале на вашем компьютере: читает проект, пишет код, запускает тесты. Работает на ИИ, который у вас уже есть.",
  projTag: "автопилот и контроль",
  projDesc: "Вы пишете, что нужно. Автопилот уточняет задачу, делает, проверяет и приносит на приёмку.",
  dev1: ["Ваш ИИ: ChatGPT, Claude, Gemini или локальная модель", "Код и ключи остаются на вашем компьютере", "Берёт карточку с доски и доводит до проверки"],
  dev2: ["Автопилот: очередь идёт, пока вы заняты", "Контроль: план и результат — только после вашего «да»", "Каждый шаг виден в ленте, любой можно остановить"],
  togTitle: "Всё вместе: сказали за рулём — к вечеру дом это умеет",
  togDesc: "Одна фраза запускает всю цепочку: голос, доска, Aidford Code и дом. Вы вмешиваетесь дважды — утвердить план и принять результат.",
  asstCaps: "АССИСТЕНТ", listening: "Слушаю…",
  boardTitle: "Aidford Projects · Дом", cardShort: "Тёплый пол", cardTitle: "Тёплый пол при отключении",
  critTitle: "Критерии приёмки", termWhere: "ноутбук дома",
  stage: {
    st: ["новая", "уточнена", "в работе", "ждёт приёмки", "принята"],
    ap: ["Автопилот включён", "Автопилот взял карточку", "Ждёт вашего «да»: план", "Автопилот работает", "Ждёт вашего «да»: приёмка", "Готово"],
    cols: ["Входящие", "Шейпинг", "В работе", "На проверке", "Готово"],
    ghosts: ["Отчёт по топливу", "Таймер расстойки"],
    crit: ["Выключить тёплый пол при отключении", "Сообщение в Telegram", "Вернуть как было, когда свет дадут"],
    term: ["Карточка «Тёплый пол при отключении» · план утверждён", "Читаю правила дома и адаптер инвертора", "Тесты: 14 из 14. Отправил на приёмку", "Принято владельцем. Правило включено"],
    say: "Когда отключают свет, пусть тёплый пол выключается сам, а мне приходит сообщение",
    plan: { t: "Уточнил задачу: три критерия приёмки. Утвердить план?", btn: "Утвердить", done: "План утверждён" },
    accept: { t: "Сделано и проверено: 14 тестов. Принять?", btn: "Принять", done: "Принято" },
    caps: ["Сказали за рулём", "Карточка появилась на доске", "Задача уточнена: три критерия", "Вы утвердили план", "Code написал и проверил", "Вы приняли результат", "Свет отключили — сработало"],
    ctxHome: "18:00 · дом", ctxTask: "задача", ctxCar: "09:40 · за рулём"
  },
  priceTitle: "Платите за подключение, а не за ещё один мозг",
  priceDesc: "Подписка на ChatGPT, Claude или Gemini остаётся вашей. Aidford соединяет ваш ИИ с вашими устройствами, файлами и памятью.",
  perMonth: "в месяц",
  freeDesc: "Один компьютер. Локальные инструменты и память. Aidford Code. Можно развернуть у себя.",
  ctaStart: "Начать бесплатно", tagPlanned: "планируется",
  personalDesc: "До 5 устройств. Удалённое подключение — из машины и с телефона. Синхронизация и автоматизации.",
  notSold: "Пока не продаётся. Цена предварительная.",
  endTitle: "Начните с одного компьютера",
  endDesc: "Подключите свой ИИ и попросите его сделать что-нибудь, пока вас нет рядом.",
  ctaAgain: "Ещё раз посмотреть сценарии", docs: "Документация",
  h: {
    theme: "Переключить тему", hello: "Добрый день!", ask: "Чем помочь?",
    talk: "Говорить", scan: "Сканер", add: "Добавить", quick: "Быстрый доступ",
    tasks: "Задачи", garage: "Гараж", home: "Дом", money: "Финансы", know: "Знания", apps: "Программы",
    working: "Ассистент работает", chat: "Чат с Ассистентом", msg: "Сообщение...",
    navAria: "Навигация", navHome: "Главная", navDev: "Устройства", navMore: "Ещё"
  },
  d: {
    back: "Назад", title: "ДОМ", netOn: "Сеть есть", netOff: "Сети нет", asst: "Ассистент",
    yes: "Да, заряди", no: "Не надо",
    inverter: "Инвертор", isNew: "новое", load: "Нагрузка", runtime: "Запас хода", powerToday: "Свет сегодня",
    floor: "Тёплый пол", light: "Освещение", boiler: "Бойлер",
    locked: "под замком", closed: "Закрыты", gate: "Ворота гаража", still: "без движения 2 часа",
    off: "Выкл", floorOn: "включён · цель 24°", offRule: "выключен правилом", offPlain: "выключен",
    lightsOf: " из 8", rooms: "гостиная, кухня", allOff: "все выключены", heated: "нагрет", waitGrid: "ждёт сеть",
    sc: {
      warn: { title: "Сегодня отключат свет", sub: "Батареи может не хватить", left: "3 ч 10 мин", load: "1,2 кВт", invPill: "От сети", invSub: "Хватит на 3 ч 10 мин, а отключение — 4 часа", outVal: "18:00 – 22:00", outPill: "через 3 ч 55 мин" },
      calm: { title: "Дома всё спокойно", sub: "6 устройств · обновлено только что", left: "5 ч 20 мин", load: "0,9 кВт", invSub: "Работает от сети, батарея в резерве", outVal: "Без отключений", outPill: "сегодня" },
      found: { title: "Найдено новое устройство", sub: "Ассистент сам подключил инвертор", invPill: "Подключён", invSub: "Найден в домашней сети. Данные читаются напрямую", outPill: "по графику" },
      ask: { title: "Нужен ваш ответ", sub: "Ассистент предлагает зарядить батарею", say: "Свет отключат в 18:00, а батареи хватит на 3 ч 10 мин. Зарядить до 100 % к 17:30?" },
      charged: { title: "Дом готов к отключению", sub: "Зарядка включена после вашего «да»", left: "5 ч 20 мин", invPill: "Заряжен", invSub: "К 17:30 — 100 %. Хватит на всё отключение", say: "Заряжаю. К 17:30 будет 100 %." },
      outage: { title: "Свет отключили", sub: "Дом работает от батареи", left: "до 22:40", load: "0,5 кВт", invPill: "От батареи", invSub: "Нагрузка снижена: тёплый пол и бойлер выключены", outPill: "идёт", say: "Свет отключили. Тёплый пол выключил. Батареи хватит до 22:40." }
    }
  }
}

};
