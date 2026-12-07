"use strict";

// Albania and Greece: /sq/..., /el/... and the English country pages /en/albania, /en/greece.
// Kept apart from the Bulgarian and English site on purpose: nothing here changes
// any page under / or /en/ (same layout, but its own strings, nav, footer and switch).
// These pages sell the whole product as one: digital NFC/QR menus for restaurants,
// beach bars and resorts, with room service for hotels as part of the same menu.

const { SITE } = require("./layout");
const { esc } = require("./util");
const { TOWN_PAGES, TOWN_LINKS } = require("./intl-towns");
const { POSTS } = require("./intl-blog");

const PHONE = "+359878780915";

const contactLinks = (subject, labels) =>
  `<a class="tmm-btn" href="mailto:office@tapmy.menu?subject=${encodeURIComponent(subject)}">${esc(labels.email)}</a>` +
  `<a class="tmm-btn tmm-ghost" href="viber://chat?number=%2B359878780915">Viber</a>` +
  `<a class="tmm-btn tmm-ghost" href="tel:${PHONE}">${esc(labels.call)}</a>`;

// Layout strings per locale (same keys as T in layout.js). Footer "where" column = country switch.
const COUNTRY_LINKS = [
  ["/sq/", "Shqipëri"],
  ["/el/", "Ελλάδα"],
  ["/en/albania", "Albania (English)"],
  ["/en/greece", "Greece (English)"],
];

const STR = {
  sq: {
    home: "/sq/",
    nav: [
      ["/sq/menu-dixhitale-restorant", "Restorante"],
      ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"],
      ["/sq/cmimet", "Çmimet"],
      ["/sq/blog", "Blog"],
    ],
    book: "Na kontaktoni",
    bookHref: "#kontakt",
    products: "Produkti",
    company: "TapMyMenu",
    contact: "Kontakt",
    productLinks: [
      ["/sq/", "Menu dixhitale NFC dhe QR"],
      ["/sq/menu-dixhitale-restorant", "Restorante dhe kafene"],
      ["/sq/menu-beach-bar", "Beach bar"],
      ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"],
      ["/sq/menu-dixhitale-hotel#room-service", "Room service nga telefoni"],
      ["/sq/menu-ne-shume-gjuhe", "Menu në shumë gjuhë"],
      ["/sq/menu-nfc", "Menu NFC"],
      ["/sq/menu-qr", "Menu QR"],
      ["/sq/menu-druri", "Menu prej druri dhe 3D"],
    ],
    companyLinks: [
      ["/sq/cmimet", "Çmimet"],
      ["/sq/blog", "Blog"],
      ["#kontakt", "Kontakt"],
      ["/en/albania", "In English"],
    ],
    townLinks: COUNTRY_LINKS,
    phone: "Telefon",
    message: "Na shkruani",
    area: "Punojmë me restorante, beach bar, resorte dhe hotele në Shqipëri.",
    where: "Vendet",
    eik: "NIPT",
    faq: "Pyetje të shpeshta",
    crumbHome: "Kreu",
    langLabel: "Gjuha / Language",
    menu: "Menu",
    announce: "Dizajn falas i menusë suaj dhe ofertë pa detyrim",
    announceLink: "Na kontaktoni →",
    call: "Telefononi",
    seeAlso: "Shihni edhe",
    contactTitle: "Merrni një dizajn falas të menusë suaj",
    contactText: "Na tregoni për lokalin tuaj dhe ju dërgojmë një dizajn të menusë dhe një ofertë, pa asnjë detyrim. Flasim anglisht. Prodhimi zgjat rreth 2 javë dhe para sezonit kërkesat shtohen, ndaj na shkruani sa më shpejt dhe mos e lini për minutën e fundit.",
    contactSubject: "Menu dixhitale - Shqipëri",
    contactLabels: { email: "Na shkruani me email", call: "Telefononi" },
    townsTitle: "Ku punojmë në Shqipëri",
    blogTitle: "Blog për restorante dhe hotele | TapMyMenu",
    blogDescription: "Artikuj praktikë për pronarët e restoranteve, beach bar-eve dhe hoteleve në Shqipëri: menutë dixhitale, mysafirët e huaj, room service dhe sezoni.",
    blogH1: "Blog",
    blogLead: "Artikuj praktikë për pronarët dhe menaxherët e restoranteve, beach bar-eve dhe hoteleve në Shqipëri.",
    sources: "Burime",
    readMin: (n) => `${n} min lexim`,
    months: ["janar", "shkurt", "mars", "prill", "maj", "qershor", "korrik", "gusht", "shtator", "tetor", "nëntor", "dhjetor"],
  },
  el: {
    home: "/el/",
    nav: [
      ["/el/psifiako-menou-estiatoriou", "Εστιατόρια"],
      ["/el/psifiako-menou-xenodocheio", "Ξενοδοχεία"],
      ["/el/times", "Τιμές"],
      ["/el/blog", "Blog"],
    ],
    book: "Επικοινωνία",
    bookHref: "#epikoinonia",
    products: "Προϊόν",
    company: "TapMyMenu",
    contact: "Επικοινωνία",
    productLinks: [
      ["/el/", "Ψηφιακό μενού NFC και QR"],
      ["/el/psifiako-menou-estiatoriou", "Εστιατόρια, ταβέρνες και καφέ"],
      ["/el/menou-beach-bar", "Beach bar"],
      ["/el/psifiako-menou-xenodocheio", "Ξενοδοχεία και resort"],
      ["/el/psifiako-menou-xenodocheio#room-service", "Room service από το κινητό"],
      ["/el/menou-se-polles-glosses", "Μενού σε πολλές γλώσσες"],
      ["/el/nfc-menou", "NFC μενού"],
      ["/el/qr-menou", "QR μενού"],
      ["/el/xylina-menou", "Ξύλινα μενού και μενού 3D"],
    ],
    companyLinks: [
      ["/el/times", "Τιμές"],
      ["/el/blog", "Blog"],
      ["#epikoinonia", "Επικοινωνία"],
      ["/en/greece", "In English"],
    ],
    townLinks: COUNTRY_LINKS,
    phone: "Τηλέφωνο",
    message: "Γράψτε μας",
    area: "Συνεργαζόμαστε με εστιατόρια, beach bar, resort και ξενοδοχεία στη Βόρεια Ελλάδα.",
    where: "Χώρες",
    eik: "ΑΦΜ",
    faq: "Συχνές ερωτήσεις",
    crumbHome: "Αρχική",
    langLabel: "Γλώσσα / Language",
    menu: "Μενού",
    announce: "Δωρεάν σχέδιο του μενού σας και προσφορά χωρίς δέσμευση",
    announceLink: "Επικοινωνία →",
    call: "Καλέστε μας",
    seeAlso: "Δείτε επίσης",
    contactTitle: "Πάρτε δωρεάν σχέδιο του μενού σας",
    contactText: "Πείτε μας για το κατάστημά σας και θα σας στείλουμε ένα σχέδιο του μενού και μια προσφορά, χωρίς καμία δέσμευση. Μιλάμε αγγλικά. Η κατασκευή διαρκεί περίπου 2 εβδομάδες και πριν από τη σεζόν οι παραγγελίες αυξάνονται, γι' αυτό επικοινωνήστε μαζί μας το συντομότερο και μην το αφήνετε για την τελευταία στιγμή.",
    contactSubject: "Ψηφιακό μενού - Ελλάδα",
    contactLabels: { email: "Στείλτε email", call: "Καλέστε μας" },
    townsTitle: "Πού δουλεύουμε στη Βόρεια Ελλάδα",
    blogTitle: "Blog για εστιατόρια και ξενοδοχεία | TapMyMenu",
    blogDescription: "Πρακτικά άρθρα για ιδιοκτήτες εστιατορίων, beach bar και ξενοδοχείων στην Ελλάδα: ψηφιακά μενού, αλλεργιογόνα, ξένοι επισκέπτες και room service.",
    blogH1: "Blog",
    blogLead: "Πρακτικά άρθρα για ιδιοκτήτες και διευθυντές εστιατορίων, beach bar και ξενοδοχείων στην Ελλάδα.",
    sources: "Πηγές",
    readMin: (n) => `${n} λεπτά ανάγνωσης`,
    months: ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"],
  },
};

