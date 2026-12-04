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
      title: "Дигитално меню за ресторант, кафене и бар | TapMyMenu",
      description:
        "Дигитално меню за ресторант, кафене и бар: на всеки език, със снимки и алергени, цени, които сменяте за секунди, повече отзиви и анализи. NFC и QR.",
      h1: "Дигитално меню за ресторант, кафене и бар",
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
<p>Менюто не изглежда като шаблон. Имаме над десет различни дизайна – от класически и минималистични до тъмни, ретро и игриви – и ги настройваме с вашите цветове и шрифт. Разгледайте <a href="/clients">менютата на наши клиенти</a>: ресторанти, барове, механи, пицарии и сладкарници.</p>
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
      related: ["qr-menu", "nfc-menu", "clients", "prices"],
    },
    en: {
      title: "Digital Menu for Restaurants, Cafés and Bars | TapMyMenu",
      description:
        "A digital menu for restaurants, cafés and bars: every language, photos and allergens, prices you change in seconds, more reviews and analytics. NFC and QR.",
      h1: "Digital menu for restaurants, cafés and bars",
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
<p>The menu doesn't look like a template. We have more than ten different designs - from classic and minimal to dark, retro and playful - and set them up with your colours and font. Browse <a href="/en/clients">our clients' menus</a>: restaurants, bars, taverns, pizzerias and cake shops.</p>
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
      related: ["qr-menu", "nfc-menu", "clients", "prices"],
    },
    service: { bg: "Дигитално меню за ресторанти, кафенета и барове", en: "Digital menu for restaurants, cafés and bars" },
  },
};

module.exports = { PAGES, LABELS };
