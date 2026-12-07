"use strict";

// Albanian core product pages (/sq/...). Home and the hotels page live in site/intl.js.
// All of them sell the same product: one digital menu for restaurants, beach bars,
// resorts and hotels, with room service as part of it.

const FAQ_APP = ["A duhet mysafirët të shkarkojnë një aplikacion?", "Jo. Menuja hapet në shfletuesin e telefonit pasi preket tabela NFC ose skanohet kodi QR."];
const FAQ_TIME = ["Sa kohë duhet?", "Prodhimi zgjat rreth 2 javë pune pasi të miratoni dizajnin. Para sezonit kërkesat shtohen, ndaj na shkruani sa më herët."];

module.exports = {
  "/sq/menu-dixhitale-restorant": {
    lang: "sq",
    country: "albania",
    pair: "/el/psifiako-menou-estiatoriou",
    crumb: "Restorante dhe kafene",
    title: "Menu dixhitale për restorante, kafene dhe bare | TapMyMenu",
    description:
      "Menu dixhitale NFC dhe QR për restorantin ose kafenenë: foto, alergjenë dhe çmime që i ndryshoni vetë, në gjuhën e çdo mysafiri. Pa aplikacion.",
    h1: "Menu dixhitale për restorante dhe kafene",
    lead:
      "Mysafiri prek menunë në tavolinë me telefon ose skanon kodin QR dhe e sheh menunë me foto, në gjuhën e vet. Ju i ndryshoni pjatat dhe çmimet kur të doni, pa ribotuar asgjë.",
    service: "Menu dixhitale NFC dhe QR për restorante dhe kafene",
    body: `
<h2>Pse menuja e printuar ju kushton</h2>
<p>Çdo ndryshim çmimi do të thotë menu të reja. Pjatat që mbarohen mbeten në menu, përkthimet në anglisht ose italisht shpesh kanë gabime, dhe kamarieri humbet kohë duke shpjeguar çfarë është secila pjatë. Në sezon, kur tavolinat ndërrohen shpejt, këto minuta kushtojnë.</p>
<h2>Çfarë merr mysafiri</h2>
<ul>
<li>Foto dhe përshkrim për çdo pjatë</li>
<li>Alergjenët të shënuar qartë</li>
<li>Menunë në gjuhën e telefonit të vet</li>
<li>Asnjë aplikacion, asnjë regjistrim</li>
</ul>
<h2>Çfarë merrni ju</h2>
<ul>
<li><strong>Çmime gjithmonë të sakta.</strong> I ndryshoni nga paneli i kontrollit dhe ndryshimi shfaqet menjëherë në çdo tavolinë.</li>
<li><strong>Pjata që mbarojnë.</strong> I fshehni me një klik dhe i ktheni kur t'i keni sërish.</li>
<li><strong>Statistika.</strong> Shihni cilat pjata shikohen më shumë dhe si e hapin mysafirët menunë.</li>
<li><strong>Më shumë vlerësime.</strong> Një prekje e çon mysafirin te Google ose TripAdvisor ndërsa është ende në tavolinë.</li>
</ul>
<h2>Menu që i përshtatet lokalit</h2>
<p>Tabelat prej druri gdhenden me logon tuaj, objektet 3D printohen në ngjyrat e lokalit, dhe ngjitëset janë të vogla dhe diskrete. Shihni <a href="/sq/menu-druri">menutë prej druri dhe 3D</a>.</p>
<h2>Edhe për barin, plazhin dhe dhomat</h2>
<p>E njëjta menu funksionon në bar, në tarracë dhe në plazh. Nëse keni edhe beach bar, shihni <a href="/sq/menu-beach-bar">menunë për beach bar</a>; nëse keni dhoma, <a href="/sq/menu-dixhitale-hotel">menunë për hotele me room service</a>.</p>`,
    faq: [
      FAQ_APP,
      ["A më duhet ende menu e printuar?", "Jo domosdoshmërisht. Disa lokale mbajnë një menu të printuar për mysafirët që e preferojnë, por menuja dixhitale është ajo që është gjithmonë e përditësuar."],
      ["Kush e vendos menunë në sistem?", "Ju ndihmojmë ta vendosni menunë në fillim. Më pas e ndryshoni vetë nga paneli, kur të doni."],
      FAQ_TIME,
    ],
    related: [
      ["/sq/menu-beach-bar", "Menu dixhitale për beach bar"],
      ["/sq/menu-ne-shume-gjuhe", "Menu në shumë gjuhë"],
      ["/sq/cmimet", "Çmimet"],
    ],
  },

  "/sq/menu-beach-bar": {
    lang: "sq",
    country: "albania",
    pair: "/el/menou-beach-bar",
    crumb: "Beach bar",
    title: "Menu dixhitale për beach bar dhe beach club | TapMyMenu",
    description:
      "Menu dixhitale për beach bar: mysafiri e hap nga shezlongu me telefon ose kod QR, në gjuhën e vet. Çmimet i ndryshoni vetë gjatë gjithë sezonit.",
    h1: "Menu dixhitale për beach bar",
    lead:
      "Mysafiri e hap menunë nga shezlongu, me një prekje telefoni ose me kodin QR, dhe e lexon në gjuhën e vet. Pa menu të lagura dhe pa menu që i merr era.",
    service: "Menu dixhitale për beach bar dhe beach club",
    body: `
<h2>Plazhi ka nevoja të tjera</h2>
<p>Shezlongët janë larg banakut, kamarierët vrapojnë në rërë, dhe menutë e printuara lagen, zbardhen nga dielli ose humbasin. Në të njëjtin rresht shezlongësh mund të ketë italianë, polakë, gjermanë dhe shqiptarë nga diaspora, dhe secili pret derisa të vijë dikush që t'i shpjegojë menunë.</p>
<h2>Si funksionon në plazh</h2>
<ol>
<li><strong>Menuja është te shezlongu.</strong> Një ngjitëse ose tabelë me çip NFC dhe kod QR vendoset te shezlongu, çadra ose tavolina e vogël.</li>
<li><strong>Mysafiri shfleton në gjuhën e vet.</strong> Pijet, koktejet dhe ushqimi, me foto, në gjuhën e telefonit.</li>
<li><strong>Kamarieri vjen kur mysafiri ka zgjedhur.</strong> Pa pritur menunë, pa shpjegime dhe pa keqkuptime.</li>
</ol>
<h2>Çmimet gjatë sezonit</h2>
<p>Çmimet në korrik nuk janë si në qershor, dhe koktejet e ditës ndryshojnë. Me menunë dixhitale i ndryshoni nga telefoni, dhe ndryshimi shfaqet menjëherë te çdo shezlong. Kur mbaron diçka, e fshehni me një klik.</p>
<h2>Beach bar i një hoteli ose resorti?</h2>
<p>Plazhi, bari i pishinës, restoranti dhe dhomat mund të përdorin të njëjtën menu, me pjesë të ndryshme për çdo pikë. Shihni <a href="/sq/menu-dixhitale-hotel">menunë dixhitale për hotele dhe resorte</a>.</p>`,
    faq: [
      FAQ_APP,
      ["Po nëse telefoni nuk ka NFC?", "Çdo menu ka edhe kod QR, që hapet me kamerën e çdo telefoni."],
      ["A mund të kem menu tjetër për plazhin dhe për restorantin?", "Po. Plazhi mund të shfaqë vetëm pijet dhe ushqimet e lehta, ndërsa restoranti menunë e plotë."],
      FAQ_TIME,
    ],
    related: [
      ["/sq/menu-dixhitale-restorant", "Menu dixhitale për restorante"],
      ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"],
      ["/sq/menu-ne-shume-gjuhe", "Menu në shumë gjuhë"],
    ],
  },

  "/sq/menu-ne-shume-gjuhe": {
    lang: "sq",
    country: "albania",
    pair: "/el/menou-se-polles-glosses",
    crumb: "Menu në shumë gjuhë",
    title: "Menu në disa gjuhë për turistët, pa përkthyes | TapMyMenu",
    description:
      "Menuja shfaqet automatikisht në gjuhën e telefonit të mysafirit: italisht, polonisht, gjermanisht, anglisht dhe shumë të tjera. Shqipja mbetet gjithmonë.",
    h1: "Menu në shumë gjuhë, pa përkthyes",
    lead:
      "Menuja shfaqet automatikisht në gjuhën e telefonit të mysafirit: italisht, polonisht, gjermanisht, anglisht dhe shumë gjuhë të tjera. Shqipja mbetet gjithmonë e disponueshme.",
    service: "Menu dixhitale në shumë gjuhë për restorante dhe hotele",
    body: `
<h2>Pse menuja trigjuhëshe nuk mjafton</h2>
<p>Shumë lokale kanë një menu në shqip, anglisht dhe italisht. Por mysafirët vijnë edhe nga Polonia, Gjermania, Çekia, Skandinavia dhe shumë vende të tjera. Përveç kësaj, përkthimet e printuara shpesh kanë gabime, dhe sa herë ndryshon një pjatë duhet përkthyer gjithçka nga e para.</p>
<h2>Si funksionon</h2>
<ul>
<li><strong>Ju shkruani menunë një herë.</strong> Mysafiri e sheh automatikisht në gjuhën e telefonit të vet.</li>
<li><strong>Mysafiri mund ta ndryshojë gjuhën</strong> në çdo moment, për shembull kur një grup ndan të njëjtin telefon.</li>
<li><strong>Ndryshimet vlejnë për të gjitha gjuhët.</strong> Një çmim i ri ose një pjatë e re shfaqet menjëherë në çdo gjuhë.</li>
</ul>
<h2>Këshillë për pjatat tradicionale</h2>
<p>Mbani emrin shqip të pjatave tradicionale (tavë kosi, fërgesë, byrek, qofte) dhe shtoni një përshkrim të shkurtër të përbërësve. Mysafiri e lexon përshkrimin në gjuhën e vet dhe e di saktësisht çfarë po porosit, ndërsa emri i pjatës mbetet pjesë e përvojës.</p>
<h2>Alergjenët në çdo gjuhë</h2>
<p>Alergjenët shënohen një herë dhe shfaqen në gjuhën e mysafirit. Kjo ul pyetjet te kamarieri dhe rrezikun e gabimeve.</p>
<h2>Për hotelet</h2>
<p>Në hotel, edhe informacioni i hotelit dhe <a href="/sq/menu-dixhitale-hotel#room-service">room service</a> shfaqen në gjuhën e mysafirit, dhe një asistent AI u përgjigjet pyetjeve në gjuhën e tyre.</p>`,
    faq: [
      ["Në cilat gjuhë shfaqet menuja?", "Automatikisht në gjuhën e telefonit të mysafirit, dhe ai mund ta ndryshojë vetë. Shqipja mbetet gjithmonë e disponueshme."],
      ["A duhet ta përkthej vetë menunë?", "Jo. Ju e shkruani menunë në një gjuhë dhe mysafiri e lexon në të tijën."],
      FAQ_APP,
    ],
    related: [
      ["/sq/menu-dixhitale-restorant", "Menu dixhitale për restorante"],
      ["/sq/blog/menu-per-turistet-italiane-polake-gjermane", "Si t'u shërbeni mysafirëve të huaj në gjuhën e tyre"],
      ["/sq/cmimet", "Çmimet"],
    ],
  },

  "/sq/cmimet": {
    lang: "sq",
    country: "albania",
    pair: "/el/times",
    crumb: "Çmimet",
    title: "Çmimi i menusë dixhitale NFC dhe QR | TapMyMenu",
    description:
      "Si llogaritet çmimi i menusë dixhitale: një shumë e njëhershme për menutë fizike dhe një abonim mujor me mbështetje 7 ditë në javë. Ofertë në lek ose euro.",
    h1: "Çmimet",
    lead:
      "Çmimi ka dy pjesë: një shumë e njëhershme për prodhimin e menuve fizike dhe një abonim mujor për softuerin dhe mbështetjen. Oferta e saktë varet nga lokali juaj, në lek ose në euro.",
    service: "Menu dixhitale NFC dhe QR: çmimet dhe abonimi",
    body: `
<h2>Nga se përbëhet çmimi</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Një herë</h3><p>Prodhimi i menuve fizike sipas dizajnit tuaj: tabela druri të gdhendura, objekte 3D me çip NFC ose ngjitëse NFC, secila me kod QR.</p></div>
<div class="tmm-card"><h3>Çdo muaj</h3><p>Abonimi për menunë dixhitale në çdo gjuhë, panelin e kontrollit, room service-in, asistentin AI, vlerësimet, statistikat dhe mbështetjen 7 ditë në javë.</p></div>
<div class="tmm-card"><h3>Falas</h3><p>Dizajni i menusë suaj dhe oferta. E shihni gjithçka para se të vendosni.</p></div>
</div>
<h2>Çfarë ndikon në çmim</h2>
<ul>
<li><strong>Numri i tavolinave dhe i dhomave.</strong> Çdo tavolinë dhe çdo dhomë ka menunë e vet fizike, ndaj ky është faktori kryesor.</li>
<li><strong>Lloji i menuve.</strong> Tabelë druri, objekt 3D ose ngjitëse: mund t'i kombinoni, për shembull tabela në tavolina dhe ngjitëse në bar dhe te shezlongët.</li>
<li><strong>Modulet që përdorni.</strong> Restoranti, room service-i, informacioni i hotelit: paguani për atë që ju duhet.</li>
</ul>
<h2>Një çmim për gjithë produktin</h2>
<p>Restoranti, beach bar-i, bari i pishinës dhe dhomat e hotelit janë pjesë e të njëjtës ofertë. Room service-i nuk është produkt më vete, por modul i së njëjtës menu.</p>
<h2>Pse nuk publikojmë një çmim të vetëm</h2>
<p>Një kafene me 8 tavolina dhe një resort me 80 dhoma dhe tre bare kanë nevoja shumë të ndryshme. Në vend që t'ju drejtojmë te një paketë që nuk ju përshtatet, ju përgatisim një ofertë të saktë për lokalin tuaj.</p>`,
    faq: [
      ["Sa kushton një menu dixhitale?", "Një shumë e njëhershme për menutë fizike dhe një abonim mujor që përfshin panelin e kontrollit dhe mbështetjen 7 ditë në javë. Çmimi i saktë varet nga numri i tavolinave dhe i dhomave."],
      ["A mund të paguaj në lek?", "Po. Oferta përgatitet në lek ose në euro, si t'ju përshtatet."],
      ["A mund të filloj me restorantin dhe t'i shtoj dhomat më vonë?", "Po. Mund të filloni me një pjesë të lokalit dhe të shtoni më vonë menu dhe module të tjera."],
      FAQ_TIME,
    ],
    related: [
      ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"],
      ["/sq/menu-druri", "Menu prej druri dhe 3D"],
      ["/sq/menu-dixhitale-restorant", "Restorante dhe kafene"],
    ],
  },

  "/sq/menu-nfc": {
    lang: "sq",
    country: "albania",
    pair: "/el/nfc-menou",
    crumb: "Menu NFC",
    title: "Menu NFC: menuja hapet me një prekje telefoni | TapMyMenu",
    description:
      "Menu NFC për restorante, beach bar dhe hotele: mysafiri prek tabelën me telefon dhe menuja hapet menjëherë, në gjuhën e vet. Me kod QR për çdo telefon.",
    h1: "Menu NFC: një prekje dhe menuja është hapur",
    lead:
      "Mysafiri afron telefonin te tabela në tavolinë dhe menuja hapet menjëherë, pa kamerë, pa skanim dhe pa aplikacion. Çdo menu NFC ka edhe kod QR për telefonat pa NFC.",
    service: "Menu NFC për restorante dhe hotele",
    body: `
<h2>Çfarë është NFC</h2>
<p>NFC është e njëjta teknologji që përdoret për pagesat me telefon. Një çip i vogël brenda tabelës së menusë e hap menunë sapo telefoni afrohet. Shumica e telefonave të sotëm e lexojnë pa asnjë aplikacion.</p>
<h2>Pse NFC dhe jo vetëm QR</h2>
<ul>
<li><strong>Më shpejt.</strong> Nuk duhet hapur kamera dhe as fokusuar kodi, mjafton një prekje.</li>
<li><strong>Funksionon edhe në dritë të dobët.</strong> Në tarracë në mbrëmje, ku kodi QR lexohet me vështirësi.</li>
<li><strong>Duket premium.</strong> Një tabelë druri me logon tuaj në vend të një letre me kod.</li>
</ul>
<p>Çdo menu ka gjithsesi edhe kod QR, që askush të mos mbetet pa menu. Lexoni më shumë te <a href="/sq/menu-qr">menuja QR</a> ose te artikulli <a href="/sq/blog/menu-qr-apo-nfc">QR apo NFC: cilën të zgjidhni</a>.</p>
<h2>Format e menusë NFC</h2>
<ul>
<li>Tabela druri të gdhendura për tavolinat dhe dhomat</li>
<li>Objekte të printuara 3D në ngjyrat e lokalit</li>
<li>Ngjitëse diskrete për banakun, shezlongët ose recepsionin</li>
</ul>
<p>Shihni <a href="/sq/menu-druri">menutë prej druri dhe 3D</a>.</p>
<h2>Shihni si e hapin mysafirët</h2>
<p>Paneli i kontrollit tregon sa herë hapet menuja me NFC, me QR ose me link, që të dini çfarë funksionon në lokalin tuaj.</p>`,
    faq: [
      ["A e kanë të gjithë telefonat NFC?", "Shumica e telefonave të sotëm po. Për ata që nuk e kanë ose e kanë të çaktivizuar, çdo menu ka edhe kod QR."],
      FAQ_APP,
      FAQ_TIME,
    ],
    related: [
      ["/sq/menu-qr", "Menu QR"],
      ["/sq/menu-druri", "Menu prej druri dhe 3D"],
      ["/sq/cmimet", "Çmimet"],
    ],
  },

  "/sq/menu-qr": {
    lang: "sq",
    country: "albania",
    pair: "/el/qr-menou",
    crumb: "Menu QR",
    title: "Menu QR që nuk është PDF | TapMyMenu",
    description:
      "Menu QR për restorante dhe hotele që hapet si faqe e vërtetë, jo si PDF: me foto, alergjenë dhe në gjuhën e mysafirit. Çmimet i ndryshoni vetë.",
    h1: "Menu QR, jo një PDF",
    lead:
      "Shumë menu QR janë thjesht një PDF i menusë së printuar: zmadhim, rrëshqitje dhe çmime të vjetra. Menuja jonë QR hapet si faqe e vërtetë, me foto dhe në gjuhën e mysafirit.",
    service: "Menu QR për restorante dhe hotele",
    body: `
<h2>Problemi me menutë PDF</h2>
<ul>
<li>Teksti është i vogël dhe duhet zmadhuar në telefon</li>
<li>Hapen ngadalë, sidomos me internet të dobët në plazh</li>
<li>Janë vetëm në një ose dy gjuhë</li>
<li>Çdo ndryshim çmimi kërkon një PDF të ri</li>
</ul>
<h2>Si është menuja jonë QR</h2>
<ul>
<li><strong>Faqe e lehtë për telefon</strong>, me kategori, foto dhe përshkrime</li>
<li><strong>Në gjuhën e mysafirit</strong>, automatikisht</li>
<li><strong>Gjithmonë e përditësuar</strong>: çmimet dhe pjatat i ndryshoni nga paneli</li>
<li><strong>Alergjenët</strong> të shënuar te çdo pjatë</li>
</ul>
<h2>QR dhe NFC bashkë</h2>
<p>Çdo menu fizike që prodhojmë ka edhe kod QR edhe çip NFC. Mysafiri zgjedh si ta hapë: me kamerë ose me një prekje. Shihni <a href="/sq/menu-nfc">menunë NFC</a>.</p>
<h2>Për çdo pjesë të lokalit</h2>
<p>Tavolinat, bari, plazhi dhe dhomat e hotelit përdorin të njëjtën menu. Shihni <a href="/sq/menu-dixhitale-restorant">restorantet</a>, <a href="/sq/menu-beach-bar">beach bar-et</a> dhe <a href="/sq/menu-dixhitale-hotel">hotelet</a>.</p>`,
    faq: [
      ["A mund ta përdor kodin QR që kam tani?", "Ju përgatisim kode të reja që hapin menunë dixhitale. Kodet e vjetra që hapin një PDF nuk mund të tregojnë foto, gjuhë ose çmime të përditësuara."],
      FAQ_APP,
      FAQ_TIME,
    ],
    related: [
      ["/sq/menu-nfc", "Menu NFC"],
      ["/sq/menu-ne-shume-gjuhe", "Menu në shumë gjuhë"],
      ["/sq/cmimet", "Çmimet"],
    ],
  },

  "/sq/menu-druri": {
    lang: "sq",
    country: "albania",
    pair: "/el/xylina-menou",
    crumb: "Menu prej druri dhe 3D",
    title: "Menu prej druri dhe 3D me NFC dhe kod QR | TapMyMenu",
    description:
      "Tabela druri të gdhendura me logon tuaj, objekte 3D dhe ngjitëse me çip NFC dhe kod QR, për tavolinat, barin, plazhin dhe dhomat e hotelit.",
    h1: "Menu prej druri dhe 3D",
    lead:
      "Pjesa që mysafiri prek me telefon: tabela druri të gdhendura me logon tuaj, objekte 3D në ngjyrat e lokalit ose ngjitëse diskrete. Secila me çip NFC dhe kod QR.",
    service: "Menu prej druri dhe 3D me NFC dhe QR",
    body: `
<h2>Tre forma, një menu</h2>
<div class="tmm-grid3">
<div class="tmm-card"><h3>Tabela druri</h3><p>Të gdhendura me logon dhe emrin e lokalit. Për tavolinat e restorantit dhe dhomat e hotelit.</p></div>
<div class="tmm-card"><h3>Objekte 3D</h3><p>Të printuara në formën dhe ngjyrat që i përshtaten lokalit tuaj. Për bare, kafene dhe lokale me stil të veçantë.</p></div>
<div class="tmm-card"><h3>Ngjitëse</h3><p>Të vogla dhe diskrete. Për banakun, recepsionin, shezlongët dhe çadrat në plazh.</p></div>
</div>
<h2>Dizajni është falas</h2>
<p>Ju përgatisim dizajnin sipas logos dhe stilit të lokalit tuaj, dhe e shihni para se të vendosni. Mund t'i kombinoni format: tabela në tavolina, ngjitëse në bar dhe te shezlongët.</p>
<h2>Si prodhohen</h2>
<p>Prodhimi zgjat rreth 2 javë pune pasi të miratoni dizajnin, dhe menutë ju vijnë gati për t'u vendosur. Çdo pjesë ka çipin NFC dhe kodin QR të saj, që lidhen me menunë tuaj dixhitale.</p>
<h2>Menuja brenda tyre</h2>
<p>Pjesët fizike nuk ndryshojnë kur ndryshon menuja: pjatat, çmimet dhe gjuhët i ndryshoni nga paneli. Lexoni më shumë për <a href="/sq/menu-nfc">menunë NFC</a> dhe <a href="/sq/">produktin e plotë</a>.</p>`,
    faq: [
      ["A duhet t'i ndërroj tabelat kur ndryshon menuja?", "Jo. Tabelat hapin menunë dixhitale, që e ndryshoni nga paneli. Pjesët fizike mbeten të njëjta."],
      ["A mund të kombinoj tabela dhe ngjitëse?", "Po. Për shembull tabela druri në tavolina dhe ngjitëse në bar, në recepsion dhe te shezlongët."],
      FAQ_TIME,
    ],
    related: [
      ["/sq/menu-nfc", "Menu NFC"],
      ["/sq/cmimet", "Çmimet"],
      ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"],
    ],
  },
};