// English country pages: the English site's strings, with their own contact block and footer area.
const enStr = (country) => ({
  ...require("./layout").T.en,
  langLabel: "Language",
  bookHref: "#contact",
  book: "Contact us",
  announce: "A free design of your menu and a quote, no commitment",
  announceLink: "Contact us →",
  area: country === "albania" ? "We work with restaurants, beach bars, resorts and hotels in Albania." : "We work with restaurants, beach bars, resorts and hotels in Northern Greece.",
  where: "Countries",
  townLinks: COUNTRY_LINKS,
  contactTitle: "Get a free design of your menu",
  contactText: "Tell us about your venue and we'll send you a design of your menu and a quote, with no commitment. Production takes about 2 weeks and orders pile up before the season, so get in touch as soon as you can rather than at the last minute.",
  contactSubject: country === "albania" ? "Digital menu - Albania" : "Digital menu - Greece",
  contactLabels: { email: "Email us", call: "Call us" },
});

const CONTACT_ID = { sq: "kontakt", el: "epikoinonia", en: "contact" };

// ------------------------------------------------------------------ pages

const PAGES = {
  "/sq/": {
    lang: "sq",
    country: "albania",
    pair: "/el/",
    title: "Menu dixhitale NFC & QR për restorante dhe hotele | TapMyMenu",
    description:
      "Një menu dixhitale për restorantin, beach bar-in, pishinën dhe room service-in. Hapet me një prekje telefoni, në gjuhën e çdo mysafiri, pa aplikacion.",
    h1: "Menu dixhitale për restorante, resorte dhe hotele",
    lead:
      "Një menu e vetme për tavolinat, barin, shezlongët në plazh dhe dhomat e hotelit. Mysafiri e prek menunë me telefon ose skanon kodin QR dhe e lexon në gjuhën e vet, pa shkarkuar asnjë aplikacion.",
    service: "Menu dixhitale NFC dhe QR për restorante, resorte dhe hotele",
    body: `
<h2>Një produkt për çdo vend ku shërbeni</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Restorante dhe kafene</h3><p>Menu me foto, përshkrime dhe alergjenë në çdo tavolinë. Çmimet i ndryshoni vetë, pa ribotuar menutë.</p></div>
<div class="tmm-card"><h3>Beach bar dhe pishinë</h3><p>Mysafiri e hap menunë nga shezlongu. Menutë fizike vendosen te shezlongët, çadrat ose banaku.</p></div>
<div class="tmm-card"><h3>Hotele dhe room service</h3><p>E njëjta menu hapet edhe në dhomë: mysafiri porosit në dhomë nga telefoni i vet dhe gjen aty edhe informacionin e hotelit.</p></div>
</div>
<h2>Si funksionon</h2>
<ol>
<li><strong>Mysafiri prek ose skanon.</strong> Në tavolinë, në bar ose në dhomë ka një tabelë druri, një objekt 3D ose një ngjitëse me çip NFC dhe kod QR. Menuja hapet në shfletuesin e telefonit.</li>
<li><strong>E lexon në gjuhën e vet.</strong> Menuja shfaqet automatikisht në gjuhën e telefonit: anglisht, italisht, gjermanisht, polonisht dhe shumë gjuhë të tjera. Shqipja është gjithmonë e disponueshme.</li>
<li><strong>Ju e ndryshoni kur të doni.</strong> Pjatat, çmimet, fotot dhe disponueshmërinë i ndryshoni nga paneli i kontrollit, dhe ndryshimi duket menjëherë kudo.</li>
<li><strong>Shihni rezultatet.</strong> Paneli tregon sa herë hapet menuja dhe cilat pjata tërheqin më shumë interes.</li>
</ol>
<h2>Menutë fizike</h2>
<p>Tabela druri të gdhendura me logon tuaj, objekte të printuara 3D ose ngjitëse diskrete, secila me çip NFC dhe kod QR. I dizajnojmë sipas stilit të lokalit tuaj, që menuja të duket si pjesë e ambientit dhe jo si një kod QR i ngjitur në tavolinë.</p>
<h2>Çfarë përfshihet</h2>
<ul>
<li>Menu dixhitale me foto, përshkrime dhe alergjenë, në gjuhën e çdo mysafiri</li>
<li>Panel kontrolli për pjatat, çmimet, fotot dhe disponueshmërinë</li>
<li>Room service nga telefoni i mysafirit, për hotelet</li>
<li>Asistent AI i trajnuar vetëm me informacionin e lokalit tuaj</li>
<li>Një prekje drejt platformave të vlerësimeve (Google, TripAdvisor, Booking)</li>
<li>Analitikë: cilat pjata shikohen më shumë dhe si e hapin mysafirët menunë</li>
<li>Mbështetje 7 ditë në javë, edhe gjatë sezonit</li>
</ul>
<h2>Për hotelet</h2>
<p>Restoranti, bari i pishinës, plazhi dhe dhomat menaxhohen nga i njëjti panel. Shihni si funksionon <a href="/sq/menu-dixhitale-hotel">menuja dixhitale për hotele dhe resorte</a>, me <a href="/sq/menu-dixhitale-hotel#room-service">room service nga telefoni</a>.</p>
<p>Pronarët ose menaxherët tuaj flasin anglisht? Shihni <a href="/en/albania">faqen tonë në anglisht për Shqipërinë</a>.</p>`,
    faq: [
      ["A duhet mysafirët të shkarkojnë një aplikacion?", "Jo. Menuja hapet në shfletuesin e telefonit pasi preket tabela NFC ose skanohet kodi QR."],
      ["Po nëse telefoni nuk ka NFC?", "Çdo menu ka edhe kod QR, dhe mund të hapet edhe me një link të drejtpërdrejtë."],
      ["Në cilat gjuhë shfaqet menuja?", "Automatikisht në gjuhën e telefonit të mysafirit. Shqipja është gjithmonë e disponueshme."],
      ["Sa kushton?", "Çmimi ka dy pjesë: një shumë e njëhershme për prodhimin e menuve fizike dhe një abonim mujor për softuerin dhe mbështetjen. Oferta e saktë varet nga numri i tavolinave dhe i dhomave."],
      ["Sa kohë duhet?", "Prodhimi zgjat rreth 2 javë pune pasi të miratoni dizajnin."],
      ["A punoni në Shqipëri?", "Po. Dizajnin dhe ofertën i përgatisim në distancë, dhe menutë ju vijnë gati për t'u vendosur."],
    ],
    related: [
      ["/sq/menu-dixhitale-restorant", "Restorante dhe kafene"],
      ["/sq/menu-beach-bar", "Beach bar"],
      ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"],
      ["/sq/cmimet", "Çmimet"],
      ["/sq/blog", "Blog"],
    ],
  },

  "/sq/menu-dixhitale-hotel": {
    lang: "sq",
    country: "albania",
    pair: "/el/psifiako-menou-xenodocheio",
    crumb: "Hotele dhe resorte",
    title: "Menu dixhitale për hotele dhe resorte, me room service | TapMyMenu",
    description:
      "Restoranti, bari i pishinës, plazhi dhe room service me një menu dixhitale. Mysafiri porosit në dhomë nga telefoni i vet, në gjuhën e vet, pa aplikacion.",
    h1: "Menu dixhitale për hotele dhe resorte",
    lead:
      "Restoranti, bari i pishinës, plazhi dhe dhomat me një menu të vetme. Mysafiri porosit në dhomë nga telefoni i vet, në gjuhën e vet, pa aplikacion dhe pa telefonuar recepsionin.",
    service: "Menu dixhitale dhe room service për hotele dhe resorte",
    body: `
<h2>Një menu për çdo pikë të hotelit</h2>
<p>Në shumë hotele, restoranti, bari i pishinës, plazhi dhe room service-i kanë secili menunë e vet, të printuar dhe shpesh të vjetruar. Me TapMyMenu i menaxhoni të gjitha nga një panel i vetëm: pjatat dhe çmimet ndryshohen një herë, dhe çdo pikë mund të shfaqë vetëm pjesën e menusë që i përket.</p>
<ul>
<li><strong>Restoranti dhe mëngjesi</strong>: menu me foto dhe alergjenë në çdo tavolinë</li>
<li><strong>Bari i pishinës dhe plazhi</strong>: mysafiri e hap menunë nga shezlongu</li>
<li><strong>Lobi dhe bari</strong>: pijet dhe ofertat e ditës, gjithmonë të përditësuara</li>
<li><strong>Dhomat</strong>: room service dhe informacioni i hotelit</li>
</ul>
<h2 id="room-service">Room service nga telefoni i mysafirit</h2>
<p>Mysafiri prek tabelën prej druri në dhomë ose skanon kodin QR, shfleton menunë me foto në gjuhën e vet dhe porosit. Porosia shkon drejt e te stafi juaj, jo përmes telefonit të recepsionit, pa keqkuptime dhe pa përkthime.</p>
<p>Kështu lindin porosi që me telefon thjesht nuk ndodhin: një darkë e vonë, mëngjes në dhomë, pije para se të dalin. Nëse dhomat kanë menu më të vogël (për shembull pas orës 22:00), e vendosim si kategori më vete.</p>
<h2>Informacioni i hotelit në të njëjtin vend</h2>
<p>E njëjta tabelë hap edhe informacionin e hotelit: Wi-Fi, oraret e restorantit, spa-n, orën e check-out dhe gjithçka që mysafirët zakonisht pyesin në recepsion. Një asistent AI, i trajnuar vetëm me informacionin e hotelit tuaj, u përgjigjet pyetjeve në gjuhën e mysafirit.</p>
<h2>Çfarë fiton hoteli</h2>
<ul>
<li><strong>Të ardhura të reja nga dhomat.</strong> Porosi që përndryshe nuk do të bëheshin.</li>
<li><strong>Më pak punë për recepsionin.</strong> Stafi nuk merr porosi me telefon dhe nuk përkthen menunë.</li>
<li><strong>Menu gjithmonë e përditësuar.</strong> Pa ribotuar dosjet në çdo dhomë sa herë ndryshon një çmim.</li>
<li><strong>Më shumë vlerësime.</strong> Një prekje e çon mysafirin te Google, TripAdvisor ose Booking ndërsa është i kënaqur.</li>
</ul>
<h2>Bujtina, hotele butik dhe resorte</h2>
<p>Funksionon njësoj për një bujtinë me 8 dhoma dhe për një resort të madh. Mund të filloni me restorantin dhe t'i shtoni dhomat më vonë. Për restorantin dhe barin, shihni <a href="/sq/">menunë dixhitale NFC dhe QR</a>.</p>`,
    faq: [
      ["A duhet mysafirët të shkarkojnë një aplikacion?", "Jo. Menuja hapet në shfletuesin e telefonit pasi preket tabela NFC në dhomë ose skanohet kodi QR."],
      ["A mund të kenë dhomat menu tjetër nga restoranti?", "Po. Në dhoma mund të shfaqni vetëm një pjesë të menusë ose një kategori të veçantë për room service."],
      ["A mund të filloj vetëm me restorantin?", "Po. Mund të filloni me një pjesë të hotelit dhe të shtoni më vonë menu dhe module të tjera."],
      ["Sa kohë duhet?", "Prodhimi zgjat rreth 2 javë pune pasi të miratoni dizajnin."],
    ],
    related: [
      ["/sq/", "Menu dixhitale NFC dhe QR"],
      ["/sq/menu-beach-bar", "Beach bar"],
      ["/sq/cmimet", "Çmimet"],
    ],
  },

  "/el/": {
    lang: "el",
    country: "greece",
    pair: "/sq/",
    title: "Ψηφιακό μενού NFC & QR για εστιατόρια και ξενοδοχεία | TapMyMenu",
    description:
      "Ένα ψηφιακό μενού για το εστιατόριο, το beach bar, την πισίνα και το room service. Ανοίγει με ένα άγγιγμα του κινητού, στη γλώσσα κάθε επισκέπτη, χωρίς εφαρμογή.",
    h1: "Ψηφιακό μενού για εστιατόρια, resort και ξενοδοχεία",
    lead:
      "Ένα ενιαίο μενού για τα τραπέζια, το μπαρ, τις ξαπλώστρες στην παραλία και τα δωμάτια του ξενοδοχείου. Ο επισκέπτης ακουμπά το κινητό του στο μενού ή σκανάρει τον κωδικό QR και το διαβάζει στη γλώσσα του, χωρίς να κατεβάσει καμία εφαρμογή.",
    service: "Ψηφιακό μενού NFC και QR για εστιατόρια, resort και ξενοδοχεία",
    body: `
<h2>Ένα προϊόν για κάθε σημείο εξυπηρέτησης</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Εστιατόρια, ταβέρνες και καφέ</h3><p>Μενού με φωτογραφίες, περιγραφές και αλλεργιογόνα σε κάθε τραπέζι. Αλλάζετε τις τιμές μόνοι σας, χωρίς επανεκτύπωση.</p></div>
<div class="tmm-card"><h3>Beach bar και πισίνα</h3><p>Ο επισκέπτης ανοίγει το μενού από την ξαπλώστρα. Τα φυσικά μενού τοποθετούνται στις ξαπλώστρες, στις ομπρέλες ή στο μπαρ.</p></div>
<div class="tmm-card"><h3>Ξενοδοχεία και room service</h3><p>Το ίδιο μενού ανοίγει και στο δωμάτιο: ο επισκέπτης παραγγέλνει στο δωμάτιο από το δικό του κινητό και βρίσκει εκεί και τις πληροφορίες του ξενοδοχείου.</p></div>
</div>
<h2>Πώς λειτουργεί</h2>
<ol>
<li><strong>Ο επισκέπτης ακουμπά ή σκανάρει.</strong> Στο τραπέζι, στο μπαρ ή στο δωμάτιο υπάρχει ένα ξύλινο ταμπλό, ένα αντικείμενο 3D ή ένα αυτοκόλλητο με τσιπ NFC και κωδικό QR. Το μενού ανοίγει στον browser του κινητού.</li>
<li><strong>Το διαβάζει στη γλώσσα του.</strong> Το μενού εμφανίζεται αυτόματα στη γλώσσα του κινητού: αγγλικά, γερμανικά, βουλγαρικά, σερβικά, ρουμανικά και πολλές ακόμη. Τα ελληνικά είναι πάντα διαθέσιμα.</li>
<li><strong>Το αλλάζετε όποτε θέλετε.</strong> Πιάτα, τιμές, φωτογραφίες και διαθεσιμότητα αλλάζουν από τον πίνακα ελέγχου, και η αλλαγή φαίνεται αμέσως παντού.</li>
<li><strong>Βλέπετε τα αποτελέσματα.</strong> Ο πίνακας ελέγχου δείχνει πόσες φορές ανοίγει το μενού και ποια πιάτα τραβούν το μεγαλύτερο ενδιαφέρον.</li>
</ol>
<h2>Τα φυσικά μενού</h2>
<p>Ξύλινα ταμπλό χαραγμένα με το λογότυπό σας, αντικείμενα από εκτυπωτή 3D ή διακριτικά αυτοκόλλητα, το καθένα με τσιπ NFC και κωδικό QR. Τα σχεδιάζουμε στο ύφος του καταστήματός σας, ώστε το μενού να δένει με τον χώρο και να μη μοιάζει με έναν κωδικό QR κολλημένο στο τραπέζι.</p>
<h2>Τι περιλαμβάνει</h2>
<ul>
<li>Ψηφιακό μενού με φωτογραφίες, περιγραφές και αλλεργιογόνα, στη γλώσσα κάθε επισκέπτη</li>
<li>Πίνακας ελέγχου για πιάτα, τιμές, φωτογραφίες και διαθεσιμότητα</li>
<li>Room service από το κινητό του επισκέπτη, για ξενοδοχεία</li>
<li>Βοηθός AI εκπαιδευμένος μόνο με τις πληροφορίες του καταστήματός σας</li>
<li>Ένα άγγιγμα προς τις πλατφόρμες κριτικών (Google, TripAdvisor, Booking)</li>
<li>Στατιστικά: ποια πιάτα βλέπουν περισσότερο οι επισκέπτες και πώς ανοίγουν το μενού</li>
<li>Υποστήριξη 7 ημέρες την εβδομάδα, και μέσα στη σεζόν</li>
</ul>
<h2>Για ξενοδοχεία</h2>
<p>Το εστιατόριο, το μπαρ της πισίνας, η παραλία και τα δωμάτια διαχειρίζονται από τον ίδιο πίνακα ελέγχου. Δείτε πώς λειτουργεί το <a href="/el/psifiako-menou-xenodocheio">ψηφιακό μενού για ξενοδοχεία και resort</a>, με <a href="/el/psifiako-menou-xenodocheio#room-service">room service από το κινητό</a>.</p>
<p>Μιλάτε αγγλικά με την ομάδα ή τους ιδιοκτήτες σας; Δείτε τη <a href="/en/greece">σελίδα μας στα αγγλικά για την Ελλάδα</a>.</p>`,
    faq: [
      ["Χρειάζεται ο επισκέπτης να κατεβάσει εφαρμογή;", "Όχι. Το μενού ανοίγει στον browser του κινητού μόλις ακουμπήσει το ταμπλό NFC ή σκανάρει τον κωδικό QR."],
      ["Κι αν το κινητό δεν έχει NFC;", "Κάθε μενού έχει και κωδικό QR, και ανοίγει επίσης με απευθείας σύνδεσμο."],
      ["Σε ποιες γλώσσες εμφανίζεται το μενού;", "Αυτόματα στη γλώσσα του κινητού του επισκέπτη. Τα ελληνικά είναι πάντα διαθέσιμα."],
      ["Πόσο κοστίζει;", "Η τιμή έχει δύο μέρη: ένα εφάπαξ ποσό για την κατασκευή των φυσικών μενού και μια μηνιαία συνδρομή για το λογισμικό και την υποστήριξη. Η ακριβής προσφορά εξαρτάται από τον αριθμό των τραπεζιών και των δωματίων."],
      ["Πόσο χρόνο χρειάζεται;", "Η κατασκευή διαρκεί περίπου 2 εργάσιμες εβδομάδες αφού εγκρίνετε το σχέδιο."],
      ["Δουλεύετε στην Ελλάδα;", "Ναι. Είμαστε στη Βουλγαρία, κοντά στη Βόρεια Ελλάδα. Το σχέδιο και την προσφορά τα ετοιμάζουμε από απόσταση, και τα μενού έρχονται έτοιμα για τοποθέτηση."],
    ],
    related: [
      ["/el/psifiako-menou-estiatoriou", "Εστιατόρια, ταβέρνες και καφέ"],
      ["/el/menou-beach-bar", "Beach bar"],
      ["/el/psifiako-menou-xenodocheio", "Ξενοδοχεία και resort"],
      ["/el/times", "Τιμές"],
      ["/el/blog", "Blog"],
    ],
  },

  "/el/psifiako-menou-xenodocheio": {
    lang: "el",
    country: "greece",
    pair: "/sq/menu-dixhitale-hotel",
    crumb: "Ξενοδοχεία και resort",
    title: "Ψηφιακό μενού για ξενοδοχεία και resort, με room service | TapMyMenu",
    description:
      "Εστιατόριο, μπαρ πισίνας, παραλία και room service με ένα ψηφιακό μενού. Ο επισκέπτης παραγγέλνει στο δωμάτιο από το κινητό του, στη γλώσσα του, χωρίς εφαρμογή.",
    h1: "Ψηφιακό μενού για ξενοδοχεία και resort",
    lead:
      "Το εστιατόριο, το μπαρ της πισίνας, η παραλία και τα δωμάτια με ένα ενιαίο μενού. Ο επισκέπτης παραγγέλνει στο δωμάτιο από το δικό του κινητό, στη γλώσσα του, χωρίς εφαρμογή και χωρίς να τηλεφωνήσει στη ρεσεψιόν.",
    service: "Ψηφιακό μενού και room service για ξενοδοχεία και resort",
    body: `
<h2>Ένα μενού για κάθε σημείο του ξενοδοχείου</h2>
<p>Σε πολλά ξενοδοχεία, το εστιατόριο, το μπαρ της πισίνας, η παραλία και το room service έχουν το καθένα το δικό του έντυπο μενού, συχνά παλιό. Με το TapMyMenu τα διαχειρίζεστε όλα από έναν πίνακα ελέγχου: πιάτα και τιμές αλλάζουν μία φορά, και κάθε σημείο μπορεί να δείχνει μόνο το κομμάτι του μενού που το αφορά.</p>
<ul>
<li><strong>Εστιατόριο και πρωινό</strong>: μενού με φωτογραφίες και αλλεργιογόνα σε κάθε τραπέζι</li>
<li><strong>Μπαρ πισίνας και παραλία</strong>: ο επισκέπτης ανοίγει το μενού από την ξαπλώστρα</li>
<li><strong>Lobby και μπαρ</strong>: ποτά και προσφορές της ημέρας, πάντα ενημερωμένα</li>
<li><strong>Δωμάτια</strong>: room service και πληροφορίες του ξενοδοχείου</li>
</ul>
<h2 id="room-service">Room service από το κινητό του επισκέπτη</h2>
<p>Ο επισκέπτης ακουμπά το ξύλινο ταμπλό στο δωμάτιο ή σκανάρει τον κωδικό QR, ξεφυλλίζει το μενού με φωτογραφίες στη γλώσσα του και παραγγέλνει. Η παραγγελία πηγαίνει απευθείας στο προσωπικό σας, όχι μέσω του τηλεφώνου της ρεσεψιόν, χωρίς παρεξηγήσεις και χωρίς μεταφράσεις.</p>
<p>Έτσι γίνονται παραγγελίες που με το τηλέφωνο απλώς δεν γίνονται: ένα αργό δείπνο, πρωινό στο δωμάτιο, ένα ποτό πριν βγουν. Αν τα δωμάτια έχουν μικρότερο μενού (για παράδειγμα μετά τις 22:00), το ορίζουμε ως ξεχωριστή κατηγορία.</p>
<h2>Οι πληροφορίες του ξενοδοχείου στο ίδιο σημείο</h2>
<p>Το ίδιο ταμπλό ανοίγει και τις πληροφορίες του ξενοδοχείου: Wi-Fi, ωράριο εστιατορίου, spa, ώρα check-out και ό,τι ρωτούν συνήθως οι επισκέπτες στη ρεσεψιόν. Ένας βοηθός AI, εκπαιδευμένος μόνο με τις πληροφορίες του ξενοδοχείου σας, απαντά στις ερωτήσεις στη γλώσσα του επισκέπτη.</p>
<h2>Τι κερδίζει το ξενοδοχείο</h2>
<ul>
<li><strong>Νέα έσοδα από τα δωμάτια.</strong> Παραγγελίες που αλλιώς δεν θα γίνονταν.</li>
<li><strong>Λιγότερη δουλειά για τη ρεσεψιόν.</strong> Το προσωπικό δεν παίρνει παραγγελίες στο τηλέφωνο και δεν μεταφράζει το μενού.</li>
<li><strong>Μενού πάντα ενημερωμένο.</strong> Χωρίς επανεκτύπωση των φακέλων σε κάθε δωμάτιο όποτε αλλάζει μια τιμή.</li>
<li><strong>Περισσότερες κριτικές.</strong> Ένα άγγιγμα οδηγεί τον επισκέπτη στο Google, στο TripAdvisor ή στο Booking όσο είναι ικανοποιημένος.</li>
</ul>
<h2>Ενοικιαζόμενα δωμάτια, boutique ξενοδοχεία και all-inclusive resort</h2>
<p>Λειτουργεί το ίδιο για ένα κατάλυμα με 8 δωμάτια και για ένα μεγάλο resort. Μπορείτε να ξεκινήσετε με το εστιατόριο και να προσθέσετε τα δωμάτια αργότερα. Για το εστιατόριο και το μπαρ, δείτε το <a href="/el/">ψηφιακό μενού NFC και QR</a>.</p>`,
    faq: [
      ["Χρειάζεται ο επισκέπτης να κατεβάσει εφαρμογή;", "Όχι. Το μενού ανοίγει στον browser του κινητού μόλις ακουμπήσει το ταμπλό NFC στο δωμάτιο ή σκανάρει τον κωδικό QR."],
      ["Μπορούν τα δωμάτια να έχουν διαφορετικό μενού από το εστιατόριο;", "Ναι. Στα δωμάτια μπορείτε να δείχνετε μόνο ένα μέρος του μενού ή ξεχωριστή κατηγορία για το room service."],
      ["Μπορώ να ξεκινήσω μόνο με το εστιατόριο;", "Ναι. Μπορείτε να ξεκινήσετε με ένα μέρος του ξενοδοχείου και να προσθέσετε αργότερα κι άλλα μενού και λειτουργίες."],
      ["Πόσο χρόνο χρειάζεται;", "Η κατασκευή διαρκεί περίπου 2 εργάσιμες εβδομάδες αφού εγκρίνετε το σχέδιο."],
    ],
    related: [
      ["/el/", "Ψηφιακό μενού NFC και QR"],
      ["/el/menou-beach-bar", "Beach bar"],
      ["/el/times", "Τιμές"],
    ],
  },

  "/en/albania": {
    lang: "en",
    country: "albania",
    local: "/sq/",
    localLabel: "SQ",
    localLang: "sq",
    crumb: "Albania",
    title: "Digital NFC & QR Menus in Albania | TapMyMenu",
    description:
      "One digital menu for restaurants, beach bars, resorts and hotel room service in Albania. Guests read it in Italian, Polish, German or English, with no app.",
    h1: "Digital menus for restaurants, resorts and hotels in Albania",
    lead:
      "One digital menu for the restaurant, the beach bar, the pool bar and room service. Guests tap the menu with their phone or scan the QR code and read it in their own language, with nothing to download.",
    service: "Digital NFC and QR menus and room service for venues in Albania",
    body: `
<h2>Built for the coast and Tirana</h2>
<p>Many guests in Sarandë, Ksamil, Vlorë, Durrës and Tirana don't read Albanian, and a printed menu in three languages is out of date the first time a price changes. TapMyMenu shows every guest the same menu in their phone's language (Italian, Polish, German, English and many more), and you change dishes and prices once, from the control panel.</p>
<h2>One product for every venue</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Restaurants and cafés</h3><p>A menu with photos, descriptions and allergens on every table. Change prices yourself, with no reprinting.</p></div>
<div class="tmm-card"><h3>Beach bars and pools</h3><p>Guests open the menu from the sunbed. The physical menus sit on sunbeds, umbrellas or the bar.</p></div>
<div class="tmm-card"><h3>Hotels and room service</h3><p>The same menu opens in the room: guests order to the room from their own phone and find the hotel information there too.</p></div>
</div>
<h2>How it works</h2>
<ol>
<li><strong>The guest taps or scans.</strong> A wooden tablet, a 3D piece or a sticker with an NFC chip and a QR code sits on the table, at the bar or in the room. The menu opens in the phone's browser.</li>
<li><strong>They read it in their language.</strong> The menu appears in the phone's language automatically, and Albanian is always available.</li>
<li><strong>You change it whenever you like.</strong> Dishes, prices, photos and availability change from the control panel and update everywhere at once.</li>
<li><strong>You see the results.</strong> The control panel shows how often the menu is opened and which dishes get the most interest.</li>
</ol>
<h2>Hotels: every outlet and room service in one system</h2>
<p>The restaurant, the pool bar, the beach and the rooms run from one control panel. In the rooms, guests order from their own phone instead of calling reception, and the same tablet opens the hotel information (Wi-Fi, restaurant hours, check-out) and an AI assistant trained only on your hotel's information.</p>
<h2>Pricing</h2>
<p>A one-off price for producing your physical menus, plus a monthly subscription for the software, room service, the AI assistant, analytics and 7-day support. The exact quote depends on your number of tables and rooms, and we can quote in lek or euros.</p>
<h2>How we work in Albania</h2>
<p>We prepare your menu design and quote remotely, in English. Production takes about 2 business weeks after you approve the design, and the menus arrive ready to place.</p>
<h2>For your team in Albanian</h2>
<p>Send your manager the Albanian pages: <a href="/sq/">Menu dixhitale NFC dhe QR</a> and <a href="/sq/menu-dixhitale-hotel">Menu dixhitale për hotele dhe resorte</a>.</p>`,
    faq: [
      ["Do guests need to download an app?", "No. The menu opens in the phone's browser after tapping the NFC tablet or scanning the QR code."],
      ["Which languages does the menu show?", "The guest's phone language, automatically. Albanian is always available."],
      ["Can we start with the restaurant and add the rooms later?", "Yes. You can start with part of the venue and add more menus and modules later."],
      ["How long does it take?", "Production takes about 2 business weeks after you approve the design."],
    ],
    related: [
      ["/sq/", "Menu dixhitale NFC dhe QR (Shqip)"],
      ["/sq/menu-dixhitale-hotel", "Menu dixhitale për hotele dhe resorte (Shqip)"],
      ["/en/greece", "Digital menus in Greece"],
    ],
  },

  "/en/greece": {
    lang: "en",
    country: "greece",
    local: "/el/",
    localLabel: "ΕΛ",
    localLang: "el",
    crumb: "Greece",
    title: "Digital NFC & QR Menus in Greece and Halkidiki | TapMyMenu",
    description:
      "One digital menu for restaurants, beach bars, resorts and hotel room service in Northern Greece. Greek always included, plus every guest's own language.",
    h1: "Digital menus for restaurants, resorts and hotels in Greece",
    lead:
      "One digital menu for the restaurant, the beach bar, the pool bar and room service. Guests tap the menu with their phone or scan the QR code and read it in their own language, with nothing to download.",
    service: "Digital NFC and QR menus and room service for venues in Greece",
    body: `
<h2>Built for Halkidiki and Northern Greece</h2>
<p>Resorts and beach bars in Halkidiki, Thessaloniki, Kavala and Thasos serve guests from Bulgaria, Romania, Serbia, Germany and the UK in the same week. TapMyMenu shows every guest the same menu in their phone's language, with Greek always available, and you change dishes and prices once, from the control panel.</p>
<h2>One product for every venue</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Restaurants and tavernas</h3><p>A menu with photos, descriptions and allergens on every table. Change prices yourself, with no reprinting.</p></div>
<div class="tmm-card"><h3>Beach bars and pools</h3><p>Guests open the menu from the sunbed. The physical menus sit on sunbeds, umbrellas or the bar.</p></div>
<div class="tmm-card"><h3>Hotels and room service</h3><p>The same menu opens in the room: guests order to the room from their own phone and find the hotel information there too.</p></div>
</div>
<h2>How it works</h2>
<ol>
<li><strong>The guest taps or scans.</strong> A wooden tablet, a 3D piece or a sticker with an NFC chip and a QR code sits on the table, at the bar or in the room. The menu opens in the phone's browser.</li>
<li><strong>They read it in their language.</strong> The menu appears in the phone's language automatically, and Greek is always available.</li>
<li><strong>You change it whenever you like.</strong> Dishes, prices, photos and availability change from the control panel and update everywhere at once.</li>
<li><strong>You see the results.</strong> The control panel shows how often the menu is opened and which dishes get the most interest.</li>
</ol>
<h2>Hotels: every outlet and room service in one system</h2>
<p>The restaurant, the pool bar, the beach and the rooms run from one control panel. In the rooms, guests order from their own phone instead of calling reception, and the same tablet opens the hotel information (Wi-Fi, restaurant hours, check-out) and an AI assistant trained only on your hotel's information.</p>
<h2>Pricing</h2>
<p>A one-off price for producing your physical menus, plus a monthly subscription for the software, room service, the AI assistant, analytics and 7-day support, in euros. The exact quote depends on your number of tables and rooms.</p>
<h2>How we work in Greece</h2>
<p>We're based in Bulgaria, a few hours' drive from Northern Greece. We prepare your menu design and quote remotely, in English. Production takes about 2 business weeks after you approve the design, and the menus arrive ready to place.</p>
<h2>For your team in Greek</h2>
<p>Send your manager the Greek pages: <a href="/el/">Ψηφιακό μενού NFC και QR</a> and <a href="/el/psifiako-menou-xenodocheio">Ψηφιακό μενού για ξενοδοχεία και resort</a>.</p>`,
    faq: [
      ["Do guests need to download an app?", "No. The menu opens in the phone's browser after tapping the NFC tablet or scanning the QR code."],
      ["Is the menu also shown in Greek?", "Yes. Greek is always available, and each guest sees the menu in their phone's language automatically."],
      ["Can we start with the restaurant and add the rooms later?", "Yes. You can start with part of the venue and add more menus and modules later."],
      ["How long does it take?", "Production takes about 2 business weeks after you approve the design."],
    ],
    related: [
      ["/el/", "Ψηφιακό μενού NFC και QR (Ελληνικά)"],
      ["/el/psifiako-menou-xenodocheio", "Ψηφιακό μενού για ξενοδοχεία και resort (Ελληνικά)"],
      ["/en/albania", "Digital menus in Albania"],
    ],
  },
};

