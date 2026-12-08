"use strict";

// Content of the product pages, in Bulgarian (/<slug>) and English (/en/<slug>).
// Each page: title (<title>, ~60 chars), description (~155 chars), h1, lead,
// body (HTML), faq [[question, answer]], related [slug...], service (for JSON-LD).
// Facts here describe what TapMyMenu actually offers (see the landing page);
// keep them in sync when the product changes.

const LABELS = {
  bg: {
    roomservice: "Рум сървис",
    prices: "Цени",
    "nfc-menu": "NFC меню",
    "qr-menu": "QR меню",
    "wooden-menus": "Дървени и 3D менюта",
    restaurants: "Меню за ресторант",
    clients: "Клиенти",
    blog: "Блог",
    privacy: "Поверителност",
    "digitalno-menyu-blagoevgrad": "Благоевград",
    "digitalno-menyu-bansko": "Банско",
    "digitalno-menyu-chernomorie": "Черноморие",
    "digitalno-menyu-sofia": "София",
    "digitalno-menyu-bar": "Меню за бар",
    "digitalno-menyu-plazh": "Меню за плаж",
    "digitalno-menyu-diskoteka": "Меню за дискотека и клуб",
    "digitalno-menyu-fitnes": "Меню за фитнес",
  },
  en: {
    roomservice: "Room service",
    prices: "Prices",
    "nfc-menu": "NFC menu",
    "qr-menu": "QR code menu",
    "wooden-menus": "Wooden and 3D menus",
    restaurants: "Menu for restaurants",
    clients: "Clients",
    blog: "Blog (Bulgarian)",
    privacy: "Privacy",
    "digitalno-menyu-blagoevgrad": "Blagoevgrad",
    "digitalno-menyu-bansko": "Bansko",
    "digitalno-menyu-chernomorie": "Black Sea coast",
    "digitalno-menyu-sofia": "Sofia",
    "digitalno-menyu-bar": "Menu for bars",
    "digitalno-menyu-plazh": "Menu for beach bars",
    "digitalno-menyu-diskoteka": "Menu for clubs",
    "digitalno-menyu-fitnes": "Menu for gyms",
  },
};

const PAGES = {
  // ------------------------------------------------------------------ ROOM SERVICE
  roomservice: {
    bg: {
      title: "Рум сървис от телефона за хотели | TapMyMenu",
      description:
        "Гостите поръчват храна до стаята от телефона си, без приложение и без обаждане. Меню на всеки език, поръчки направо към персонала. Безплатно посещение.",
      h1: "Рум сървис от телефона на госта",
      lead:
        "Гостът докосва дървеното меню в стаята или сканира QR кода, избира от менюто на своя език и поръчва. Без приложение, без обаждане до рецепцията, без грешно разбрани поръчки.",
      body: `
<h2>Защо рум сървисът по телефона губи поръчки</h2>
<p>Класическият рум сървис разчита на папка с менюто в стаята и на телефон до рецепцията. На практика менюто често е остаряло, цените не съвпадат, а чуждестранният гост се притеснява да поръча на език, който не владее. Рецепцията приема поръчката в най-натоварения момент, записва я на ръка и я предава в кухнята.</p>
<p>Резултатът е предвидим: част от гостите изобщо не поръчват, а друга част поръчват по-малко, отколкото биха поръчали, ако можеха спокойно да разгледат менюто със снимки.</p>
<h2>Как работи рум сървисът с TapMyMenu</h2>
<ol>
<li><strong>Гостът докосва или сканира.</strong> Във всяка стая има дървен таблет, 3D предмет или дискретен стикер с NFC чип и QR код. Менюто се отваря в браузъра на телефона.</li>
<li><strong>Разглежда на своя език.</strong> Менюто се показва автоматично на езика на телефона – със снимки, описания и алергени.</li>
<li><strong>Поръчва до стаята.</strong> Поръчката отива направо при персонала, вместо да минава през телефона на рецепцията.</li>
<li><strong>Вие виждате резултата.</strong> В контролния панел виждате колко пъти е отваряно менюто и кои ястия събират най-много интерес.</li>
</ol>
<h2>Какво получава гостът в стаята</h2>
<p>Освен менюто, същият таблет отваря и информацията за хотела: Wi-Fi, часове на ресторанта, СПА, час за напускане и всичко, което иначе гостът пита на рецепцията. Има и AI асистент, обучен само с информацията за вашия обект, който отговаря на въпроси на езика на госта.</p>
<h2>Какво печели хотелът</h2>
<ul>
<li><strong>Нови приходи от стаите.</strong> Поръчки, които по телефона просто не се случват – късна вечеря, закуска в стаята, напитки преди излизане.</li>
<li><strong>По-малко работа за рецепцията.</strong> Персоналът не приема поръчки по телефона и не превежда менюто.</li>
<li><strong>Винаги актуално меню.</strong> Сменяте цени, ястия и наличност от контролния панел – без препечатване на папките във всяка стая.</li>
<li><strong>Повече отзиви.</strong> С едно докосване гостът стига до платформите за отзиви, докато е доволен.</li>
</ul>
<h2>Едно меню за ресторанта и за стаите</h2>
<p>Рум сървисът използва същото дигитално меню като ресторанта, така че поддържате едно място с цени и ястия. Ако имате отделно меню за стаите (например само част от кухнята след 22:00), подреждаме го като отделна категория.</p>
<p>Вижте как изглеждат <a href="/wooden-menus">дървените и 3D менютата</a>, с които гостите отварят менюто, или прочетете <a href="/blog/rumsarvis-bez-telefon">как дигиталният рум сървис помага на хотела</a>.</p>`,
      faq: [
        ["Трябва ли гостите да теглят приложение?", "Не. Менюто се отваря в браузъра на телефона след докосване на NFC таблета или сканиране на QR кода."],
        ["Какво става, ако телефонът на госта няма NFC?", "Всяко меню има и QR код, а може да се отвори и с директен линк."],
        ["Мога ли да имам различно меню за стаите и за ресторанта?", "Да. Може да покажете в стаите само част от менюто или отделна категория за рум сървис."],
        ["Колко време отнема въвеждането?", "Изработката отнема около 2 работни седмици след одобрение на дизайна. След това инсталираме менютата и обучаваме екипа."],
      ],
      related: ["wooden-menus", "nfc-menu", "prices", "clients"],
    },
    en: {
      title: "Hotel Room Service Ordering from the Guest's Phone | TapMyMenu",
      description:
        "Guests order food to their room from their own phone - no app, no phone call. Menu in every language, orders straight to your staff. Free on-site visit.",
      h1: "Room service from the guest's own phone",
      lead:
        "The guest taps the wooden menu in the room or scans the QR code, browses the menu in their own language and orders. No app, no call to reception, no misheard orders.",
      body: `
<h2>Why phone-based room service loses orders</h2>
<p>Classic room service relies on a folder in the room and a phone line to reception. In practice the folder is often out of date, prices don't match, and foreign guests hesitate to order in a language they don't speak. Reception takes the order at the busiest moment, writes it down and passes it to the kitchen.</p>
<p>The result is predictable: some guests never order, and others order less than they would if they could browse a menu with photos at their own pace.</p>
<h2>How room service works with TapMyMenu</h2>
<ol>
<li><strong>The guest taps or scans.</strong> Every room has a wooden tablet, a 3D piece or a discreet sticker with an NFC chip and a QR code. The menu opens in the phone's browser.</li>
<li><strong>They browse in their language.</strong> The menu appears in the phone's language automatically - with photos, descriptions and allergens.</li>
<li><strong>They order to the room.</strong> The order goes straight to your staff instead of through the reception phone.</li>
<li><strong>You see the results.</strong> The control panel shows how often the menu is opened and which dishes get the most interest.</li>
</ol>
<h2>What the guest gets in the room</h2>
<p>Besides the menu, the same tablet opens your hotel information: Wi-Fi, restaurant hours, spa, check-out time and everything guests usually ask at reception. There is also an AI assistant, trained only on your venue's information, that answers questions in the guest's language.</p>
<h2>What the hotel gains</h2>
<ul>
<li><strong>New revenue from the rooms.</strong> Orders that simply don't happen over the phone - a late dinner, breakfast in the room, drinks before going out.</li>
<li><strong>Less work for reception.</strong> Staff don't take phone orders or translate the menu.</li>
<li><strong>A menu that's always current.</strong> Change prices, dishes and availability from the control panel - no reprinting the folder in every room.</li>
<li><strong>More reviews.</strong> One tap takes the guest to the review platforms while they're happy.</li>
</ul>
<h2>One menu for the restaurant and the rooms</h2>
<p>Room service uses the same digital menu as your restaurant, so prices and dishes live in one place. If the rooms have a separate menu (for example only part of the kitchen after 10 pm), we set it up as its own category.</p>
<p>See the <a href="/en/wooden-menus">wooden and 3D menus</a> guests use to open the menu.</p>`,
      faq: [
        ["Do guests need to download an app?", "No. The menu opens in the phone's browser after tapping the NFC tablet or scanning the QR code."],
        ["What if a guest's phone has no NFC?", "Every menu also has a QR code, and it can be opened with a direct link too."],
        ["Can the rooms have a different menu from the restaurant?", "Yes. You can show only part of the menu in the rooms, or a separate room-service category."],
        ["How long does it take to set up?", "Production takes about 2 business weeks after you approve the design. Then we install the menus and train your team."],
      ],
      related: ["wooden-menus", "nfc-menu", "prices", "clients"],
    },
    service: { bg: "Рум сървис поръчки от телефона за хотели", en: "Room service ordering from the guest's phone" },
  },

  // ------------------------------------------------------------------ PRICES
  prices: {
    bg: {
      title: "Цени на дигитално NFC и QR меню | TapMyMenu",
      description:
        "Как се формира цената на дигиталното меню TapMyMenu: еднократна изработка на физическите менюта и месечен абонамент с поддръжка 7 дни в седмицата.",
      h1: "Цени",
      lead:
        "Цената има две части: еднократна сума за изработката на физическите менюта и месечен абонамент за софтуера и поддръжката. Точната оферта зависи от вашия обект и я получавате на безплатното посещение.",
      body: `
<h2>От какво се състои цената</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Еднократно</h3><p>Изработка на физическите менюта по вашия дизайн: гравирани дървени таблети, 3D отпечатани предмети с NFC чип или NFC стикери, всеки с QR код. Включва дизайна и инсталацията.</p></div>
<div class="tmm-card"><h3>Месечно</h3><p>Абонамент за дигиталното меню на всички езици, контролния панел, рум сървиса, AI асистента, системата за отзиви, анализите и поддръжката 7 дни в седмицата.</p></div>
<div class="tmm-card"><h3>Безплатно</h3><p>Посещението в обекта (около 30 минути) и дизайнът на вашето меню. Виждате всичко на живо, преди да решите.</p></div>
</div>
<h2>Какво влияе на цената</h2>
<ul>
<li><strong>Брой маси и стаи.</strong> Всяка маса и всяка стая получава свое физическо меню, затова това е основният фактор.</li>
<li><strong>Вид на менютата.</strong> Дървен таблет, 3D предмет или стикер – може да ги комбинирате, например таблети на масите и стикери на бара и рецепцията.</li>
<li><strong>Модулите, които ползвате.</strong> Ресторант, рум сървис, информация за хотела – плащате за това, от което имате нужда.</li>
</ul>
<h2>Какво е включено в абонамента</h2>
<ul>
<li>Дигитално меню със снимки, описания и алергени, показано на езика на всеки гост</li>
<li>Контролен панел: сменяте ястия, цени, снимки и наличност по всяко време</li>
<li>Рум сървис поръчки от телефона (за хотели)</li>
<li>AI асистент, обучен само с информацията за вашия обект</li>
<li>Едно докосване до всички платформи за отзиви</li>
<li>Анализи: кои ястия получават кликове и как гостите отварят менюто – NFC, QR или линк</li>
<li>Поддръжка 7 дни в седмицата, включително през сезона, и постоянни подобрения на продукта</li>
</ul>
<h2>Защо не публикуваме една цена</h2>
<p>Малко кафене с 8 маси и хотел с 60 стаи и ресторант имат съвсем различни нужди. Вместо да ви пращаме към пакет, който не ви пасва, идваме на място, виждаме обекта и ви даваме точна оферта – обикновено на самото посещение.</p>
<p class="tmm-note">Сравнете с това, което плащате днес: всяко препечатване на менютата при смяна на цени, превод на менюто за чуждестранни гости и времето на персонала по телефона за рум сървис.</p>`,
      faq: [
        ["Колко струва дигиталното меню?", "Еднократна цена за изработка на физическите менюта и месечен абонамент, който включва контролния панел и поддръжка 7 дни в седмицата. Точната цена зависи от броя маси и стаи - ще я получите на посещението."],
        ["Посещението и дизайнът наистина ли са безплатни?", "Да. Идваме с мостри и готов дизайн на вашето меню, без ангажимент."],
        ["Има ли договор с дълъг срок?", "Условията на абонамента обсъждаме на посещението, заедно с офертата за вашия обект."],
        ["Мога ли да започна само с ресторанта и после да добавя стаите?", "Да. Може да започнете с част от обекта и да добавите още менюта и модули по-късно."],
      ],
      related: ["roomservice", "wooden-menus", "restaurants", "clients"],
    },
    en: {
      title: "Digital NFC & QR Menu Pricing | TapMyMenu",
      description:
        "How TapMyMenu pricing works: a one-off price for producing your physical menus plus a monthly subscription with 7-day support. Free visit and design.",
      h1: "Prices",
      lead:
        "The price has two parts: a one-off amount for producing the physical menus and a monthly subscription for the software and support. The exact quote depends on your venue, and you get it at the free visit.",
      body: `
<h2>What the price is made of</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>One-off</h3><p>Production of the physical menus to your design: engraved wooden tablets, 3D-printed pieces with an NFC chip or NFC stickers, each with a QR code. Includes the design and installation.</p></div>
<div class="tmm-card"><h3>Monthly</h3><p>Subscription for the digital menu in every language, the control panel, room service, the AI assistant, the review system, analytics and 7-day support.</p></div>
<div class="tmm-card"><h3>Free</h3><p>The on-site visit (about 30 minutes) and the design of your menu. You see everything live before you decide.</p></div>
</div>
<h2>What affects the price</h2>
<ul>
<li><strong>Number of tables and rooms.</strong> Every table and every room gets its own physical menu, so this is the main factor.</li>
<li><strong>Type of menus.</strong> Wooden tablet, 3D piece or sticker - you can mix them, for example tablets on tables and stickers at the bar and reception.</li>
<li><strong>The modules you use.</strong> Restaurant, room service, hotel information - you pay for what you need.</li>
</ul>
<h2>What the subscription includes</h2>
<ul>
<li>A digital menu with photos, descriptions and allergens, shown in each guest's language</li>
<li>Control panel: change dishes, prices, photos and availability any time</li>
<li>Room service ordering from the phone (for hotels)</li>
<li>An AI assistant trained only on your venue's information</li>
<li>One tap to every review platform</li>
<li>Analytics: which dishes get clicks and how guests open the menu - NFC, QR or link</li>
<li>Support 7 days a week, including during your season, and continuous product improvements</li>
</ul>
<h2>Why we don't publish a single price</h2>
<p>A small café with 8 tables and a hotel with 60 rooms and a restaurant have very different needs. Instead of pointing you to a package that doesn't fit, we visit, see the venue and give you an exact quote - usually during the visit itself.</p>
<p class="tmm-note">Compare it with what you pay today: every reprint of the menus when prices change, translating the menu for foreign guests, and staff time on the phone for room service.</p>`,
      faq: [
        ["How much does a digital menu cost?", "A one-off price for producing the physical menus, plus a monthly subscription that includes the control panel and 7-day support. The exact price depends on your number of tables and rooms - you'll get it at the visit."],
        ["Are the visit and design really free?", "Yes. We come with samples and a ready design of your menu, with no commitment."],
        ["Is there a long contract?", "We discuss the subscription terms at the visit, together with the quote for your venue."],
        ["Can I start with the restaurant and add the rooms later?", "Yes. You can start with part of the venue and add more menus and modules later."],
      ],
      related: ["roomservice", "wooden-menus", "restaurants", "clients"],
    },
    service: { bg: "Дигитални NFC и QR менюта – цени и абонамент", en: "Digital NFC and QR menus - pricing and subscription" },
  },

  // ------------------------------------------------------------------ NFC MENU
  "nfc-menu": {
    bg: {
      title: "NFC меню за ресторант и хотел – докосни и поръчай | TapMyMenu",
      description:
        "NFC меню: гостът докосва телефона до таблета на масата и менюто се отваря веднага, без приложение. С QR код за всеки телефон. Изработено по ваш дизайн.",
      h1: "NFC меню: едно докосване до менюто",
      lead:
        "В таблета на масата или в стаята има малък NFC чип. Гостът докосва телефона до него и менюто се отваря в браузъра – по-бързо от сканиране на QR код и без приложение.",
      body: `
<h2>Какво е NFC меню</h2>
<p>NFC (Near Field Communication) е същата технология, с която плащате с телефона на касата. Чипът в менюто не съдържа батерия – той просто подава на телефона адреса на вашето дигитално меню, когато телефонът е на няколко сантиметра от него.</p>
<p>Затова NFC менюто изглежда като красив предмет на масата, а не като стикер с код. Гостът вижда „Докоснете с телефона“, докосва и е в менюто.</p>
<h2>Кои телефони поддържат NFC</h2>
<p>Повечето съвременни смартфони имат NFC. Новите iPhone четат NFC етикети без допълнително приложение, а при Android NFC трябва да е включен в настройките (обикновено е включен, защото се ползва и за плащане).</p>
<p>За всички останали случаи всяко наше меню има и <a href="/qr-menu">QR код</a>, а менюто може да се отвори и с директен линк. Така никой гост не остава без меню.</p>
<h2>NFC или QR</h2>
<table>
<thead><tr><th></th><th>NFC</th><th>QR код</th></tr></thead>
<tbody>
<tr><td>Как се отваря</td><td>Докосване с телефона</td><td>Камера и насочване към кода</td></tr>
<tr><td>Скорост</td><td>Почти мигновено</td><td>Няколко секунди</td></tr>
<tr><td>Работи на тъмно</td><td>Да</td><td>Зависи от светлината</td></tr>
<tr><td>Поддръжка</td><td>Повечето съвременни телефони</td><td>Почти всички телефони с камера</td></tr>
</tbody></table>
<p>Не е нужно да избирате: нашите менюта имат и двете. Повече за разликите – в статията <a href="/blog/qr-ili-nfc-menyu">QR или NFC меню</a>.</p>
<h2>Къде да поставите NFC менюта</h2>
<ul>
<li><strong>На масите</strong> – дървен таблет или 3D предмет, който кани госта да докосне</li>
<li><strong>В стаите</strong> – за <a href="/roomservice">рум сървис</a> и информация за хотела</li>
<li><strong>На бара, рецепцията и в СПА</strong> – дискретен NFC стикер върху всяка повърхност</li>
<li><strong>До басейна и на терасата</strong> – там, където хартиеното меню се мокри и губи</li>
</ul>
<h2>Какво се отваря след докосването</h2>
<p>Дигитално меню на езика на госта, със снимки, описания и алергени; AI асистент, който отговаря на въпроси; връзка към платформите за отзиви; и за хотели – поръчка до стаята и информация за хотела. Вие променяте всичко от контролния панел, а чипът никога не се препрограмира.</p>`,
      faq: [
        ["Има ли нужда от приложение?", "Не. Докосването отваря менюто директно в браузъра на телефона."],
        ["Трябва ли NFC чипът да се презарежда или препрограмира?", "Не. Чипът няма батерия и сочи към вашето дигитално меню. Когато промените менюто, промяната се вижда веднага."],
        ["Какво става с гости, чиито телефони нямат NFC?", "Всяко меню има и QR код, а може да се отвори и с директен линк."],
        ["Може ли NFC менюто да е с нашето лого?", "Да. Всяко меню се изработва по дизайн на вашия обект – с вашето лого, цветове и стил."],
      ],
      related: ["qr-menu", "wooden-menus", "roomservice", "prices"],
    },
    en: {
      title: "NFC Menu for Restaurants and Hotels - Tap to Order | TapMyMenu",
      description:
        "NFC menus: guests tap their phone on the table tablet and the menu opens instantly, no app. With a QR code for every phone. Made to your venue's design.",
      h1: "NFC menu: one tap to the menu",
      lead:
        "The tablet on the table or in the room has a small NFC chip inside. The guest taps their phone on it and the menu opens in the browser - faster than scanning a QR code, and with no app.",
      body: `
<h2>What an NFC menu is</h2>
<p>NFC (Near Field Communication) is the same technology you use to pay with your phone at the till. The chip in the menu has no battery - it simply passes the address of your digital menu to the phone when the phone is a few centimetres away.</p>
<p>That's why an NFC menu looks like a beautiful object on the table rather than a sticker with a code. The guest sees "Tap with your phone", taps, and is in the menu.</p>
<h2>Which phones support NFC</h2>
<p>Most modern smartphones have NFC. Recent iPhones read NFC tags without an extra app, and on Android NFC needs to be switched on in settings (it usually is, because it's also used for payments).</p>
<p>For everyone else, every menu we make also has a <a href="/en/qr-menu">QR code</a>, and the menu can be opened with a direct link too. No guest is left without a menu.</p>
<h2>NFC or QR</h2>
<table>
<thead><tr><th></th><th>NFC</th><th>QR code</th></tr></thead>
<tbody>
<tr><td>How it opens</td><td>Tap with the phone</td><td>Camera pointed at the code</td></tr>
<tr><td>Speed</td><td>Almost instant</td><td>A few seconds</td></tr>
<tr><td>Works in the dark</td><td>Yes</td><td>Depends on the light</td></tr>
<tr><td>Support</td><td>Most modern phones</td><td>Almost every phone with a camera</td></tr>
</tbody></table>
<p>You don't have to choose: our menus have both.</p>
<h2>Where to place NFC menus</h2>
<ul>
<li><strong>On tables</strong> - a wooden tablet or 3D piece that invites the guest to tap</li>
<li><strong>In rooms</strong> - for <a href="/en/roomservice">room service</a> and hotel information</li>
<li><strong>At the bar, reception and spa</strong> - a discreet NFC sticker on any surface</li>
<li><strong>By the pool and on the terrace</strong> - where paper menus get wet and lost</li>
</ul>
<h2>What opens after the tap</h2>
<p>A digital menu in the guest's language, with photos, descriptions and allergens; an AI assistant that answers questions; a link to the review platforms; and for hotels - ordering to the room and hotel information. You change everything from the control panel, and the chip never needs reprogramming.</p>`,
      faq: [
        ["Is an app needed?", "No. The tap opens the menu straight in the phone's browser."],
        ["Does the NFC chip need charging or reprogramming?", "No. The chip has no battery and points to your digital menu. When you change the menu, the change shows immediately."],
        ["What about guests whose phones have no NFC?", "Every menu also has a QR code, and it can be opened with a direct link too."],
        ["Can the NFC menu carry our logo?", "Yes. Every menu is made to your venue's design - with your logo, colours and style."],
      ],
      related: ["qr-menu", "wooden-menus", "roomservice", "prices"],
    },
    service: { bg: "NFC менюта за ресторанти и хотели", en: "NFC menus for restaurants and hotels" },
  },

  // ------------------------------------------------------------------ QR MENU
  "qr-menu": {
    bg: {
      title: "QR меню за ресторант – не PDF, а истинско меню | TapMyMenu",
      description:
        "QR меню, което се чете лесно на телефон: снимки, алергени, всеки език, цени, които сменяте за секунди. Не PDF. С NFC за още по-бързо отваряне.",
      h1: "QR меню, което гостите наистина използват",
      lead:
        "Повечето QR менюта водят до PDF, който трябва да се увеличава с два пръста. Нашето QR меню отваря истинско дигитално меню – подредено за телефон, на езика на госта и винаги актуално.",
      body: `
<h2>Проблемът с PDF менюто зад QR кода</h2>
<p>Сканирането на QR код е лесно. Проблемът е какво следва: снимка или PDF на хартиеното меню, с дребен шрифт, без снимки, само на български и с цени, които не са актуализирани от миналия сезон. Гостът се отказва и пита сервитьора.</p>
<h2>Какво отваря нашият QR код</h2>
<ul>
<li><strong>Меню, направено за телефон</strong> – категории, снимки, описания, ясни цени</li>
<li><strong>На езика на госта</strong> – менюто се показва автоматично на езика на телефона</li>
<li><strong>Алергени при всяко ястие</strong> – важни за гостите и изискване на законодателството (<a href="/blog/alergeni-v-menyuto">вижте кои са 14-те алергена</a>)</li>
<li><strong>Винаги актуално</strong> – сменяте цена или наличност от контролния панел и промяната се вижда веднага, без нов QR код</li>
<li><strong>AI асистент</strong> – отговаря на въпроси за менюто и обекта</li>
<li><strong>Отзиви</strong> – едно докосване до платформите за отзиви</li>
</ul>
<h2>QR код, който е красив</h2>
<p>QR кодът не е нужно да е стикер, залепен на масата. При нас той е гравиран върху <a href="/wooden-menus">дървен таблет или 3D предмет</a> в стила на вашия обект – заедно с <a href="/nfc-menu">NFC чип</a>, така че гостът може да избере дали да сканира, или просто да докосне.</p>
<h2>Как да изберете QR меню</h2>
<ol>
<li>Отворете менюто на телефона си. Чете ли се без увеличаване?</li>
<li>Сменете една цена. Колко време отнема и трябва ли нов QR код?</li>
<li>Отворете го с телефон на чужд език. Превежда ли се?</li>
<li>Има ли алергени и снимки?</li>
<li>Знаете ли колко хора го отварят и какво разглеждат?</li>
</ol>
<p>Ако отговорът на някой от тези въпроси е „не“, менюто губи гости. Вижте <a href="/clients">менютата на нашите клиенти</a> на живо.</p>`,
      faq: [
        ["Трябва ли нов QR код, когато сменя менюто?", "Не. QR кодът сочи към вашето дигитално меню, а промените от контролния панел се виждат веднага."],
        ["Работи ли QR менюто на всички телефони?", "Да, почти всички телефони с камера сканират QR код без допълнително приложение. Менюто се отваря в браузъра."],
        ["Може ли QR менюто да е на английски и други езици?", "Да. Менюто се показва на езика на телефона на госта."],
        ["Какво е по-добро – QR или NFC?", "Нашите менюта имат и двете: NFC за мигновено отваряне с докосване и QR код за всеки телефон."],
      ],
      related: ["nfc-menu", "restaurants", "wooden-menus", "prices"],
    },
    en: {
      title: "QR Code Menu for Restaurants - Not a PDF | TapMyMenu",
      description:
        "A QR menu that's easy to read on a phone: photos, allergens, every language, prices you change in seconds. Not a PDF. With NFC for even faster opening.",
      h1: "A QR menu guests actually use",
      lead:
        "Most QR menus lead to a PDF you have to pinch to zoom. Our QR menu opens a real digital menu - laid out for phones, in the guest's language and always up to date.",
      body: `
<h2>The problem with a PDF behind a QR code</h2>
<p>Scanning a QR code is easy. The problem is what comes next: a photo or PDF of the paper menu, tiny text, no pictures, only in the local language and with prices that haven't been updated since last season. The guest gives up and asks the waiter.</p>
<h2>What our QR code opens</h2>
<ul>
<li><strong>A menu made for phones</strong> - categories, photos, descriptions, clear prices</li>
<li><strong>In the guest's language</strong> - the menu appears in the phone's language automatically</li>
<li><strong>Allergens with every dish</strong> - important for guests and required by EU food-information rules</li>
<li><strong>Always current</strong> - change a price or availability in the control panel and it shows immediately, with no new QR code</li>
<li><strong>AI assistant</strong> - answers questions about the menu and the venue</li>
<li><strong>Reviews</strong> - one tap to the review platforms</li>
</ul>
<h2>A QR code that looks good</h2>
<p>A QR code doesn't have to be a sticker on the table. Ours is engraved on a <a href="/en/wooden-menus">wooden tablet or 3D piece</a> in your venue's style - together with an <a href="/en/nfc-menu">NFC chip</a>, so guests can scan or simply tap.</p>
<h2>How to choose a QR menu</h2>
<ol>
<li>Open the menu on your phone. Can you read it without zooming?</li>
<li>Change one price. How long does it take, and do you need a new QR code?</li>
<li>Open it on a phone set to another language. Does it translate?</li>
<li>Are there allergens and photos?</li>
<li>Do you know how many people open it and what they look at?</li>
</ol>
<p>If any answer is "no", the menu is losing guests. See <a href="/en/clients">our clients' menus</a> live.</p>`,
      faq: [
        ["Do I need a new QR code when I change the menu?", "No. The QR code points to your digital menu, and changes from the control panel show immediately."],
        ["Does the QR menu work on every phone?", "Yes, almost every phone with a camera scans QR codes without an extra app. The menu opens in the browser."],
        ["Can the QR menu be in English and other languages?", "Yes. The menu shows in the language of the guest's phone."],
        ["Which is better - QR or NFC?", "Our menus have both: NFC for instant opening with a tap, and a QR code for every phone."],
      ],
      related: ["nfc-menu", "restaurants", "wooden-menus", "prices"],
    },
    service: { bg: "QR менюта за ресторанти и хотели", en: "QR code menus for restaurants and hotels" },
  },

  // ------------------------------------------------------------------ WOODEN MENUS
  "wooden-menus": {
    bg: {
      title: "Дървени и 3D NFC менюта по дизайн на обекта | TapMyMenu",
      description:
        "Гравирани дървени таблети, 3D отпечатани предмети и NFC стикери с QR код – изработени с вашето лого, цветове и стил. Безплатен дизайн и посещение.",
      h1: "Дървени и 3D менюта по дизайн на вашия обект",
      lead:
        "Физическото меню е това, което гостът докосва. Затова го правим като част от интериора – гравирано дърво, 3D предмет във формата на вашия бранд или дискретен стикер – с NFC чип и QR код.",
      body: `
<h2>Три формата</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Дървен таблет</h3><p>Гравиран по ваш дизайн. Стои на масата или в стаята и сам кани госта да докосне. Подходящ за ресторанти, хотели и механи.</p></div>
<div class="tmm-card"><h3>3D предмет</h3><p>Форма, която отговаря на вашия бранд, с вграден NFC чип. Подходящ, когато искате менюто да е разпознаваемо и запомнящо се.</p></div>
<div class="tmm-card"><h3>NFC стикер</h3><p>Дискретен, за всяка повърхност – бар, рецепция, СПА, басейн. Подходящ там, където няма място за предмет.</p></div>
</div>
<h2>Изработени за вашия обект</h2>
<p>Всяко меню е уникално – с вашето лого, цветове и стил. Преди изработката получавате безплатен дизайн, който одобрявате. Може да комбинирате форматите: таблети на масите, 3D предмети в стаите и стикери на бара.</p>
<h2>Всяко меню има и NFC, и QR</h2>
<p>В менюто е вграден <a href="/nfc-menu">NFC чип</a> за отваряне с докосване, а <a href="/qr-menu">QR кодът</a> е за телефоните без NFC. И двата водят към едно и също дигитално меню, което променяте по всяко време от контролния панел. Физическото меню не се сменя, когато сменяте цените.</p>
<h2>Защо физическото меню има значение</h2>
<ul>
<li><strong>Гостът го забелязва.</strong> Красивият предмет на масата кани към действие, без персоналът да обяснява.</li>
<li><strong>Издържа.</strong> Не се мачка, не се мокри и не се губи като хартиеното меню.</li>
<li><strong>Продължава интериора.</strong> Изглежда като част от обекта, а не като временно решение.</li>
</ul>
<h2>От посещение до инсталирани менюта</h2>
<ol>
<li><strong>Посещение</strong> – идваме с мостри и показваме всичко на живо, около 30 минути</li>
<li><strong>Безплатен дизайн</strong> – подготвяме дизайн на вашето меню в стила на обекта</li>
<li><strong>Изработка</strong> – около 2 работни седмици след одобрение на дизайна</li>
<li><strong>Инсталация</strong> – поставяме менютата, обучаваме екипа и оставаме на линия 7 дни в седмицата</li>
</ol>`,
      faq: [
        ["Мога ли да видя мостри, преди да поръчам?", "Да. На безплатното посещение носим мостри и готов дизайн на вашето меню."],
        ["Колко време отнема изработката?", "Около 2 работни седмици след одобрение на дизайна."],
        ["Трябва ли да сменям менютата, когато сменя цените?", "Не. Физическото меню води към дигиталното, което променяте по всяко време от контролния панел."],
        ["Може ли да комбинирам различни формати?", "Да. Например дървени таблети на масите и NFC стикери на бара и рецепцията."],
      ],
      related: ["nfc-menu", "qr-menu", "roomservice", "prices"],
    },
    en: {
      title: "Wooden and 3D NFC Menus Made to Your Design | TapMyMenu",
      description:
        "Engraved wooden tablets, 3D-printed pieces and NFC stickers with a QR code - made with your logo, colours and style. Free design and on-site visit.",
      h1: "Wooden and 3D menus made to your venue's design",
      lead:
        "The physical menu is what guests touch. So we make it part of your interior - engraved wood, a 3D piece shaped to your brand or a discreet sticker - with an NFC chip and a QR code.",
      body: `
<h2>Three formats</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Wooden tablet</h3><p>Engraved to your design. It stands on the table or in the room and invites the guest to tap. Suits restaurants, hotels and taverns.</p></div>
<div class="tmm-card"><h3>3D piece</h3><p>A shape that fits your brand, with a built-in NFC chip. For when you want the menu to be recognisable and memorable.</p></div>
<div class="tmm-card"><h3>NFC sticker</h3><p>Discreet, for any surface - bar, reception, spa, pool. For places with no room for an object.</p></div>
</div>
<h2>Made for your venue</h2>
<p>Every menu is one of a kind - with your logo, colours and style. Before production you get a free design to approve. You can mix formats: tablets on tables, 3D pieces in rooms and stickers at the bar.</p>
<h2>Every menu has both NFC and QR</h2>
<p>An <a href="/en/nfc-menu">NFC chip</a> is built in for opening with a tap, and the <a href="/en/qr-menu">QR code</a> is for phones without NFC. Both lead to the same digital menu, which you change any time from the control panel. The physical menu never needs replacing when prices change.</p>
<h2>Why the physical menu matters</h2>
<ul>
<li><strong>Guests notice it.</strong> A beautiful object on the table invites action without staff explaining.</li>
<li><strong>It lasts.</strong> It doesn't crease, get wet or go missing like a paper menu.</li>
<li><strong>It continues your interior.</strong> It looks like part of the venue, not a temporary fix.</li>
</ul>
<h2>From visit to installed menus</h2>
<ol>
<li><strong>Visit</strong> - we come with samples and show everything live, about 30 minutes</li>
<li><strong>Free design</strong> - we prepare a design of your menu in your venue's style</li>
<li><strong>Production</strong> - about 2 business weeks after you approve the design</li>
<li><strong>Installation</strong> - we place the menus, train your team and stay on call 7 days a week</li>
</ol>`,
      faq: [
        ["Can I see samples before ordering?", "Yes. At the free visit we bring samples and a ready design of your menu."],
        ["How long does production take?", "About 2 business weeks after you approve the design."],
        ["Do I need new menus when prices change?", "No. The physical menu leads to the digital one, which you change any time from the control panel."],
        ["Can I mix different formats?", "Yes. For example wooden tablets on tables and NFC stickers at the bar and reception."],
      ],
      related: ["nfc-menu", "qr-menu", "roomservice", "prices"],
    },
    service: { bg: "Дървени и 3D NFC менюта по поръчка", en: "Custom wooden and 3D NFC menus" },
  },

  // ------------------------------------------------------------------ RESTAURANTS
  restaurants: {
    bg: {
      title: "Дигитално меню за ресторант – NFC и QR меню | TapMyMenu",
      description:
        "Дигитално меню за ресторант и кафене: на всеки език, със снимки и алергени, цени, които сменяте за секунди, повече отзиви и анализи. NFC и QR.",
      h1: "Дигитално меню за ресторант",
      lead:
        "Меню, което се показва на езика на всеки гост, сменя цените за секунди и води доволните гости към отзивите – отворено с докосване или QR код, без приложение.",
      body: `
<h2>Какво решава дигиталното меню</h2>
<table>
<thead><tr><th>Днес</th><th>С TapMyMenu</th></tr></thead>
<tbody>
<tr><td>Печатни менюта, които остаряват и се препечатват</td><td>Сменяте цени и ястия от телефона си за секунди</td></tr>
<tr><td>PDF меню с QR код, което трудно се чете на телефон</td><td>Удобно меню със снимки, описания и алергени</td></tr>
<tr><td>Персонал, който превежда менюто на чужденци</td><td>Всеки гост вижда менюто на своя език</td></tr>
<tr><td>Отзиви, за които никой не се сеща да помоли</td><td>Едно докосване води госта към платформите за отзиви</td></tr>
</tbody></table>
<h2>Как изглежда за госта</h2>
<p>Гостът докосва <a href="/wooden-menus">дървения таблет</a> на масата или сканира QR кода. Менюто се отваря в браузъра на телефона, на неговия език, подредено по категории, със снимки и цени. Избира, преди сервитьорът да дойде, а масата се обслужва по-бързо.</p>
<h2>Дизайн, който пасва на заведението</h2>
<p>Менюто не изглежда като шаблон. Имаме десетки дизайна – от класически и минималистични до тъмни, ретро и игриви – и ги настройваме с вашите цветове и шрифт. Разгледайте <a href="/clients">менютата на наши клиенти</a>: ресторанти, барове, механи, пицарии и сладкарници.</p>
<h2>Какво получавате</h2>
<ul>
<li><strong>Меню на всеки език</strong> – автоматично на езика на телефона на госта</li>
<li><strong>Контролен панел</strong> – ястия, цени, снимки и наличност по всяко време</li>
<li><strong>Алергени</strong> – при всяко ястие (<a href="/blog/alergeni-v-menyuto">какво изисква законодателството</a>)</li>
<li><strong>AI асистент</strong> – отговаря на въпросите на гостите, обучен само с информацията за обекта</li>
<li><strong>Повече отзиви</strong> – <a href="/blog/poveche-otzivi-v-google">как да ги получите честно</a></li>
<li><strong>Анализи</strong> – кои ястия се разглеждат най-много и как гостите отварят менюто</li>
<li><strong>Поддръжка 7 дни в седмицата</strong></li>
</ul>
<h2>За заведения с туристи</h2>
<p>В курортите голяма част от гостите не четат на български. Менюто на техния език намалява въпросите към персонала и грешките в поръчките. Прочетете повече в <a href="/blog/menyu-na-chuzhdi-ezitsi">меню на чужди езици без преводач</a>.</p>`,
      faq: [
        ["Подходящо ли е за малко кафене или бар?", "Да. Сред клиентите ни има кафенета, барове, пицарии и сладкарници, не само ресторанти и хотели."],
        ["Мога ли сам да сменям цените?", "Да. От контролния панел сменяте ястия, цени, снимки и наличност по всяко време."],
        ["Колко езика поддържате?", "Всички. Менюто се показва на езика на госта."],
        ["Трябва ли гостите да теглят приложение?", "Не. Менюто се отваря в браузъра след докосване или сканиране на QR кода."],
      ],
      related: ["digitalno-menyu-bar", "digitalno-menyu-plazh", "qr-menu", "nfc-menu", "clients"],
    },
    en: {
      title: "Digital Menu for Restaurants – NFC and QR | TapMyMenu",
      description:
        "A digital menu for restaurants and cafés: every language, photos and allergens, prices you change in seconds, more reviews and analytics. NFC and QR.",
      h1: "Digital menu for restaurants",
      lead:
        "A menu that shows in every guest's language, updates prices in seconds and leads happy guests to your reviews - opened with a tap or a QR code, with no app.",
      body: `
<h2>What a digital menu fixes</h2>
<table>
<thead><tr><th>Today</th><th>With TapMyMenu</th></tr></thead>
<tbody>
<tr><td>Printed menus that go out of date and get reprinted</td><td>Change prices and dishes from your phone in seconds</td></tr>
<tr><td>A PDF behind a QR code that's hard to read on a phone</td><td>An easy menu with photos, descriptions and allergens</td></tr>
<tr><td>Staff translating the menu for foreign guests</td><td>Every guest sees the menu in their own language</td></tr>
<tr><td>Reviews nobody remembers to ask for</td><td>One tap takes the guest to the review platforms</td></tr>
</tbody></table>
<h2>What the guest sees</h2>
<p>The guest taps the <a href="/en/wooden-menus">wooden tablet</a> on the table or scans the QR code. The menu opens in the phone's browser, in their language, sorted by category, with photos and prices. They decide before the waiter arrives, and tables turn faster.</p>
<h2>A design that fits your venue</h2>
<p>The menu doesn't look like a template. We have dozens of designs - from classic and minimal to dark, retro and playful - and set them up with your colours and font. Browse <a href="/en/clients">our clients' menus</a>: restaurants, bars, taverns, pizzerias and cake shops.</p>
<h2>What you get</h2>
<ul>
<li><strong>A menu in every language</strong> - automatically in the language of the guest's phone</li>
<li><strong>Control panel</strong> - dishes, prices, photos and availability any time</li>
<li><strong>Allergens</strong> - with every dish</li>
<li><strong>AI assistant</strong> - answers guests' questions, trained only on your venue's information</li>
<li><strong>More reviews</strong> - one tap to the review platforms</li>
<li><strong>Analytics</strong> - which dishes are viewed most and how guests open the menu</li>
<li><strong>Support 7 days a week</strong></li>
</ul>
<h2>For venues with tourists</h2>
<p>In resorts, many guests don't read Bulgarian. A menu in their language cuts questions to staff and mistakes in orders.</p>`,
      faq: [
        ["Does it suit a small café or bar?", "Yes. Our clients include cafés, bars, pizzerias and cake shops, not only restaurants and hotels."],
        ["Can I change prices myself?", "Yes. From the control panel you change dishes, prices, photos and availability at any time."],
        ["How many languages do you support?", "All of them. The menu shows in the guest's language."],
        ["Do guests need to download an app?", "No. The menu opens in the browser after a tap or a QR scan."],
      ],
      related: ["digitalno-menyu-bar", "digitalno-menyu-plazh", "qr-menu", "nfc-menu", "clients"],
    },
    service: { bg: "Дигитално меню за ресторанти, кафенета и барове", en: "Digital menu for restaurants, cafés and bars" },
  },

  // ------------------------------------------------------------------ PRIVACY
  // {{CONTROLLER}} is replaced with the company name/ЕИК from COMPANY_LEGAL_NAME /
  // COMPANY_EIK (site/layout.js); without them it shows "TapMyMenu".
  privacy: {
    plain: true,
    bg: {
      title: "Политика за поверителност | TapMyMenu",
      description:
        "Какви лични данни събира сайтът на TapMyMenu, защо, колко дълго ги пазим, с кого ги споделяме и как можете да упражните правата си.",
      h1: "Политика за поверителност",
      lead: "Кратко и ясно: какви данни събира сайтът tapmy.menu, за какво ги използваме и какви са вашите права.",
      body: `
<h2>Кой обработва данните</h2>
<p>Администратор на личните данни е {{CONTROLLER}}. Връзка: <a href="mailto:office@tapmy.menu">office@tapmy.menu</a>, телефон <a href="tel:+359878780915">+359 878 780 915</a>.</p>
<p>Тази политика се отнася за сайта на TapMyMenu: началната страница, продуктовите страници, цените, клиентите и блога.</p>
<h2>Какви данни събираме и защо</h2>
<h3>Заявка за посещение</h3>
<p>Когато попълните формата, получаваме вашето име, телефон, името на обекта и града. Използваме ги само за да се свържем с вас и да уговорим посещението. Основание: предприемане на стъпки по ваше искане преди сключване на договор (чл. 6, пар. 1, б. „б“ от ОРЗД).</p>
<h3>Запазване на час през Calendly</h3>
<p>Ако запазите час през календара, Calendly получава данните, които въведете там (например име, имейл и избрания час), и ни ги предава, за да проведем посещението. Основанието е същото като при формата.</p>
<h3>Когато ни пишете или се обадите</h3>
<p>Ако ни се обадите, пишете ни във Viber или по имейл, пазим кореспонденцията, за да отговорим и да проследим запитването.</p>
<h3>Анализ на посещенията (Google Analytics)</h3>
<p>Използваме Google Analytics 4, за да разберем кои страници се четат и кои бутони се натискат (например „Запазете посещение“ или телефона). Google Analytics записва бисквитки и събира данни като посетени страници, тип устройство и браузър, приблизително местоположение и откъде идвате. Не използваме данните за реклама и рекламните функции са изключени. Основание: законен интерес да подобряваме сайта (чл. 6, пар. 1, б. „е“ от ОРЗД).</p>
<p><strong>Можете да се откажете по всяко време</strong> чрез бутона „Откажи“ в лентата долу или чрез връзката „Бисквитки“ във футъра. След отказ Google Analytics не се зарежда във вашия браузър, а бисквитките му се изтриват.</p>
<h3>Технически данни</h3>
<p>Хостинг доставчикът ни обработва технически данни като IP адрес и време на заявката, за да работи сайтът и да е защитен. Шрифтовете на сайта се зареждат от Google Fonts, при което браузърът ви изпраща IP адреса си до Google.</p>
<h2>Бисквитки и локално съхранение</h2>
<table>
<tr><th>Име</th><th>От кого</th><th>За какво</th></tr>
<tr><td>_ga, _ga_*</td><td>Google Analytics</td><td>Разграничава посетителите за статистиката</td></tr>
<tr><td>tmm-consent</td><td>TapMyMenu (локално съхранение в браузъра)</td><td>Запомня дали сте приели или отказали анализа</td></tr>
</table>
<h2>С кого споделяме данните</h2>
<p>Не продаваме данни. Използваме доставчици, които ги обработват от наше име: Web3Forms (доставка на заявките от формата), Calendly (запазване на час), Google (Analytics и шрифтове) и Railway (хостинг на сайта). Някои от тях са извън Европейския съюз. В тези случаи предаването става с гаранциите, които допуска ОРЗД, например стандартни договорни клаузи на ЕС или Рамката за защита на данните ЕС–САЩ.</p>
<h2>Колко дълго пазим данните</h2>
<ul>
<li><strong>Заявки и кореспонденция:</strong> докато са нужни за уговаряне на посещението и до 2 години след последния контакт. Ако станете клиент, пазим ги според договора и счетоводното законодателство.</li>
<li><strong>Google Analytics:</strong> до 14 месеца, според настройките за съхранение в Google Analytics.</li>
</ul>
<h2>Вашите права</h2>
<p>Имате право на достъп до данните си, на коригиране, изтриване, ограничаване на обработването, преносимост и на възражение срещу обработване на основание законен интерес (включително анализа на посещенията). Пишете ни на <a href="mailto:office@tapmy.menu">office@tapmy.menu</a> и ще отговорим до един месец.</p>
<p>Имате право да подадете жалба до Комисията за защита на личните данни (<a href="https://www.cpdp.bg/" rel="noopener" target="_blank">cpdp.bg</a>).</p>
<h2>Промени</h2>
<p>Ако променим начина, по който обработваме данни, ще обновим тази страница.</p>
<p class="tmm-note">Последна промяна: 5 декември 2026 г.</p>`,
      faq: [],
      related: ["prices", "clients"],
    },
    en: {
      title: "Privacy policy | TapMyMenu",
      description:
        "What personal data the TapMyMenu website collects, why, how long we keep it, who we share it with and how you can exercise your rights.",
      h1: "Privacy policy",
      lead: "Short and clear: what data the tapmy.menu website collects, what we use it for and what your rights are.",
      body: `
<h2>Who processes the data</h2>
<p>The data controller is {{CONTROLLER}}. Contact: <a href="mailto:office@tapmy.menu">office@tapmy.menu</a>, phone <a href="tel:+359878780915">+359 878 780 915</a>.</p>
<p>This policy covers the TapMyMenu website: the homepage, product pages, prices, clients and the blog.</p>
<h2>What we collect and why</h2>
<h3>Visit requests</h3>
<p>When you fill in the form we receive your name, phone, venue name and town. We use them only to contact you and arrange the visit. Legal basis: steps taken at your request before entering into a contract (Art. 6(1)(b) GDPR).</p>
<h3>Booking through Calendly</h3>
<p>If you book a time in the calendar, Calendly receives the details you enter there (such as name, email and the chosen time) and passes them to us so we can hold the visit. The legal basis is the same as for the form.</p>
<h3>When you message or call us</h3>
<p>If you call us, message us on Viber or email us, we keep the correspondence to reply and follow up on your request.</p>
<h3>Visit analytics (Google Analytics)</h3>
<p>We use Google Analytics 4 to see which pages are read and which buttons are pressed (for example "Book a visit" or the phone link). Google Analytics sets cookies and collects data such as pages visited, device and browser type, approximate location and where you came from. We don't use the data for advertising, and advertising features are switched off. Legal basis: our legitimate interest in improving the website (Art. 6(1)(f) GDPR).</p>
<p><strong>You can opt out at any time</strong> with the "Opt out" button in the bar at the bottom or the "Cookies" link in the footer. After opting out, Google Analytics is not loaded in your browser and its cookies are deleted.</p>
<h3>Technical data</h3>
<p>Our hosting provider processes technical data such as IP address and request time to run and protect the website. The site's fonts load from Google Fonts, which means your browser sends its IP address to Google.</p>
<h2>Cookies and local storage</h2>
<table>
<tr><th>Name</th><th>Set by</th><th>Purpose</th></tr>
<tr><td>_ga, _ga_*</td><td>Google Analytics</td><td>Tells visitors apart for the statistics</td></tr>
<tr><td>tmm-consent</td><td>TapMyMenu (browser local storage)</td><td>Remembers whether you accepted or opted out of analytics</td></tr>
</table>
<h2>Who we share data with</h2>
<p>We don't sell data. We use providers that process it on our behalf: Web3Forms (delivering form requests), Calendly (booking), Google (Analytics and fonts) and Railway (website hosting). Some of them are outside the European Union. In those cases transfers rely on safeguards allowed by the GDPR, such as EU standard contractual clauses or the EU-US Data Privacy Framework.</p>
<h2>How long we keep data</h2>
<ul>
<li><strong>Requests and correspondence:</strong> as long as needed to arrange the visit and up to 2 years after the last contact. If you become a client, we keep them as the contract and accounting law require.</li>
<li><strong>Google Analytics:</strong> up to 14 months, according to the retention setting in Google Analytics.</li>
</ul>
<h2>Your rights</h2>
<p>You have the right to access your data, to have it corrected or erased, to restrict processing, to data portability and to object to processing based on legitimate interest (including visit analytics). Write to <a href="mailto:office@tapmy.menu">office@tapmy.menu</a> and we will reply within one month.</p>
<p>You have the right to lodge a complaint with the Bulgarian Commission for Personal Data Protection (<a href="https://www.cpdp.bg/en/" rel="noopener" target="_blank">cpdp.bg</a>).</p>
<h2>Changes</h2>
<p>If we change how we process data, we will update this page.</p>
<p class="tmm-note">Last updated: 5 December 2026.</p>`,
      faq: [],
      related: ["prices", "clients"],
    },
  },

  // ------------------------------------------------------------------ LOCAL PAGES
  // Only clients whose town was confirmed (name + phone in public listings, Dec 2026).
  "digitalno-menyu-blagoevgrad": {
    service: { bg: "Дигитални NFC и QR менюта за заведения и хотели в Благоевград", en: "Digital NFC and QR menus for venues and hotels in Blagoevgrad" },
    areaServed: { "@type": "City", name: "Blagoevgrad" },
    bg: {
      title: "Меню Благоевград – менюта на ресторанти и барове | TapMyMenu",
      description:
        "Меню Благоевград: разгледайте живите менюта на 13 ресторанта, бара и хотела в града. NFC и QR менюта от TapMyMenu и безплатно посещение за вашия обект.",
      h1: "Меню Благоевград: дигитални менюта на заведения и хотели",
      lead:
        "В Благоевград работим с барове, ресторанти, хотели, кафене, пицария и сладкарница. Разгледайте менютата им на живо и вижте как изглежда TapMyMenu в обект като вашия.",
      body: `
<h2>Менюта на заведения в Благоевград</h2>
<p>Всяко име води към истинското дигитално меню на обекта – точно каквото виждат гостите им, когато докоснат или сканират менюто на масата.</p>
<ul class="tmm-local-clients"><li><a href="/be-free"><strong>Bar Be Free</strong></a> – бар, кв. Струмско</li><li><a href="/havana"><strong>Хотел-Ресторант „Хавана“</strong></a> – хотел и ресторант</li><li><a href="/omon"><strong>Ресторант Омон</strong></a> – ресторант и хотелски комплекс</li><li><a href="/sakura"><strong>Sakura</strong></a> – ресторант</li><li><a href="/frame"><strong>Frame Bar & Food</strong></a> – бар и ресторант</li><li><a href="/eatalian"><strong>EATalian by Frame</strong></a> – италиански ресторант</li><li><a href="/desita"><strong>Bar & Dinner Desita</strong></a> – бар и ресторант</li><li><a href="/shery"><strong>Shery Bar & Dinner</strong></a> – бар и ресторант</li><li><a href="/sky"><strong>SKY Bar&Dinner</strong></a> – бар и ресторант</li><li><a href="/prokopovich"><strong>Сръбска скара „Прокопович“</strong></a> – скара</li><li><a href="/modo"><strong>MODO pizza e panini</strong></a> – пицария</li><li><a href="/ganache"><strong>Ganache Cake House</strong></a> – сладкарница</li><li><a href="/vision-cafe"><strong>Vision Cafe</strong></a> – кафене</li></ul>
<h2>Какво получава заведението</h2>
<ul>
<li><strong>Меню на езика на госта.</strong> Студентите и гостите от чужбина виждат менюто на своя език, със снимки и алергени, без сервитьорът да превежда.</li>
<li><strong>Цени и ястия, които сменяте сами.</strong> Обедно меню, промоция или ново ястие – променяте ги от телефона, без препечатване.</li>
<li><strong>Физическо меню в стила на обекта.</strong> Дървен таблет, 3D предмет или дискретен NFC стикер, всеки с QR код.</li>
<li><strong>Повече отзиви.</strong> Едно докосване води госта до платформите за отзиви, докато е още на масата.</li>
<li><strong>Рум сървис за хотелите.</strong> Гостите поръчват до стаята от телефона си.</li>
</ul>
<h2>Как започваме</h2>
<p>Идваме в обекта ви с мостри и готов дизайн на вашето меню – посещението е безплатно и отнема около 30 минути. След одобрение на дизайна изработката отнема около 2 работни седмици, а после инсталираме всичко и обучаваме екипа.</p>
<p>Вижте също <a href="/restaurants">дигиталното меню за ресторанти</a>, <a href="/roomservice">рум сървиса за хотели</a> и <a href="/prices">как се формира цената</a>.</p>`,
      faq: [
        ["Идвате ли на място в Благоевград?", "Да. Посещението с мостри и готов дизайн на вашето меню е безплатно и отнема около 30 минути."],
        ["Мога ли да видя истинско меню, преди да реша?", "Да. По-горе са живите менюта на наши клиенти в Благоевград – отворете което и да е от тях на телефона си."],
      ],
      related: ["restaurants", "roomservice", "clients", "prices"],
    },
    en: {
      title: "Blagoevgrad menus – restaurants, bars and hotels | TapMyMenu",
      description:
        "Menus in Blagoevgrad: browse the live menus of 13 restaurants, bars and hotels in the city. NFC and QR menus by TapMyMenu, and a free visit for your venue.",
      h1: "Blagoevgrad menus: digital menus of venues and hotels",
      lead:
        "In Blagoevgrad we work with bars, restaurants, hotels, a café, a pizzeria and a cake house. Browse their live menus and see what TapMyMenu looks like in a venue like yours.",
      body: `
<h2>Menus of venues in Blagoevgrad</h2>
<p>Each name opens the venue's real digital menu – exactly what their guests see when they tap or scan the menu on the table.</p>
<ul class="tmm-local-clients"><li><a href="/be-free"><strong>Bar Be Free</strong></a> – bar, Strumsko district</li><li><a href="/havana"><strong>Хотел-Ресторант „Хавана“</strong></a> – hotel and restaurant</li><li><a href="/omon"><strong>Ресторант Омон</strong></a> – restaurant and hotel complex</li><li><a href="/sakura"><strong>Sakura</strong></a> – restaurant</li><li><a href="/frame"><strong>Frame Bar & Food</strong></a> – bar and restaurant</li><li><a href="/eatalian"><strong>EATalian by Frame</strong></a> – Italian restaurant</li><li><a href="/desita"><strong>Bar & Dinner Desita</strong></a> – bar and restaurant</li><li><a href="/shery"><strong>Shery Bar & Dinner</strong></a> – bar and restaurant</li><li><a href="/sky"><strong>SKY Bar&Dinner</strong></a> – bar and restaurant</li><li><a href="/prokopovich"><strong>Сръбска скара „Прокопович“</strong></a> – grill</li><li><a href="/modo"><strong>MODO pizza e panini</strong></a> – pizzeria</li><li><a href="/ganache"><strong>Ganache Cake House</strong></a> – cake house</li><li><a href="/vision-cafe"><strong>Vision Cafe</strong></a> – café</li></ul>
<h2>What the venue gets</h2>
<ul>
<li><strong>A menu in the guest's language.</strong> Students and visitors from abroad see the menu in their own language, with photos and allergens, without the waiter translating.</li>
<li><strong>Prices and dishes you change yourself.</strong> Lunch menu, a special or a new dish – change them from your phone, no reprinting.</li>
<li><strong>A physical menu in your venue's style.</strong> A wooden tablet, a 3D printed piece or a discreet NFC sticker, each with a QR code.</li>
<li><strong>More reviews.</strong> One tap takes the guest to the review platforms while they're still at the table.</li>
<li><strong>Room service for hotels.</strong> Guests order to their room from their own phone.</li>
</ul>
<h2>How we start</h2>
<p>We come to your venue with samples and a ready design of your menu – the visit is free and takes about 30 minutes. After you approve the design, production takes about 2 business weeks, then we install everything and train your team.</p>
<p>See also the <a href="/en/restaurants">digital menu for restaurants</a>, <a href="/en/roomservice">room service for hotels</a> and <a href="/en/prices">how pricing works</a>.</p>`,
      faq: [
        ["Do you come to Blagoevgrad in person?", "Yes. The visit with samples and a ready design of your menu is free and takes about 30 minutes."],
        ["Can I see a real menu before I decide?", "Yes. Above are the live menus of our clients in Blagoevgrad – open any of them on your phone."],
      ],
      related: ["restaurants", "roomservice", "clients", "prices"],
    },
  },

  "digitalno-menyu-bansko": {
    service: { bg: "Дигитални NFC и QR менюта за заведения и хотели в Банско", en: "Digital NFC and QR menus for venues and hotels in Bansko" },
    areaServed: { "@type": "City", name: "Bansko" },
    bg: {
      title: "Меню Банско – менюта на механи и ресторанти | TapMyMenu",
      description:
        "Меню Банско: живите менюта на механи, ресторанти и къщи за гости в Банско и Добринище. NFC и QR менюта на езика на всеки турист, от TapMyMenu.",
      h1: "Меню Банско: дигитални менюта на механи, ресторанти и хотели",
      lead:
        "В Банско и Добринище менютата ни са на масите на механи, ресторанти и къщи за гости. Туристите разглеждат менюто на своя език, а вие сменяте цените за сезона за секунди.",
      body: `
<h2>Менюта на заведения в Банско и района</h2>
<p>Всяко име води към истинското дигитално меню на обекта – точно каквото виждат гостите, когато докоснат или сканират менюто.</p>
<ul class="tmm-local-clients"><li><a href="/kadiyata"><strong>Хан Кадията</strong></a> – хан и къща за гости</li><li><a href="/red-hot"><strong>Red Hot Bansko</strong></a> – стейкхаус и ресторант</li><li><a href="/banski-han"><strong>Механа Бански хан</strong></a> – механа</li><li><a href="/damyanitsa"><strong>Дамяница Bar & Dinner</strong></a> – бар и ресторант</li><li><a href="/babuch"><strong>Механа Бабуч</strong></a> – механа, Добринище</li></ul>
<blockquote>„Продуктът, който те предлагат, е много по-иновативен и лесен за ползване, но най-вече интересен за клиентите на ресторанта.“ – Ирена, Хан Кадията</blockquote>
<h2>Защо е полезно в курорт</h2>
<ul>
<li><strong>Гости от много държави.</strong> Менюто се показва на езика на телефона на госта, със снимки и алергени – без превод от персонала в най-натоварените вечери.</li>
<li><strong>Различни менюта за зимния и летния сезон.</strong> Сменяте ястия, цени и наличност от контролния панел, без да препечатвате менюта за всяка маса.</li>
<li><strong>Механа с характер.</strong> Гравираният дървен таблет пасва на традиционния интериор, а 3D предметът или NFC стикерът – на модерния.</li>
<li><strong>Рум сървис и информация за къщите за гости.</strong> Гостите поръчват до стаята и намират Wi-Fi, часове и правила на едно място.</li>
<li><strong>Повече отзиви от туристите.</strong> Едно докосване води госта до платформите за отзиви, докато е доволен.</li>
</ul>
<h2>Как започваме</h2>
<p>Идваме в обекта ви с мостри и готов дизайн на вашето меню – безплатно, около 30 минути. Изработката отнема около 2 работни седмици след одобрение на дизайна, така че планирайте преди началото на сезона.</p>
<p>Вижте също <a href="/wooden-menus">дървените и 3D менюта</a>, <a href="/roomservice">рум сървиса</a> и <a href="/blog/menyu-na-chuzhdi-ezitsi">менюто на чужди езици за туристи</a>.</p>`,
      faq: [
        ["Идвате ли на място в Банско?", "Да. Посещението с мостри и готов дизайн на вашето меню е безплатно и отнема около 30 минути."],
        ["Колко време преди сезона трябва да поръчам?", "Изработката отнема около 2 работни седмици след одобрение на дизайна, плюс инсталация. Свържете се с нас няколко седмици преди началото на сезона."],
      ],
      related: ["wooden-menus", "roomservice", "clients", "prices"],
    },
    en: {
      title: "Bansko menus – taverns, restaurants and hotels | TapMyMenu",
      description:
        "Menus in Bansko: the live menus of taverns, restaurants and guest houses in Bansko and Dobrinishte. NFC and QR menus in every tourist's language, by TapMyMenu.",
      h1: "Bansko menus: digital menus of taverns, restaurants and hotels",
      lead:
        "In Bansko and Dobrinishte our menus are on the tables of taverns, restaurants and guest houses. Tourists read the menu in their own language, and you change seasonal prices in seconds.",
      body: `
<h2>Menus of venues in Bansko and the area</h2>
<p>Each name opens the venue's real digital menu – exactly what guests see when they tap or scan the menu.</p>
<ul class="tmm-local-clients"><li><a href="/kadiyata"><strong>Хан Кадията</strong></a> – inn and guest house</li><li><a href="/red-hot"><strong>Red Hot Bansko</strong></a> – steakhouse and restaurant</li><li><a href="/banski-han"><strong>Механа Бански хан</strong></a> – traditional tavern</li><li><a href="/damyanitsa"><strong>Дамяница Bar & Dinner</strong></a> – bar and restaurant</li><li><a href="/babuch"><strong>Механа Бабуч</strong></a> – traditional tavern, Dobrinishte</li></ul>
<blockquote>"The product they offer is far more innovative and easy to use, and above all interesting for the restaurant's guests." – Irena, Han Kadiyata (translated from Bulgarian)</blockquote>
<h2>Why it helps in a resort</h2>
<ul>
<li><strong>Guests from many countries.</strong> The menu shows in the language of the guest's phone, with photos and allergens – no translating by staff on the busiest evenings.</li>
<li><strong>Different menus for winter and summer.</strong> Change dishes, prices and availability from the control panel, without reprinting menus for every table.</li>
<li><strong>A tavern with character.</strong> An engraved wooden tablet suits a traditional interior; a 3D piece or an NFC sticker suits a modern one.</li>
<li><strong>Room service and information for guest houses.</strong> Guests order to the room and find Wi-Fi, hours and house rules in one place.</li>
<li><strong>More reviews from tourists.</strong> One tap takes the guest to the review platforms while they're happy.</li>
</ul>
<h2>How we start</h2>
<p>We come to your venue with samples and a ready design of your menu – free, about 30 minutes. Production takes about 2 business weeks after you approve the design, so plan ahead of the season.</p>
<p>See also <a href="/en/wooden-menus">wooden and 3D menus</a>, <a href="/en/roomservice">room service</a> and <a href="/blog/menyu-na-chuzhdi-ezitsi">menus in foreign languages for tourists</a> (Bulgarian).</p>`,
      faq: [
        ["Do you come to Bansko in person?", "Yes. The visit with samples and a ready design of your menu is free and takes about 30 minutes."],
        ["How long before the season should I order?", "Production takes about 2 business weeks after the design is approved, plus installation. Get in touch a few weeks before the season starts."],
      ],
      related: ["wooden-menus", "roomservice", "clients", "prices"],
    },
  },

  "digitalno-menyu-chernomorie": {
    service: { bg: "Дигитални NFC и QR менюта за заведения и хотели по Черноморието", en: "Digital NFC and QR menus for venues and hotels on the Black Sea coast" },
    areaServed: [
      { "@type": "City", name: "Sunny Beach" },
      { "@type": "City", name: "Sveti Vlas" },
      { "@type": "City", name: "Primorsko" },
    ],
    bg: {
      title: "Меню Слънчев бряг, Свети Влас, Приморско | TapMyMenu",
      description:
        "Меню Слънчев бряг, Свети Влас и Приморско: живите менюта на ресторанти, барове и пицарии по Черноморието. NFC и QR менюта от TapMyMenu.",
      h1: "Меню Слънчев бряг, Свети Влас и Приморско: дигитални менюта на заведения",
      lead:
        "В Слънчев бряг, Свети Влас и Приморско менютата ни са на масите на ресторанти, барове и пицарии. Туристите разглеждат менюто на своя език, а вие сменяте цените за сезона за секунди.",
      body: `
<h2>Менюта на заведения по Черноморието</h2>
<p>Всяко име води към истинското дигитално меню на обекта – точно каквото виждат гостите, когато докоснат или сканират менюто на масата.</p>
<ul class="tmm-local-clients"><li><a href="/jacks"><strong>Jacks Restaurant & Bar</strong></a> – ресторант и бар, Слънчев бряг</li><li><a href="/saloon"><strong>SALOON</strong></a> – бар, Свети Влас</li><li><a href="/pataya"><strong>Pataya Good Food & Pizza</strong></a> – пицария, Приморско</li><li><a href="/stil"><strong>Бистро „Стил“</strong></a> – ресторант, Приморско</li></ul>
<h2>Защо е полезно на морето</h2>
<ul>
<li><strong>Туристи от много държави.</strong> Менюто се показва на езика на телефона на госта, със снимки и алергени – без превод от персонала в най-натоварените вечери.</li>
<li><strong>Цени и меню за сезона.</strong> Сменяте ястия, цени и наличност от контролния панел, без да препечатвате менюта за всяка маса.</li>
<li><strong>Менюта, които издържат на терасата.</strong> Гравиран дървен таблет, 3D предмет или NFC стикер вместо хартия, която се мокри и цапа.</li>
<li><strong>По-бързи маси в пиковите часове.</strong> Гостите избират, преди сервитьорът да дойде.</li>
<li><strong>Повече отзиви от туристите.</strong> Едно докосване води госта до платформите за отзиви, докато е доволен.</li>
<li><strong>Рум сървис за хотелите.</strong> Гостите поръчват до стаята от телефона си.</li>
</ul>
<h2>Как започваме</h2>
<p>Идваме в обекта ви с мостри и готов дизайн на вашето меню – безплатно, около 30 минути. Изработката отнема около 2 работни седмици след одобрение на дизайна, затова планирайте преди началото на сезона.</p>
<p>Вижте също <a href="/restaurants">дигиталното меню за ресторанти</a>, <a href="/roomservice">рум сървиса за хотели</a> и <a href="/blog/menyu-na-chuzhdi-ezitsi">менюто на чужди езици за туристи</a>.</p>`,
      faq: [
        ["Идвате ли на място по Черноморието?", "Да. Посещението с мостри и готов дизайн на вашето меню е безплатно и отнема около 30 минути."],
        ["Колко време преди сезона трябва да поръчам?", "Изработката отнема около 2 работни седмици след одобрение на дизайна, плюс инсталация. Свържете се с нас няколко седмици преди началото на сезона."],
      ],
      related: ["restaurants", "roomservice", "clients", "prices"],
    },
    en: {
      title: "Sunny Beach, Sveti Vlas, Primorsko menus | TapMyMenu",
      description:
        "Menus in Sunny Beach, Sveti Vlas and Primorsko: the live menus of restaurants, bars and pizzerias on the Black Sea coast. NFC and QR menus by TapMyMenu.",
      h1: "Sunny Beach, Sveti Vlas and Primorsko menus: digital menus of venues",
      lead:
        "In Sunny Beach, Sveti Vlas and Primorsko our menus are on the tables of restaurants, bars and pizzerias. Tourists read the menu in their own language, and you change seasonal prices in seconds.",
      body: `
<h2>Menus of venues on the Black Sea coast</h2>
<p>Each name opens the venue's real digital menu – exactly what guests see when they tap or scan the menu on the table.</p>
<ul class="tmm-local-clients"><li><a href="/jacks"><strong>Jacks Restaurant & Bar</strong></a> – restaurant and bar, Sunny Beach</li><li><a href="/saloon"><strong>SALOON</strong></a> – bar, Sveti Vlas</li><li><a href="/pataya"><strong>Pataya Good Food & Pizza</strong></a> – pizzeria, Primorsko</li><li><a href="/stil"><strong>Бистро „Стил“</strong></a> – restaurant, Primorsko</li></ul>
<h2>Why it helps at the seaside</h2>
<ul>
<li><strong>Tourists from many countries.</strong> The menu shows in the language of the guest's phone, with photos and allergens – no translating by staff on the busiest evenings.</li>
<li><strong>Prices and menus for the season.</strong> Change dishes, prices and availability from the control panel, without reprinting menus for every table.</li>
<li><strong>Menus that survive the terrace.</strong> An engraved wooden tablet, a 3D piece or an NFC sticker instead of paper that gets wet and dirty.</li>
<li><strong>Faster tables at peak times.</strong> Guests decide before the waiter arrives.</li>
<li><strong>More reviews from tourists.</strong> One tap takes the guest to the review platforms while they're happy.</li>
<li><strong>Room service for hotels.</strong> Guests order to their room from their own phone.</li>
</ul>
<h2>How we start</h2>
<p>We come to your venue with samples and a ready design of your menu – free, about 30 minutes. Production takes about 2 business weeks after you approve the design, so plan ahead of the season.</p>
<p>See also the <a href="/en/restaurants">digital menu for restaurants</a>, <a href="/en/roomservice">room service for hotels</a> and <a href="/blog/menyu-na-chuzhdi-ezitsi">menus in foreign languages for tourists</a> (Bulgarian).</p>`,
      faq: [
        ["Do you come to the coast in person?", "Yes. The visit with samples and a ready design of your menu is free and takes about 30 minutes."],
        ["How long before the season should I order?", "Production takes about 2 business weeks after the design is approved, plus installation. Get in touch a few weeks before the season starts."],
      ],
      related: ["restaurants", "roomservice", "clients", "prices"],
    },
  },

  "digitalno-menyu-sofia": {
    service: { bg: "Дигитални NFC и QR менюта за ресторанти и хотели в София", en: "Digital NFC and QR menus for restaurants and hotels in Sofia" },
    areaServed: { "@type": "City", name: "Sofia" },
    bg: {
      title: "Меню София – менюта на ресторанти и барове | TapMyMenu",
      description:
        "Меню София: разгледайте живите менюта на ресторанти, барове и хотел в София. NFC и QR менюта от TapMyMenu и безплатно посещение за вашия обект.",
      h1: "Меню София: дигитални менюта на ресторанти и хотели",
      lead:
        "В София менютата ни са на масите на хотел с ресторант и на барове и ресторанти. Гостите разглеждат менюто на своя език, а вие сменяте ястия и цени за секунди.",
      body: `
<h2>Менюта на заведения в София</h2>
<p>Всяко име води към истинското дигитално меню на обекта – точно каквото виждат гостите, когато докоснат или сканират менюто на масата.</p>
<ul class="tmm-local-clients"><li><a href="/merul"><strong>Hotel & Restaurant Europe Merul</strong></a> – хотел и ресторант, Гео Милев</li><li><a href="/plate"><strong>Plate Bar & Restaurant</strong></a> – бар и ресторант</li><li><a href="/nargileto"><strong>NARGILETO Bar & Dinner</strong></a> – бар и ресторант</li></ul>
<blockquote>„Георги и екипът дойдоха при нас, направиха дизайна и инсталираха всичко, без да спират работата ни.“ – Роси, Merul</blockquote>
<h2>Какво получава обектът</h2>
<ul>
<li><strong>Меню на езика на госта.</strong> Чуждестранните гости и бизнес пътуващите виждат менюто на своя език, със снимки и алергени, без сервитьорът да превежда.</li>
<li><strong>Рум сървис за хотелите.</strong> Гостите поръчват до стаята от телефона си, без обаждане до рецепцията, и намират Wi-Fi и информацията за хотела на едно място.</li>
<li><strong>Цени и ястия, които сменяте сами.</strong> Обедно меню, сезонни ястия или нова цена – от контролния панел, без препечатване.</li>
<li><strong>Физическо меню в стила на обекта.</strong> Дървен таблет, 3D предмет или дискретен NFC стикер, всеки с QR код.</li>
<li><strong>Повече отзиви.</strong> Едно докосване води госта до платформите за отзиви, докато е доволен.</li>
</ul>
<h2>Как започваме</h2>
<p>Идваме в обекта ви с мостри и готов дизайн на вашето меню – посещението е безплатно и отнема около 30 минути. След одобрение на дизайна изработката отнема около 2 работни седмици, а после инсталираме всичко и обучаваме екипа.</p>
<p>Вижте също <a href="/roomservice">рум сървиса за хотели</a>, <a href="/restaurants">дигиталното меню за ресторанти</a> и <a href="/prices">как се формира цената</a>.</p>`,
      faq: [
        ["Идвате ли на място в София?", "Да. Посещението с мостри и готов дизайн на вашето меню е безплатно и отнема около 30 минути."],
        ["Работите ли и с хотели, или само с ресторанти?", "И с двете. В хотелите менюто е и в стаите – за рум сървис и информация за хотела."],
      ],
      related: ["roomservice", "restaurants", "clients", "prices"],
    },
    en: {
      title: "Sofia menus – restaurants, bars and hotels | TapMyMenu",
      description:
        "Menus in Sofia: browse the live menus of restaurants, bars and a hotel in Sofia. NFC and QR menus by TapMyMenu, and a free visit for your own venue.",
      h1: "Sofia menus: digital menus of restaurants and hotels",
      lead:
        "In Sofia our menus are on the tables of a hotel restaurant and of bars and restaurants. Guests read the menu in their own language, and you change dishes and prices in seconds.",
      body: `
<h2>Menus of venues in Sofia</h2>
<p>Each name opens the venue's real digital menu – exactly what guests see when they tap or scan the menu on the table.</p>
<ul class="tmm-local-clients"><li><a href="/merul"><strong>Hotel & Restaurant Europe Merul</strong></a> – hotel and restaurant, Geo Milev</li><li><a href="/plate"><strong>Plate Bar & Restaurant</strong></a> – bar and restaurant</li><li><a href="/nargileto"><strong>NARGILETO Bar & Dinner</strong></a> – bar and restaurant</li></ul>
<blockquote>"Georgi and the team came to us, made the design and installed everything without stopping our work." – Rosi, Merul (translated from Bulgarian)</blockquote>
<h2>What the venue gets</h2>
<ul>
<li><strong>A menu in the guest's language.</strong> Foreign visitors and business travellers see the menu in their own language, with photos and allergens, without the waiter translating.</li>
<li><strong>Room service for hotels.</strong> Guests order to their room from their own phone without calling reception, and find Wi-Fi and hotel information in one place.</li>
<li><strong>Prices and dishes you change yourself.</strong> Lunch menu, seasonal dishes or a new price – from the control panel, no reprinting.</li>
<li><strong>A physical menu in your venue's style.</strong> A wooden tablet, a 3D printed piece or a discreet NFC sticker, each with a QR code.</li>
<li><strong>More reviews.</strong> One tap takes the guest to the review platforms while they're happy.</li>
</ul>
<h2>How we start</h2>
<p>We come to your venue with samples and a ready design of your menu – the visit is free and takes about 30 minutes. After you approve the design, production takes about 2 business weeks, then we install everything and train your team.</p>
<p>See also <a href="/en/roomservice">room service for hotels</a>, the <a href="/en/restaurants">digital menu for restaurants</a> and <a href="/en/prices">how pricing works</a>.</p>`,
      faq: [
        ["Do you come to Sofia in person?", "Yes. The visit with samples and a ready design of your menu is free and takes about 30 minutes."],
        ["Do you work with hotels or only restaurants?", "Both. In hotels the menu is in the rooms too – for room service and hotel information."],
      ],
      related: ["roomservice", "restaurants", "clients", "prices"],
    },
  },

  // ------------------------------------------------------------------ BAR
  "digitalno-menyu-bar": {
    service: { bg: "Дигитално NFC и QR меню за бар", en: "Digital NFC and QR menu for bars" },
    bg: {
      title: "Дигитално меню за бар – коктейли и цени за секунди | TapMyMenu",
      description:
        "Дигитално меню за бар: коктейли, напитки и храна на езика на всеки гост, цени за happy hour за секунди, NFC и QR без приложение. Вижте менютата на 9 бара.",
      h1: "Дигитално меню за бар",
      lead:
        "Коктейлите, напитките и храната на телефона на госта – на неговия език, със снимки, отворени с едно докосване или QR код. Цените и промоциите сменяте сами, по всяко време.",
      body: `
<h2>Защо барът има нужда от различно меню</h2>
<p>В бара менюто се сменя по-често от в ресторанта: нови коктейли, сезонни напитки, happy hour, вечери с DJ, промоции за групи. Хартиеното меню остарява за седмица, а дъската зад бара не се вижда от всяка маса.</p>
<p>Вечер светлината е слаба и гостите не искат да чакат сервитьора, за да попитат какво има в коктейла. Дигиталното меню решава и двете: винаги е актуално и всеки го разглежда от своя телефон.</p>
<h2>Какво получава барът</h2>
<ul>
<li><strong>Коктейли със снимки и съставки.</strong> Гостът вижда как изглежда напитката и какво съдържа, преди да поръча.</li>
<li><strong>Промоции и happy hour за секунди.</strong> Сменяте цена, добавяте промоция или скривате нещо, което е свършило – от контролния панел, без препечатване.</li>
<li><strong>Меню на езика на госта.</strong> Чуждестранните гости и туристите четат менюто на своя език, без персоналът да превежда през музиката.</li>
<li><strong>NFC докосване.</strong> Гостът доближава телефона до таблета или стикера и менюто се отваря – без да насочва камерата към QR код на тъмно. QR кодът остава за телефоните без NFC.</li>
<li><strong>Меню в стила на бара.</strong> Дървен таблет на масата, 3D предмет с вашето лого или дискретен NFC стикер на бар плота.</li>
<li><strong>Повече отзиви.</strong> Едно докосване води госта до платформите за отзиви, докато е в добро настроение.</li>
<li><strong>Анализи.</strong> Виждате кои напитки се разглеждат най-много и как гостите отварят менюто.</li>
</ul>
<h2>Барове, които вече работят с TapMyMenu</h2>
<p>Отворете което и да е меню на телефона си – точно това виждат гостите им.</p>
<ul class="tmm-local-clients"><li><a href="/be-free"><strong>Bar Be Free</strong></a> – Благоевград</li><li><a href="/saloon"><strong>SALOON</strong></a> – Свети Влас</li><li><a href="/jacks"><strong>Jacks Restaurant & Bar</strong></a> – Слънчев бряг</li><li><a href="/nargileto"><strong>NARGILETO Bar & Dinner</strong></a> – София</li><li><a href="/damyanitsa"><strong>Дамяница Bar & Dinner</strong></a> – Банско</li><li><a href="/frame"><strong>Frame Bar & Food</strong></a> – Благоевград</li><li><a href="/desita"><strong>Bar & Dinner Desita</strong></a> – Благоевград</li><li><a href="/shery"><strong>Shery Bar & Dinner</strong></a> – Благоевград</li><li><a href="/sky"><strong>SKY Bar&Dinner</strong></a> – Благоевград</li></ul>
<h2>Как започваме</h2>
<p>Идваме в бара ви с мостри и готов дизайн на вашето меню – безплатно, около 30 минути. Изработката отнема около 2 работни седмици след одобрение на дизайна, после инсталираме всичко и показваме на екипа как работи.</p>
<p>Вижте също <a href="/nfc-menu">NFC менюто</a>, <a href="/wooden-menus">дървените и 3D менюта</a> и <a href="/prices">как се формира цената</a>.</p>`,
      faq: [
        ["Мога ли да сменям цените само за happy hour?", "Да. Цените и промоциите сменяте от контролния панел по всяко време, а промяната се вижда веднага в менюто на гостите."],
        ["Трябва ли гостите да теглят приложение?", "Не. Докосват таблета или стикера с телефона, или сканират QR кода, и менюто се отваря в браузъра."],
        ["Подходящо ли е за малък бар?", "Да. Броят менюта и модулите се определят според обекта – може да започнете само с масите или само с бар плота."],
      ],
      related: ["nfc-menu", "wooden-menus", "restaurants", "digitalno-menyu-plazh"],
    },
    en: {
      title: "Digital Menu for Bars – Cocktails and Prices | TapMyMenu",
      description:
        "A digital menu for bars: cocktails, drinks and food in every guest's language, happy hour prices in seconds, NFC and QR with no app. See the menus of 9 bars.",
      h1: "Digital menu for bars",
      lead:
        "Cocktails, drinks and food on the guest's phone – in their language, with photos, opened with a tap or a QR code. You change prices and specials yourself, any time.",
      body: `
<h2>Why a bar needs a different menu</h2>
<p>A bar's menu changes more often than a restaurant's: new cocktails, seasonal drinks, happy hour, DJ nights, group offers. A printed menu is out of date within a week, and the board behind the bar isn't readable from every table.</p>
<p>In the evening the light is low and guests don't want to wait for a waiter to ask what's in a cocktail. A digital menu solves both: it's always current and everyone reads it on their own phone.</p>
<h2>What the bar gets</h2>
<ul>
<li><strong>Cocktails with photos and ingredients.</strong> Guests see what the drink looks like and what's in it before they order.</li>
<li><strong>Specials and happy hour in seconds.</strong> Change a price, add a special or hide something that's sold out – from the control panel, no reprinting.</li>
<li><strong>A menu in the guest's language.</strong> Foreign guests and tourists read the menu in their own language, without staff translating over the music.</li>
<li><strong>NFC tap.</strong> The guest holds the phone to the tablet or sticker and the menu opens – no aiming a camera at a QR code in the dark. The QR code stays for phones without NFC.</li>
<li><strong>A menu in your bar's style.</strong> A wooden tablet on the table, a 3D piece with your logo or a discreet NFC sticker on the counter.</li>
<li><strong>More reviews.</strong> One tap takes the guest to the review platforms while they're in a good mood.</li>
<li><strong>Analytics.</strong> See which drinks get the most views and how guests open the menu.</li>
</ul>
<h2>Bars already using TapMyMenu</h2>
<p>Open any of these menus on your phone – it's exactly what their guests see.</p>
<ul class="tmm-local-clients"><li><a href="/be-free"><strong>Bar Be Free</strong></a> – Blagoevgrad</li><li><a href="/saloon"><strong>SALOON</strong></a> – Sveti Vlas</li><li><a href="/jacks"><strong>Jacks Restaurant & Bar</strong></a> – Sunny Beach</li><li><a href="/nargileto"><strong>NARGILETO Bar & Dinner</strong></a> – Sofia</li><li><a href="/damyanitsa"><strong>Дамяница Bar & Dinner</strong></a> – Bansko</li><li><a href="/frame"><strong>Frame Bar & Food</strong></a> – Blagoevgrad</li><li><a href="/desita"><strong>Bar & Dinner Desita</strong></a> – Blagoevgrad</li><li><a href="/shery"><strong>Shery Bar & Dinner</strong></a> – Blagoevgrad</li><li><a href="/sky"><strong>SKY Bar&Dinner</strong></a> – Blagoevgrad</li></ul>
<h2>How we start</h2>
<p>We come to your bar with samples and a ready design of your menu – free, about 30 minutes. Production takes about 2 business weeks after you approve the design, then we install everything and show your team how it works.</p>
<p>See also the <a href="/en/nfc-menu">NFC menu</a>, <a href="/en/wooden-menus">wooden and 3D menus</a> and <a href="/en/prices">how pricing works</a>.</p>`,
      faq: [
        ["Can I change prices just for happy hour?", "Yes. You change prices and specials from the control panel at any time, and guests see the change in the menu straight away."],
        ["Do guests need to download an app?", "No. They tap the tablet or sticker with their phone, or scan the QR code, and the menu opens in the browser."],
        ["Does it suit a small bar?", "Yes. The number of menus and modules depends on your venue – you can start with just the tables or just the counter."],
      ],
      related: ["nfc-menu", "wooden-menus", "restaurants", "digitalno-menyu-plazh"],
    },
  },

  // ------------------------------------------------------------------ BEACH
  "digitalno-menyu-plazh": {
    service: { bg: "Дигитално NFC и QR меню за плажен бар", en: "Digital NFC and QR menu for beach bars" },
    bg: {
      title: "Дигитално меню за плаж и плажен бар | TapMyMenu",
      description:
        "Дигитално меню за плаж и плажен бар: туристите разглеждат менюто на своя език от телефона, вие сменяте цените за сезона за секунди. NFC и QR, без хартия.",
      h1: "Дигитално меню за плаж и плажен бар",
      lead:
        "На плажа хартиеното меню се мокри, цапа и отлита, а туристите говорят десетки езици. С TapMyMenu менюто е на телефона на госта – на неговия език, отворено с докосване или QR код.",
      body: `
<h2>Проблемът с менюто на плажа</h2>
<p>Плажният бар работи в най-трудните условия за менюто: слънце, вода, пясък и вятър. Ламинираните листове се износват за един сезон, а цените по тях често вече не са актуални. Гостите на шезлонгите са от много държави и рядко четат на български.</p>
<h2>Как работи дигиталното меню на плажа</h2>
<ol>
<li><strong>Гостът докосва или сканира.</strong> NFC стикер или QR код на масата, бара или чадъра отваря менюто в браузъра на телефона – без приложение.</li>
<li><strong>Разглежда на своя език.</strong> Менюто се показва автоматично на езика на телефона, със снимки на коктейлите, храната и цените.</li>
<li><strong>Вие сменяте менюто по всяко време.</strong> Нов коктейл, цена за сезона или нещо, което е свършило – от контролния панел, без да печатате нищо.</li>
</ol>
<h2>Какво получава плажният бар</h2>
<ul>
<li><strong>Без хартия, която се мокри и цапа.</strong> Менюто е на телефона на госта, а на място остава само стикерът или таблетът с QR код.</li>
<li><strong>Меню на всеки език.</strong> По-малко въпроси към персонала и по-малко грешки в поръчките в пиковите часове.</li>
<li><strong>Цени за сезона за секунди.</strong> Различни цени за юни и август, промоции за залеза – сменяте ги сами.</li>
<li><strong>Повече отзиви от туристите.</strong> Едно докосване води госта до платформите за отзиви, докато е доволен – а туристите избират плаж и по отзивите.</li>
<li><strong>Анализи.</strong> Виждате кои напитки и ястия се разглеждат най-много през сезона.</li>
</ul>
<h2>Кога да поръчате</h2>
<p>Изработката отнема около 2 работни седмици след одобрение на дизайна, плюс инсталацията. Затова е добре да се свържете с нас няколко седмици преди откриването на плажа. Посещението с мостри и готов дизайн е безплатно и отнема около 30 минути.</p>
<p>Вижте менютата на нашите клиенти <a href="/digitalno-menyu-chernomorie">по Черноморието</a>, както и <a href="/digitalno-menyu-bar">дигиталното меню за бар</a> и <a href="/blog/menyu-na-chuzhdi-ezitsi">менюто на чужди езици за туристи</a>.</p>`,
      faq: [
        ["Трябва ли гостите да теглят приложение?", "Не. Докосват стикера с телефона или сканират QR кода и менюто се отваря в браузъра."],
        ["Мога ли да сменям цените през сезона?", "Да. Цени, ястия и наличност сменяте от контролния панел по всяко време, а гостите виждат промяната веднага."],
        ["Колко време преди сезона трябва да поръчам?", "Изработката отнема около 2 работни седмици след одобрение на дизайна, плюс инсталация. Свържете се с нас няколко седмици преди откриването."],
      ],
      related: ["digitalno-menyu-bar", "digitalno-menyu-chernomorie", "nfc-menu", "prices"],
    },
    en: {
      title: "Digital Menu for Beaches and Beach Bars | TapMyMenu",
      description:
        "A digital menu for beaches and beach bars: tourists read the menu in their own language on their phone, and you change seasonal prices in seconds. NFC and QR.",
      h1: "Digital menu for beaches and beach bars",
      lead:
        "On the beach a paper menu gets wet, dirty and blown away, and tourists speak dozens of languages. With TapMyMenu the menu is on the guest's phone – in their language, opened with a tap or a QR code.",
      body: `
<h2>The problem with menus on the beach</h2>
<p>A beach bar is the hardest place for a menu: sun, water, sand and wind. Laminated sheets wear out within a season, and the prices on them are often already out of date. Guests on the sunbeds come from many countries and rarely read Bulgarian.</p>
<h2>How a digital menu works on the beach</h2>
<ol>
<li><strong>The guest taps or scans.</strong> An NFC sticker or QR code on the table, the bar or the umbrella opens the menu in the phone's browser – no app.</li>
<li><strong>They read it in their language.</strong> The menu shows automatically in the phone's language, with photos of cocktails, food and prices.</li>
<li><strong>You change the menu any time.</strong> A new cocktail, a seasonal price or something sold out – from the control panel, nothing to print.</li>
</ol>
<h2>What the beach bar gets</h2>
<ul>
<li><strong>No paper to get wet and dirty.</strong> The menu is on the guest's phone; only the sticker or tablet with the QR code stays on site.</li>
<li><strong>A menu in every language.</strong> Fewer questions to staff and fewer order mistakes at peak times.</li>
<li><strong>Seasonal prices in seconds.</strong> Different prices for June and August, sunset specials – you change them yourself.</li>
<li><strong>More reviews from tourists.</strong> One tap takes the guest to the review platforms while they're happy – and tourists choose beaches by their reviews.</li>
<li><strong>Analytics.</strong> See which drinks and dishes get the most views through the season.</li>
</ul>
<h2>When to order</h2>
<p>Production takes about 2 business weeks after you approve the design, plus installation, so get in touch a few weeks before the beach opens. The visit with samples and a ready design is free and takes about 30 minutes.</p>
<p>See our clients' menus <a href="/en/digitalno-menyu-chernomorie">on the Black Sea coast</a>, the <a href="/en/digitalno-menyu-bar">digital menu for bars</a> and <a href="/blog/menyu-na-chuzhdi-ezitsi">menus in foreign languages for tourists</a> (Bulgarian).</p>`,
      faq: [
        ["Do guests need to download an app?", "No. They tap the sticker with their phone or scan the QR code and the menu opens in the browser."],
        ["Can I change prices during the season?", "Yes. You change prices, dishes and availability from the control panel at any time, and guests see the change straight away."],
        ["How long before the season should I order?", "Production takes about 2 business weeks after the design is approved, plus installation. Get in touch a few weeks before opening."],
      ],
      related: ["digitalno-menyu-bar", "digitalno-menyu-chernomorie", "nfc-menu", "prices"],
    },
  },

  // ------------------------------------------------------------------ CLUB / DISCO
  "digitalno-menyu-diskoteka": {
    service: { bg: "Дигитално NFC и QR меню за дискотека и нощен клуб", en: "Digital NFC and QR menu for nightclubs" },
    bg: {
      title: "Дигитално меню за дискотека и клуб | TapMyMenu",
      description:
        "Дигитално меню за дискотека и нощен клуб: напитки, бутилки и пакети за маси на телефона на госта, с едно докосване в тъмното. Цените за всяко парти сменяте сами.",
      h1: "Дигитално меню за дискотека и клуб",
      lead:
        "В клуба е тъмно и шумно, а сервитьорът няма време да обяснява. С TapMyMenu гостът докосва стикера на масата и вижда напитките, бутилките и пакетите за маса на своя телефон, на своя език.",
      body: `
<h2>Защо хартиеното меню не работи в клуба</h2>
<p>В дискотеката менюто трябва да се прочете на слаба светлина, през музиката и бързо. Хартията се мокри и изчезва от масите, цените се сменят за всяко парти и гост изпълнител, а в курортите голяма част от гостите не четат на български.</p>
<h2>Какво получава клубът</h2>
<ul>
<li><strong>Отваряне с едно докосване.</strong> Гостът доближава телефона до NFC стикера или таблета на масата и менюто се отваря – без да търси QR код на тъмно. QR кодът остава за телефоните без NFC.</li>
<li><strong>Бутилки и пакети за маси.</strong> Покажете бутилките, пакетите за VIP маси и коктейлите със снимки и цени, подредени така, както продавате.</li>
<li><strong>Цени за всяко събитие.</strong> Различни цени за специално парти, промоция преди полунощ или нещо, което е свършило – сменяте ги от контролния панел за секунди.</li>
<li><strong>Меню на езика на госта.</strong> Туристите разглеждат менюто на своя език, без персоналът да превежда през музиката.</li>
<li><strong>Меню, което пасва на интериора.</strong> Дискретен NFC стикер, 3D предмет с вашето лого или гравиран таблет.</li>
<li><strong>Повече отзиви.</strong> Едно докосване води госта към платформите за отзиви.</li>
<li><strong>Анализи.</strong> Виждате кои напитки и пакети се разглеждат най-много.</li>
</ul>
<h2>Как започваме</h2>
<p>Идваме в клуба с мостри и готов дизайн на вашето меню – безплатно, около 30 минути. Изработката отнема около 2 работни седмици след одобрение на дизайна, после инсталираме всичко и показваме на екипа как работи.</p>
<p>Вижте също <a href="/digitalno-menyu-bar">дигиталното меню за бар</a>, <a href="/nfc-menu">NFC менюто</a> и <a href="/prices">как се формира цената</a>.</p>`,
      faq: [
        ["Работи ли на тъмно?", "Да. С NFC гостът просто доближава телефона до стикера или таблета – не е нужно да насочва камерата. Менюто се отваря на екрана на телефона."],
        ["Мога ли да сменям цените за конкретно парти?", "Да. Цени, промоции и наличност сменяте от контролния панел по всяко време, а гостите виждат промяната веднага."],
        ["Трябва ли гостите да теглят приложение?", "Не. Менюто се отваря в браузъра на телефона."],
      ],
      related: ["digitalno-menyu-bar", "nfc-menu", "wooden-menus", "prices"],
    },
    en: {
      title: "Digital Menu for Nightclubs and Discos | TapMyMenu",
      description:
        "A digital menu for nightclubs and discos: drinks, bottles and table packages on the guest's phone, opened with one tap in the dark. Prices change per party.",
      h1: "Digital menu for nightclubs and discos",
      lead:
        "A club is dark and loud, and waiters have no time to explain. With TapMyMenu the guest taps the sticker on the table and sees drinks, bottles and table packages on their own phone, in their own language.",
      body: `
<h2>Why a paper menu doesn't work in a club</h2>
<p>In a club the menu has to be read in low light, over the music, and fast. Paper gets wet and disappears from the tables, prices change for every party and guest DJ, and in resorts many guests don't read Bulgarian.</p>
<h2>What the club gets</h2>
<ul>
<li><strong>Opens with one tap.</strong> The guest holds the phone to the NFC sticker or tablet on the table and the menu opens – no hunting for a QR code in the dark. The QR code stays for phones without NFC.</li>
<li><strong>Bottles and table packages.</strong> Show bottles, VIP table packages and cocktails with photos and prices, arranged the way you sell.</li>
<li><strong>Prices for every event.</strong> Different prices for a special party, a before-midnight offer or something sold out – changed from the control panel in seconds.</li>
<li><strong>A menu in the guest's language.</strong> Tourists read the menu in their own language, without staff translating over the music.</li>
<li><strong>A menu that suits the interior.</strong> A discreet NFC sticker, a 3D piece with your logo or an engraved tablet.</li>
<li><strong>More reviews.</strong> One tap takes the guest to the review platforms.</li>
<li><strong>Analytics.</strong> See which drinks and packages get the most views.</li>
</ul>
<h2>How we start</h2>
<p>We come to your club with samples and a ready design of your menu – free, about 30 minutes. Production takes about 2 business weeks after you approve the design, then we install everything and show your team how it works.</p>
<p>See also the <a href="/en/digitalno-menyu-bar">digital menu for bars</a>, the <a href="/en/nfc-menu">NFC menu</a> and <a href="/en/prices">how pricing works</a>.</p>`,
      faq: [
        ["Does it work in the dark?", "Yes. With NFC the guest just holds the phone to the sticker or tablet – no need to aim the camera. The menu opens on the phone's screen."],
        ["Can I change prices for a specific party?", "Yes. You change prices, specials and availability from the control panel at any time, and guests see the change straight away."],
        ["Do guests need to download an app?", "No. The menu opens in the phone's browser."],
      ],
      related: ["digitalno-menyu-bar", "nfc-menu", "wooden-menus", "prices"],
    },
  },

  // ------------------------------------------------------------------ FITNESS
  "digitalno-menyu-fitnes": {
    service: { bg: "Дигитално NFC и QR меню за фитнес и фитнес бар", en: "Digital NFC and QR menu for gyms and gym bars" },
    bg: {
      title: "Дигитално меню за фитнес и фитнес бар | TapMyMenu",
      description:
        "Дигитално меню за фитнес: протеинови шейкове, смутита, добавки, карти и услуги на телефона на клиента, с цени, които сменяте сами. NFC и QR, без приложение.",
      h1: "Дигитално меню за фитнес и фитнес бар",
      lead:
        "Шейкове и смутита на бара, добавки, карти за посещения, персонални тренировки – всичко на телефона на клиента, с едно докосване на NFC стикера или с QR код.",
      body: `
<h2>Какво може да съдържа менюто във фитнеса</h2>
<ul>
<li><strong>Фитнес бар.</strong> Протеинови шейкове, смутита, кафе и закуски със снимки, съставки и цени.</li>
<li><strong>Добавки и продукти.</strong> Какво продавате на рецепцията, с описания и цени.</li>
<li><strong>Карти и услуги.</strong> Видове карти, персонални тренировки, групови занимания – подредени като в ценоразпис.</li>
<li><strong>Информация за залата.</strong> Работно време, Wi-Fi и правила на едно място.</li>
</ul>
<h2>Какво получава залата</h2>
<ul>
<li><strong>Цени, които сменяте сами.</strong> Нов шейк, промоция за карта или продукт, който е свършил – от контролния панел, без препечатване на ценоразписи.</li>
<li><strong>По-малко въпроси към рецепцията.</strong> Клиентите виждат цените и съставките сами, докато тренират.</li>
<li><strong>Меню на езика на клиента.</strong> Удобно за чуждестранни клиенти и за зали в хотели.</li>
<li><strong>NFC стикер на бара, рецепцията или в съблекалнята.</strong> Едно докосване с телефона отваря менюто – без приложение.</li>
<li><strong>Повече отзиви.</strong> Едно докосване води клиента към платформите за отзиви.</li>
<li><strong>Анализи.</strong> Виждате кои продукти и услуги се разглеждат най-много.</li>
</ul>
<h2>Как започваме</h2>
<p>Идваме в залата с мостри и готов дизайн на вашето меню – безплатно, около 30 минути. Изработката отнема около 2 работни седмици след одобрение на дизайна, после инсталираме всичко и показваме на екипа как работи.</p>
<p>Вижте също <a href="/nfc-menu">NFC менюто</a>, <a href="/qr-menu">QR менюто</a> и <a href="/prices">как се формира цената</a>.</p>`,
      faq: [
        ["Мога ли да покажа и цените на картите, не само шейковете?", "Да. Менюто се подрежда по категории, така че в него може да има и бар, и добавки, и карти и услуги."],
        ["Трябва ли клиентите да теглят приложение?", "Не. Докосват стикера с телефона или сканират QR кода и менюто се отваря в браузъра."],
        ["Мога ли сам да сменям цените?", "Да. От контролния панел, по всяко време. Клиентите виждат промяната веднага."],
      ],
      related: ["nfc-menu", "qr-menu", "prices", "digitalno-menyu-bar"],
    },
    en: {
      title: "Digital Menu for Gyms and Gym Bars | TapMyMenu",
      description:
        "A digital menu for gyms: protein shakes, smoothies, supplements, memberships and services on the member's phone, with prices you change yourself. NFC and QR.",
      h1: "Digital menu for gyms and gym bars",
      lead:
        "Shakes and smoothies at the bar, supplements, memberships, personal training – all on the member's phone, with one tap on the NFC sticker or a QR code.",
      body: `
<h2>What a gym menu can contain</h2>
<ul>
<li><strong>Gym bar.</strong> Protein shakes, smoothies, coffee and snacks with photos, ingredients and prices.</li>
<li><strong>Supplements and products.</strong> What you sell at reception, with descriptions and prices.</li>
<li><strong>Memberships and services.</strong> Membership types, personal training and group classes, laid out like a price list.</li>
<li><strong>Gym information.</strong> Opening hours, Wi-Fi and house rules in one place.</li>
</ul>
<h2>What the gym gets</h2>
<ul>
<li><strong>Prices you change yourself.</strong> A new shake, a membership offer or a product that's sold out – from the control panel, no reprinting price lists.</li>
<li><strong>Fewer questions at reception.</strong> Members see prices and ingredients themselves, between sets.</li>
<li><strong>A menu in the member's language.</strong> Handy for foreign members and for hotel gyms.</li>
<li><strong>An NFC sticker at the bar, reception or changing room.</strong> One tap with the phone opens the menu – no app.</li>
<li><strong>More reviews.</strong> One tap takes the member to the review platforms.</li>
<li><strong>Analytics.</strong> See which products and services get the most views.</li>
</ul>
<h2>How we start</h2>
<p>We come to your gym with samples and a ready design of your menu – free, about 30 minutes. Production takes about 2 business weeks after you approve the design, then we install everything and show your team how it works.</p>
<p>See also the <a href="/en/nfc-menu">NFC menu</a>, the <a href="/en/qr-menu">QR code menu</a> and <a href="/en/prices">how pricing works</a>.</p>`,
      faq: [
        ["Can I show membership prices too, not just shakes?", "Yes. The menu is organised by categories, so it can hold the bar, supplements, and memberships and services."],
        ["Do members need to download an app?", "No. They tap the sticker with their phone or scan the QR code and the menu opens in the browser."],
        ["Can I change prices myself?", "Yes. From the control panel, at any time. Members see the change straight away."],
      ],
      related: ["nfc-menu", "qr-menu", "prices", "digitalno-menyu-bar"],
    },
  },
};