Object.assign(PAGES, require("./intl-sq"), require("./intl-el"), TOWN_PAGES);

const REDIRECTS = {
  "/sq": "/sq/",
  "/el": "/el/",
  "/sq/room-service": "/sq/menu-dixhitale-hotel#room-service",
  "/el/room-service": "/el/psifiako-menou-xenodocheio#room-service",
  "/sq/menu-dixhitale-hotel/": "/sq/menu-dixhitale-hotel",
  "/el/psifiako-menou-xenodocheio/": "/el/psifiako-menou-xenodocheio",
  "/en/albania/": "/en/albania",
  "/en/greece/": "/en/greece",
  "/sq/blog/": "/sq/blog",
  "/el/blog/": "/el/blog",
};

const COUNTRY = { albania: { "@type": "Country", name: "Albania" }, greece: { "@type": "Country", name: "Greece" } };
const LANG_CODE = { sq: "SQ", el: "ΕΛ", en: "EN" };

function createIntl(shared, renderPage) {
  // hreflang only between the Albanian and Greek equivalents (never to / or /en/).
  const alternates = (p) => (p.pair ? [[p.lang, pathOf(p)], [PAGES[p.pair].lang, p.pair]].sort() : []);
  const pathOf = (p) => Object.keys(PAGES).find((k) => PAGES[k] === p);

  // Header switch: the page's language and its English (or local) counterpart for the same country.
  function langSwitch(p, path) {
    const t = p.lang === "en" ? enStr(p.country) : STR[p.lang];
    const other =
      p.lang === "en" ? [p.local, p.localLang, p.localLabel] : [p.country === "albania" ? "/en/albania" : "/en/greece", "en", "EN"];
    const here = `<a href="${path}" aria-current="page" lang="${p.lang}">${LANG_CODE[p.lang]}</a>`;
    const there = `<a href="${other[0]}" hreflang="${other[1]}" lang="${other[1]}">${other[2]}</a>`;
    return `<div class="tmm-lang" role="group" aria-label="${esc(t.langLabel)}">${p.lang === "en" ? there + here : here + there}</div>`;
  }

  // Home pages list every town page; the English country pages list the local ones.
  function townsBlock(path, p) {
    const local = p.lang === "en" ? (p.country === "albania" ? "sq" : "el") : p.lang;
    const isHome = path === `/${p.lang}/` || p.lang === "en";
    if (!isHome) return "";
    const title = p.lang === "en" ? (p.country === "albania" ? "Where we work in Albania" : "Where we work in Northern Greece") : STR[local].townsTitle;
    return `<h2>${esc(title)}</h2><ul>${TOWN_LINKS[local].map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul>`;
  }

  // ---------------------------------------------------------------- blog
  const postDate = (lang, iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${STR[lang].months[m - 1]} ${y}`;
  };
  const minutes = (html) => Math.max(2, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));

  function blogIndex(lang) {
    const t = STR[lang];
    const path = `/${lang}/blog`;
    const cards = POSTS[lang]
      .map((x) => `<a class="tmm-post" href="${path}/${x.slug}"><small>${esc(postDate(lang, x.date))} · ${esc(t.readMin(minutes(x.body)))}</small><h2>${esc(x.h1)}</h2><p>${esc(x.description)}</p></a>`)
      .join("");
    return renderPage(shared, {
      lang,
      t,
      langSwitch: langSwitch({ lang, country: lang === "sq" ? "albania" : "greece" }, path),
      path,
      title: t.blogTitle,
      description: t.blogDescription,
      pageType: "CollectionPage",
      crumbs: [[t.home, t.crumbHome], [path, t.blogH1]],
      hero: { h1: t.blogH1, lead: t.blogLead },
      body: `<section class="tmm-prose-wrap"><div class="tmm-wrap"><div class="tmm-posts">${cards}</div></div></section>`,
      noCta: true,
      afterFaq: contactSection(lang, t),
      ld: [
        {
          "@type": "Blog",
          "@id": `${SITE}${path}#blog`,
          name: `TapMyMenu Blog (${lang})`,
          url: `${SITE}${path}`,
          inLanguage: lang,
          publisher: { "@id": `${SITE}/#organization` },
          blogPost: POSTS[lang].map((x) => ({ "@type": "BlogPosting", headline: x.h1, url: `${SITE}${path}/${x.slug}`, datePublished: x.date })),
        },
      ],
    });
  }

  function blogPost(lang, x) {
    const t = STR[lang];
    const path = `/${lang}/blog/${x.slug}`;
    const url = SITE + path;
    const sources = x.sources && x.sources.length
      ? `<h2>${esc(t.sources)}</h2><ul>` + x.sources.map(([l, u]) => `<li><a href="${esc(u)}" rel="noopener" target="_blank">${esc(l)}</a></li>`).join("") + "</ul>"
      : "";
    const others = POSTS[lang].filter((o) => o.slug !== x.slug).map((o) => [`/${lang}/blog/${o.slug}`, o.h1]);
    return renderPage(shared, {
      lang,
      t,
      langSwitch: langSwitch({ lang, country: lang === "sq" ? "albania" : "greece" }, path),
      path,
      title: x.title,
      description: x.description,
      ogType: "article",
      crumbs: [[t.home, t.crumbHome], [`/${lang}/blog`, t.blogH1], [path, x.h1]],
      hero: { h1: x.h1, lead: x.lead, meta: `${esc(postDate(lang, x.date))} · ${esc(t.readMin(minutes(x.body)))} · TapMyMenu` },
      body: `<section class="tmm-prose-wrap"><div class="tmm-wrap"><div class="tmm-prose">${x.body}${sources}</div></div></section>`,
      related: [...others, [t.home, t.productLinks[0][1]]],
      noCta: true,
      afterFaq: contactSection(lang, t),
      ld: [
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: x.h1,
          description: x.description,
          datePublished: x.date,
          dateModified: x.updated || x.date,
          inLanguage: lang,
          mainEntityOfPage: url,
          image: `${SITE}/og-image-en.png`,
          author: { "@id": `${SITE}/#organization` },
          publisher: { "@id": `${SITE}/#organization` },
        },
      ],
    });
  }

  function contactSection(lang, t) {
    return (
      `<section class="tmm-cta-band" id="${CONTACT_ID[lang]}"><div class="tmm-wrap"><div class="tmm-cta-box"><div>` +
      `<h2>${esc(t.contactTitle)}</h2><p>${esc(t.contactText)}</p></div>` +
      `<div class="tmm-hero-cta">${contactLinks(t.contactSubject, t.contactLabels)}</div></div></div></section>`
    );
  }

  function render(path) {
    const p = PAGES[path];
    const t = p.lang === "en" ? enStr(p.country) : STR[p.lang];
    const homeCrumb = p.lang === "en" ? [path, p.crumb] : [t.home, t.crumbHome];
    const crumbs = p.lang === "en" ? [["/en/", t.crumbHome], homeCrumb] : path === t.home ? [homeCrumb] : [homeCrumb, [path, p.crumb]];
    return renderPage(shared, {
      lang: p.lang,
      t,
      langSwitch: langSwitch(p, path),
      path,
      title: p.title,
      description: p.description,
      alternates: alternates(p),
      crumbs,
      hero: { h1: p.h1, lead: p.lead, ctas: [[`#${CONTACT_ID[p.lang]}`, t.book]] },
      body: `<section class="tmm-prose-wrap"><div class="tmm-wrap"><div class="tmm-prose">${p.body}${townsBlock(path, p)}</div></div></section>`,
      faq: p.faq,
      related: p.related,
      noCta: true,
      afterFaq: contactSection(p.lang, t),
      ld: [
        {
          "@type": "Service",
          "@id": `${SITE}${path}#service`,
          name: p.service,
          serviceType: p.service,
          url: `${SITE}${path}`,
          provider: { "@id": `${SITE}/#organization` },
          areaServed: p.town ? { "@type": "City", name: p.town, containedInPlace: COUNTRY[p.country] } : COUNTRY[p.country],
        },
      ],
    });
  }

  // Returns {redirect} | {html, status, cache} | null.
  function handle(path) {
    if (REDIRECTS[path]) return { redirect: REDIRECTS[path] };
    if (PAGES[path]) return { html: render(path), status: 200, cache: "public, max-age=600" };
    const b = path.match(/^\/(sq|el)\/blog(?:\/([a-z0-9-]+))?$/);
    if (b) {
      if (!b[2]) return { html: blogIndex(b[1]), status: 200, cache: "public, max-age=600" };
      const x = POSTS[b[1]].find((o) => o.slug === b[2]);
      return x ? { html: blogPost(b[1], x), status: 200, cache: "public, max-age=600" } : { redirect: `/${b[1]}/blog` };
    }
    return null;
  }

  const blogPaths = () => ["sq", "el"].flatMap((l) => [{ path: `/${l}/blog` }, ...POSTS[l].map((x) => ({ path: `/${l}/blog/${x.slug}`, lastmod: x.updated || x.date }))]);

  const urls = () => [...Object.keys(PAGES).map((path) => ({ path, alternates: alternates(PAGES[path]) })), ...blogPaths()];

  const llmsSection = () =>
    [
      "",
      "",
      "## Albania and Greece",
      ...Object.keys(PAGES).map((path) => `- [${PAGES[path].h1}](${SITE}${path}) (${PAGES[path].lang.toUpperCase()})`),
      ...["sq", "el"].flatMap((l) => POSTS[l].map((x) => `- [${x.h1}](${SITE}/${l}/blog/${x.slug}) (${l.toUpperCase()}, blog)`)),
    ].join("\n");

  return { handle, urls, llmsSection, isPage: (path) => Boolean(PAGES[path]) || /^\/(sq|el)\/blog(\/[a-z0-9-]+)?$/.test(path) };
}

module.exports = { createIntl, INTL_PAGES: PAGES };