// ------------------------------------------------------------------ VENUE-TYPE PAGES + HUB (Bulgarian only)
const { SEGMENTS, SEGMENT_LABELS } = require("./segments");
Object.assign(PAGES, SEGMENTS);
Object.assign(LABELS.bg, SEGMENT_LABELS);

const HUB_GROUPS = [
  ["Ресторанти, кафенета и барове", ["restaurants", "digitalno-menyu-kafene", "digitalno-menyu-bar", "digitalno-menyu-mehana", "digitalno-menyu-pitsariya", "digitalno-menyu-sladkarnitsa", "digitalno-menyu-sushi-restorant", "digitalno-menyu-steakhouse", "digitalno-menyu-diskoteka", "digitalno-menyu-plazh"]],
  ["Хотели и настаняване", ["digitalno-menyu-hotel", "roomservice", "digitalno-menyu-kashta-za-gosti", "menyu-ski-hizha"]],
  ["Други обекти", ["digitalno-menyu-fitnes"]],
  ["Как работи менюто", ["elektronno-menyu", "nfc-menu", "qr-menu", "nfc-stiker-menyu", "wooden-menus", "menyu-na-angliyski", "qr-kod-menyu-tsena"]],
  ["По градове", ["digitalno-menyu-sofia", "digitalno-menyu-blagoevgrad", "digitalno-menyu-bansko", "digitalno-menyu-chernomorie"]],
];
const hubTitle = (slug) => (PAGES[slug] && PAGES[slug].bg.h1) || LABELS.bg[slug] || slug;
PAGES["digitalni-menyuta"] = {
  service: { bg: "Дигитални NFC и QR менюта за всички видове заведения", en: "Digital NFC and QR menus for every type of venue" },
  bg: {
    title: "Дигитално меню за всеки тип заведение и хотел | TapMyMenu",
    description:
      "Дигитални NFC и QR менюта за ресторант, кафене, бар, механа, пицария, хотел, къща за гости, СПА, плаж и фитнес. Изберете вашия тип обект и вижте как работи.",
    h1: "Дигитално меню за всеки тип заведение",
    lead: "Изберете вашия тип обект – за всеки има отделна страница с това, което е важно за него, и с менюта на наши клиенти, където ги има.",
    body:
      HUB_GROUPS.map(
        ([title, slugs]) =>
          `<h2>${title}</h2><ul class="tmm-local-clients">` +
          slugs.filter((x) => PAGES[x]).map((x) => `<li><a href="/${x}"><strong>${hubTitle(x)}</strong></a></li>`).join("") +
          "</ul>"
      ).join("") +
      '<p>Не намирате вашия тип обект? Менюто работи навсякъде, където гостите избират от списък с цени. <a href="/#tmm-book">Запазете безплатно посещение</a> и ще ви покажем как би изглеждало при вас.</p>',
    faq: [],
    related: ["clients", "prices", "wooden-menus", "blog"],
  },
};
LABELS.bg["digitalni-menyuta"] = "Всички видове заведения";

// Longer Bulgarian content for product, venue-type and town pages (site/expand.js).
require("./expand").expand(PAGES);

// English copies of venue-type and town pages: noindex, out of the sitemap, no hreflang.
// There is almost no English search for them; the Bulgarian pages carry them.
for (const slug of ["digitalno-menyu-bar", "digitalno-menyu-plazh", "digitalno-menyu-diskoteka", "digitalno-menyu-fitnes", "digitalno-menyu-sofia", "digitalno-menyu-blagoevgrad", "digitalno-menyu-bansko", "digitalno-menyu-chernomorie"]) {
  if (!PAGES[slug] || !PAGES[slug].en) throw new Error(`pages: no English page ${slug}`);
  PAGES[slug].enNoindex = true;
}

// ------------------------------------------------------------------ CLIENT PHOTOS on inner pages
// Real photos from client venues (public/img/klienti). Inserted before "How we start".
const PHOTO = {
  sakura: ["nfc-stiker-sakura-blagoevgrad", "NFC стикер за меню на маса в ресторант Sakura, Благоевград", "Sakura, Благоевград", "NFC menu sticker on a table at Sakura, Blagoevgrad", "Sakura, Blagoevgrad"],
  bite: ["nfc-stiker-menyu-the-bite", "Гост докосва NFC стикер и менюто на The Bite се отваря на телефона", "The Bite – менюто се отваря с едно докосване", "A guest taps the NFC sticker and The Bite's menu opens on the phone", "The Bite – the menu opens with one tap"],
  kadiyata: ["nfc-stikeri-han-kadiyata-bansko", "NFC стикери за меню на маса в Хан Кадията, Банско", "Хан Кадията, Банско", "NFC menu stickers on a table at Han Kadiyata, Bansko", "Han Kadiyata, Bansko"],
  kadiyata2: ["nfc-stiker-han-kadiyata-otgore", "NFC стикер с логото на Хан Кадията до чаша кафе", "Хан Кадията, Банско", "NFC sticker with the Han Kadiyata logo next to a cup of coffee", "Han Kadiyata, Bansko"],
  babuch: ["darvena-tabela-qr-mehana-babuch", "Дървена табела с QR кодове за меню и отзиви в Механа Бабуч, Добринище", "Механа Бабуч – табела за меню и отзиви", "Wooden stand with QR codes for the menu and reviews at Mehana Babuch, Dobrinishte", "Mehana Babuch – stand for the menu and reviews"],
  havana: ["nfc-stiker-hotel-havana-blagoevgrad", "NFC стикер за меню в Хотел-Ресторант Хавана, Благоевград", "Хотел-Ресторант „Хавана“, Благоевград", "NFC menu sticker at Hotel-Restaurant Havana, Blagoevgrad", "Hotel-Restaurant Havana, Blagoevgrad"],
  shery: ["nfc-stiker-shery-blagoevgrad", "Квадратен NFC стикер за меню в Shery Bar & Dinner, Благоевград", "Shery Bar & Dinner, Благоевград", "Square NFC menu sticker at Shery Bar & Dinner, Blagoevgrad", "Shery Bar & Dinner, Blagoevgrad"],
  damyanitsa: ["nfc-stiker-damyanitsa-bansko", "Зелен NFC стикер за меню в Дамяница Bar & Dinner, Банско", "Дамяница Bar & Dinner, Банско", "Green NFC menu sticker at Damyanitsa Bar & Dinner, Bansko", "Damyanitsa Bar & Dinner, Bansko"],
};
const PAGE_PHOTOS = {
  "digitalno-menyu-sushi-restorant": ["sakura", "bite"],
  "nfc-stiker-menyu": ["sakura", "bite", "shery", "damyanitsa"],
  "digitalno-menyu-kashta-za-gosti": ["kadiyata", "kadiyata2"],
  "menyu-ski-hizha": ["kadiyata", "damyanitsa"],
  "digitalno-menyu-mehana": ["babuch", "kadiyata"],
  "digitalno-menyu-hotel": ["havana", "kadiyata"],
  "digitalno-menyu-kafene": ["kadiyata2", "bite"],
  "digitalno-menyu-bar": ["shery", "damyanitsa"],
  "digitalno-menyu-blagoevgrad": ["sakura", "havana", "shery"],
  "digitalno-menyu-bansko": ["kadiyata", "damyanitsa", "babuch"],
  "wooden-menus": ["babuch", "sakura"],
  "nfc-menu": ["bite", "sakura"],
  "restaurants": ["bite", "shery"],
};
const photoGrid = (keys, lang) => {
  const title = lang === "en" ? "In our clients' venues" : "В заведенията на наши клиенти";
  return (
    `<h2>${title}</h2><div class="tmm-photos">` +
    keys
      .map((k) => {
        const [f, altBg, capBg, altEn, capEn] = PHOTO[k];
        return `<figure><img src="/img/klienti/${f}.webp" width="900" height="1200" loading="lazy" decoding="async" alt="${lang === "en" ? altEn : altBg}"><figcaption>${lang === "en" ? capEn : capBg}</figcaption></figure>`;
      })
      .join("") +
    "</div>"
  );
};
for (const [slug, keys] of Object.entries(PAGE_PHOTOS)) {
  for (const lang of ["bg", "en"]) {
    const c = PAGES[slug] && PAGES[slug][lang];
    if (!c) continue;
    const marker = lang === "en" ? "<h2>How we start</h2>" : "<h2>Как започваме</h2>";
    const grid = photoGrid(keys, lang);
    c.body = c.body.includes(marker) ? c.body.replace(marker, grid + marker) : c.body + grid;
  }
}

module.exports = { PAGES, LABELS };
