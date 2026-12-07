"use strict";

// Town and resort pages: 10 in Albanian (/sq/menu-dixhitale-<town>) and 10 in Greek
// (/el/psifiako-menou-<area>). Each has its own facts (who visits, what kind of venues,
// which languages menus need) so they are never the same page with the name swapped.
// No hreflang: the places differ per country.

const SQ_TOWNS = [
  {
    slug: "sarande",
    name: "Sarandë",
    in: "në Sarandë",
    lead: "Sarandë është zemra e Rivierës jugore: një shëtitore e gjatë me restorante, kafene dhe hotele, dhe mysafirë që ndërrohen çdo ditë gjatë verës.",
    who: "Përveç shqiptarëve nga vendi dhe diaspora, në Sarandë vijnë turistë nga Italia, Polonia, Gjermania, Çekia dhe Skandinavia, si dhe vizitorë ditorë që zbresin nga trageti i Korfuzit. Shumë prej tyre nuk flasin as shqip, as italisht.",
    venues: "Restorante me peshk dhe fruta deti në shëtitore, kafene dhe bare me pamje nga deti, hotele familjare dhe hotele më të mëdha në kodër. Shumë lokale janë hapur me shpejtësi vitet e fundit dhe ndryshojnë çmimet shpesh gjatë sezonit.",
    langs: ["shqip", "anglisht", "italisht", "polonisht", "gjermanisht", "çekisht", "greqisht"],
    faq: ["A ndihmon menuja dixhitale me mysafirët e tragetit nga Korfuzi?", "Po. Ata qëndrojnë pak orë dhe duan të zgjedhin shpejt. Menuja në gjuhën e telefonit të tyre e shkurton kohën te tavolina."],
  },
  {
    slug: "ksamil",
    name: "Ksamil",
    in: "në Ksamil",
    lead: "Në Ksamil gjithçka sillet rreth plazhit: shezlongë të mbushur nga mëngjesi deri në mbrëmje, beach bar njëri pas tjetrit dhe restorante me pamje nga ishujt.",
    who: "Ksamili tërheq çifte dhe familje nga e gjithë Evropa, shumë prej tyre nga Polonia, Italia, Çekia dhe vendet nordike, si dhe vizitorë që vijnë për Butrintin aty pranë. Shumica e mysafirëve qëndrojnë disa ditë dhe porosisin disa herë në ditë.",
    venues: "Beach bar dhe beach club me qindra shezlongë, restorante me peshk të freskët, kafene të vogla dhe bujtina e hotele familjare. Për beach bar-et, menuja te shezlongu kursen shumë vajtje-ardhje për kamarierët.",
    langs: ["shqip", "anglisht", "polonisht", "italisht", "çekisht", "gjermanisht"],
    faq: ["Si e hap mysafiri menunë nga shezlongu?", "Te çdo shezlong ose çadër vendoset një ngjitëse ose tabelë me çip NFC dhe kod QR. Mysafiri e hap menunë me telefon dhe thërret kamarierin kur ka zgjedhur."],
    links: [["/sq/menu-beach-bar", "Menu dixhitale për beach bar"]],
  },
  {
    slug: "himare-dhermi",
    name: "Himarë dhe Dhërmi",
    in: "në Himarë dhe Dhërmi",
    lead: "Nga Dhërmi te Himara, Riviera ka beach club të njohur, restorante në shkëmb mbi det dhe fshatra me bujtina të vogla.",
    who: "Dhërmi tërheq të rinj nga Shqipëria, Kosova dhe e gjithë Evropa, sidomos në verë dhe gjatë eventeve muzikore. Himara ka mysafirë familjarë dhe shumë vizitorë grekë, dhe greqishtja flitet edhe nga vendasit.",
    venues: "Beach club me muzikë dhe kokteje, restorante me peshk dhe kuzhinë të zonës, bujtina në fshatrat e vjetër dhe hotele butik. Në beach club-et çmimet e pijeve ndryshojnë shpesh, dhe menuja dixhitale ndryshohet me një klik.",
    langs: ["shqip", "anglisht", "greqisht", "italisht", "gjermanisht"],
    faq: ["A mund ta shfaqim menunë edhe në greqisht?", "Po. Menuja shfaqet automatikisht në gjuhën e telefonit, përfshirë greqishten, dhe shqipja mbetet gjithmonë e disponueshme."],
  },
  {
    slug: "vlore",
    name: "Vlorë",
    in: "në Vlorë",
    lead: "Vlora është qytet dhe resort në të njëjtën kohë: një lungomare e gjatë plot restorante e kafene, dhe plazhe nga qyteti deri në Radhimë dhe Orikum.",
    who: "Vlora ka mysafirë shqiptarë gjatë gjithë vitit dhe një valë të madhe turistësh në verë, nga Italia, Kosova, Polonia dhe pjesa tjetër e Evropës. Shumë mysafirë vijnë edhe për ekskursione me varkë drejt Sazanit dhe Karaburunit.",
    venues: "Restorante peshku dhe pica në lungomare, kafene që punojnë gjithë vitin, hotele në qytet dhe resorte përgjatë bregdetit drejt Orikumit. Lokalet që punojnë edhe në dimër kanë nevojë për menu që ndryshon me sezonin.",
    langs: ["shqip", "anglisht", "italisht", "polonisht", "gjermanisht"],
    faq: ["A mund të kem menu dimri dhe menu vere?", "Po. I ndryshoni pjatat dhe çmimet nga paneli kur ndryshon sezoni, pa printuar menu të reja."],
  },
  {
    slug: "durres",
    name: "Durrës dhe Golem",
    in: "në Durrës dhe Golem",
    lead: "Durrësi dhe Golemi janë plazhi më i afërt për Tiranën: hotele të mëdha në vijë të parë, restorante në rërë dhe një sezon që fillon herët dhe mbaron vonë.",
    who: "Këtu vijnë shumë familje nga Tirana dhe nga Kosova, turistë nga Maqedonia e Veriut dhe një numër në rritje vizitorësh nga Evropa që zbresin nga porti dhe aeroporti. Në fundjavë mbushet edhe me mysafirë nga Tirana.",
    venues: "Hotele me shumë kate në vijë të parë me restorant, bar pishine dhe plazh, restorante në rërë, beach bar dhe kafene në qytet pranë amfiteatrit romak. Për hotelet me disa pika shërbimi, një menu e vetme për të gjitha është avantazh i madh.",
    langs: ["shqip", "anglisht", "italisht", "maqedonisht", "gjermanisht", "polonisht"],
    faq: ["Kemi restorant, bar pishine dhe plazh. A na duhen tre menu?", "Jo. E njëjta menu dixhitale mbulon të gjitha pikat, dhe çdo pikë shfaq vetëm pjesën që i përket. Shihni menunë për hotele dhe resorte."],
    links: [["/sq/menu-dixhitale-hotel", "Menu dixhitale për hotele dhe resorte"]],
  },
  {
    slug: "shengjin",
    name: "Shëngjin",
    in: "në Shëngjin",
    lead: "Shëngjini është plazhi i veriut: rërë e gjatë, hotele familjare dhe restorante peshku afër portit.",
    who: "Shumica e mysafirëve vijnë nga Kosova dhe nga veriu i Shqipërisë, me familje dhe për disa ditë. Gjithnjë e më shumë vizitorë vijnë edhe nga Evropa, shpesh të kombinuar me Shkodrën dhe Alpet.",
    venues: "Hotele familjare me restorant, restorante peshku, beach bar përgjatë plazhit dhe kafene. Sezoni është i ngjeshur në korrik dhe gusht, kur stafi ka më pak kohë për të shpjeguar menunë.",
    langs: ["shqip", "anglisht", "gjermanisht", "italisht"],
    faq: ["Sezoni ynë është i shkurtër. A ia vlen?", "Pikërisht në një sezon të ngjeshur menuja dixhitale kursen më shumë kohë: mysafiri zgjedh vetë, në gjuhën e vet, dhe kamarieri vjen kur ai është gati."],
  },
  {
    slug: "tirane",
    name: "Tiranë",
    in: "në Tiranë",
    lead: "Tirana punon gjithë vitin: restorante dhe kafene në Bllok e në qendër, hotele biznesi dhe një numër në rritje turistësh të huaj.",
    who: "Përveç tiranasve, qyteti pret udhëtarë biznesi, pjesëmarrës në konferenca dhe turistë që e nisin ose e mbyllin udhëtimin në Shqipëri këtu. Shumë prej tyre janë në qytet vetëm një ose dy netë dhe duan të zgjedhin shpejt.",
    venues: "Restorante, bare dhe kafene në Bllok dhe në qendër, hotele biznesi dhe hotele butik, restorante tradicionale dhe lokale të reja që ndryshojnë menunë shpesh. Në hotelet e biznesit, room service-i nga telefoni është shumë i kërkuar.",
    langs: ["shqip", "anglisht", "italisht", "gjermanisht", "turqisht", "frëngjisht"],
    faq: ["A funksionon room service-i për hotele biznesi?", "Po. Mysafiri porosit në dhomë nga telefoni i vet, në gjuhën e vet, dhe gjen aty edhe informacionin e hotelit dhe asistentin AI."],
    links: [["/sq/menu-dixhitale-hotel#room-service", "Room service nga telefoni"]],
  },
  {
    slug: "shkoder",
    name: "Shkodër",
    in: "në Shkodër",
    lead: "Shkodra është porta e Alpeve dhe e liqenit: kafene në rrugën e këmbësorëve, restorante me peshk liqeni dhe bujtina për ata që nisen drejt Thethit dhe Valbonës.",
    who: "Në Shkodër ndalen shumë alpinistë dhe udhëtarë me çantë shpine nga Gjermania, Çekia, Polonia, Holanda dhe vende të tjera, shpesh vetëm për një ose dy netë. Ata kërkojnë ushqim lokal dhe duan ta kuptojnë çfarë po porosisin.",
    venues: "Kafene dhe restorante në qendër, restorante buzë liqenit, hostele, bujtina dhe hotele të vogla. Pjatat lokale kanë emra që mysafirët e huaj nuk i njohin, ndaj përshkrimi në gjuhën e tyre bën diferencën.",
    langs: ["shqip", "anglisht", "gjermanisht", "çekisht", "polonisht", "holandisht", "italisht"],
    faq: ["Si t'i shpjegojmë pjatat tradicionale?", "Mbani emrin shqip të pjatës dhe shtoni një përshkrim të shkurtër. Mysafiri e lexon përshkrimin në gjuhën e vet."],
    links: [["/sq/menu-ne-shume-gjuhe", "Menu në shumë gjuhë"]],
  },
  {
    slug: "berat",
    name: "Berat",
    in: "në Berat",
    lead: "Berati, qyteti i një mijë dritareve, jeton nga turizmi kulturor: bujtina në shtëpitë e vjetra, restorante tradicionale dhe kantina vere.",
    who: "Mysafirët vijnë nga e gjithë Evropa dhe më gjerë, shpesh me tura të organizuara ose me makinë me qira, dhe qëndrojnë një ose dy netë. Shumë prej tyre interesohen për verën dhe kuzhinën lokale.",
    venues: "Bujtina dhe hotele butik në Mangalem dhe Gorica, restorante me kuzhinë tradicionale, kafene dhe kantina që ofrojnë degustime. Në bujtinat e vogla, një menu dixhitale me informacionin e shtëpisë zëvendëson pyetjet e shumta te pronari.",
    langs: ["shqip", "anglisht", "italisht", "gjermanisht", "frëngjisht", "spanjisht"],
    faq: ["Kemi një bujtinë me pak dhoma. A na përshtatet?", "Po. Funksionon njësoj për një bujtinë me 5 dhoma dhe për një hotel të madh: menuja e mëngjesit, informacioni i shtëpisë dhe porositë në dhomë në një vend."],
  },
  {
    slug: "gjirokaster",
    name: "Gjirokastër",
    in: "në Gjirokastër",
    lead: "Gjirokastra, qyteti i gurit, ka bazarin, kalanë dhe shtëpitë e vjetra, dhe një numër gjithnjë e më të madh mysafirësh të huaj.",
    who: "Mysafirët janë kryesisht turistë kulturorë nga Evropa dhe vizitorë që kombinojnë qytetin me Rivierën dhe Sarandën. Shumë vijnë edhe nga Greqia, aq pranë kufirit.",
    venues: "Restorante tradicionale në bazar, kafene me pamje nga lugina, bujtina në shtëpitë e gurit dhe hotele të vogla. Specialitetet lokale si qifqiu dhe oshafi kanë nevojë për një përshkrim të mirë në gjuhën e mysafirit.",
    langs: ["shqip", "anglisht", "greqisht", "italisht", "gjermanisht", "frëngjisht"],
    faq: ["A mund ta shfaqim menunë në greqisht për vizitorët nga Greqia?", "Po. Menuja shfaqet automatikisht në gjuhën e telefonit, përfshirë greqishten."],
  },
];

const EL_TOWNS = [
  {
    slug: "kassandra",
    name: "Κασσάνδρα",
    in: "στην Κασσάνδρα",
    lead: "Η Κασσάνδρα είναι η πιο πολυσύχναστη χερσόνησος της Χαλκιδικής: μεγάλα resort, beach bar, ταβέρνες και νυχτερινή ζωή από το Καλλίθεα και το Χανιώτη μέχρι το Πευκοχώρι.",
    who: "Εδώ έρχονται πολλοί επισκέπτες από τα Βαλκάνια, κυρίως από τη Σερβία, τη Βουλγαρία, τη Ρουμανία και τη Βόρεια Μακεδονία, μαζί με Γερμανούς, Βρετανούς και Θεσσαλονικείς τα Σαββατοκύριακα. Συχνά η ίδια ταβέρνα σερβίρει πέντε γλώσσες το ίδιο βράδυ.",
    venues: "All-inclusive resort και μεγάλα ξενοδοχεία με πολλά σημεία εξυπηρέτησης, beach bar με εκατοντάδες ξαπλώστρες, ταβέρνες, καφέ και κλαμπ. Για τα resort, ένα μενού για εστιατόριο, πισίνα, παραλία και δωμάτια απλοποιεί πολύ τη δουλειά.",
    langs: ["ελληνικά", "σερβικά", "βουλγαρικά", "ρουμανικά", "αγγλικά", "γερμανικά"],
    faq: ["Έχουμε resort με εστιατόριο, πισίνα και παραλία. Χρειαζόμαστε τρία μενού;", "Όχι. Το ίδιο ψηφιακό μενού καλύπτει όλα τα σημεία, και κάθε σημείο δείχνει μόνο το κομμάτι που το αφορά."],
    links: [["/el/psifiako-menou-xenodocheio", "Ψηφιακό μενού για ξενοδοχεία και resort"]],
  },
  {
    slug: "sithonia",
    name: "Σιθωνία",
    in: "στη Σιθωνία",
    lead: "Η Σιθωνία είναι η πιο ήσυχη και πράσινη χερσόνησος της Χαλκιδικής: πευκοδάση, καθαρά νερά, κάμπινγκ και ταβέρνες στον Νέο Μαρμαρά, στη Νικήτη και στη Σάρτη.",
    who: "Οι επισκέπτες είναι κυρίως οικογένειες και ζευγάρια από τη Σερβία, τη Βουλγαρία, τη Ρουμανία, τη Γερμανία και την Αυστρία, πολλοί από τους οποίους επιστρέφουν κάθε χρόνο. Μένουν περισσότερες μέρες και τρώνε έξω συχνά.",
    venues: "Οικογενειακές ταβέρνες με ψάρι, beach bar σε μικρούς κόλπους, κάμπινγκ με εστιατόριο, ενοικιαζόμενα δωμάτια και μεγάλα resort. Πολλά καταστήματα είναι οικογενειακά και δεν έχουν χρόνο να μεταφράσουν τον κατάλογο σε πέντε γλώσσες.",
    langs: ["ελληνικά", "σερβικά", "βουλγαρικά", "ρουμανικά", "γερμανικά", "αγγλικά"],
    faq: ["Είμαστε οικογενειακή ταβέρνα. Θα μπορέσουμε να το διαχειριστούμε;", "Ναι. Αλλάζετε πιάτα και τιμές από το κινητό σε λίγα δευτερόλεπτα, και ο επισκέπτης διαβάζει το μενού στη γλώσσα του χωρίς να μεταφράσετε τίποτα."],
  },
  {
    slug: "thessaloniki",
    name: "Θεσσαλονίκη",
    in: "στη Θεσσαλονίκη",
    lead: "Η Θεσσαλονίκη δουλεύει όλο τον χρόνο: εστιατόρια στα Λαδάδικα, καφέ στη Νέα Παραλία, μπαρ, ξενοδοχεία πόλης και μια φημισμένη γαστρονομική κουλτούρα.",
    who: "Εκτός από τους κατοίκους, η πόλη υποδέχεται επισκέπτες για εκθέσεις και συνέδρια, φοιτητές, ταξιδιώτες city break από όλη την Ευρώπη και τουρίστες που περνούν από το αεροδρόμιο προς τη Χαλκιδική. Πολλοί έρχονται από τη Βουλγαρία, τη Σερβία, την Κύπρο και την Τουρκία.",
    venues: "Εστιατόρια και μεζεδοπωλεία, καφέ και μπαρ, ζαχαροπλαστεία και μπουγατσάδικα, ξενοδοχεία επαγγελματικού τουρισμού και boutique ξενοδοχεία. Στα ξενοδοχεία της πόλης, το room service από το κινητό λύνει τις αργές ώρες της ρεσεψιόν.",
    langs: ["ελληνικά", "αγγλικά", "βουλγαρικά", "σερβικά", "τουρκικά", "γερμανικά"],
    faq: ["Δουλεύουμε όλο τον χρόνο. Αλλάζει κάτι για εμάς;", "Μπορείτε να αλλάζετε το μενού ανά εποχή ή να έχετε πρωινό, μεσημεριανό και βραδινό κατάλογο, όλα από τον ίδιο πίνακα ελέγχου."],
    links: [["/el/psifiako-menou-xenodocheio#room-service", "Room service από το κινητό"]],
  },
  {
    slug: "kavala",
    name: "Καβάλα",
    in: "στην Καβάλα",
    lead: "Η Καβάλα είναι λιμάνι, πόλη και θέρετρο μαζί: η παλιά πόλη στην Παναγία, ψαροταβέρνες στο λιμάνι και παραλίες σε μικρή απόσταση.",
    who: "Η Καβάλα είναι από τους πρώτους προορισμούς για Βούλγαρους επισκέπτες, λόγω της απόστασης από τα σύνορα. Έρχονται επίσης Ρουμάνοι, Τούρκοι, Γερμανοί και επιβάτες προς τη Θάσο.",
    venues: "Ψαροταβέρνες και ουζερί στο λιμάνι, καφέ στην παραλία, εστιατόρια στην παλιά πόλη, ξενοδοχεία πόλης και παραλιακά ξενοδοχεία στη γύρω περιοχή. Πολλά καταστήματα ήδη εξυπηρετούν Βούλγαρους πελάτες χωρίς μενού στα βουλγαρικά.",
    langs: ["ελληνικά", "βουλγαρικά", "ρουμανικά", "τουρκικά", "αγγλικά", "γερμανικά"],
    faq: ["Μπορεί το μενού να εμφανίζεται στα βουλγαρικά;", "Ναι. Εμφανίζεται αυτόματα στη γλώσσα του κινητού, μαζί με τα βουλγαρικά, και τα ελληνικά είναι πάντα διαθέσιμα. Είμαστε και εμείς από τη Βουλγαρία."],
  },
  {
    slug: "thasos",
    name: "Θάσος",
    in: "στη Θάσο",
    lead: "Η Θάσος είναι νησί για οικογένειες και ζευγάρια: ο Λιμένας, η Χρυσή Αμμουδιά, ο Ποτός και η Σκάλα Πρίνου γεμίζουν από τον Ιούνιο μέχρι τον Σεπτέμβριο.",
    who: "Μεγάλο μέρος των επισκεπτών έρχεται από τη Βουλγαρία και τη Ρουμανία, μαζί με Σέρβους, Πολωνούς, Τσέχους και Γερμανούς. Οι περισσότεροι μένουν σε ενοικιαζόμενα δωμάτια και τρώνε έξω κάθε μέρα.",
    venues: "Ταβέρνες και ψαροταβέρνες, beach bar, καφέ στους παραλιακούς δρόμους, ενοικιαζόμενα δωμάτια, studios και ξενοδοχεία. Η σεζόν είναι πυκνή, και ο χρόνος του σερβιτόρου στο τραπέζι μετράει.",
    langs: ["ελληνικά", "βουλγαρικά", "ρουμανικά", "σερβικά", "πολωνικά", "τσέχικα", "γερμανικά"],
    faq: ["Έχουμε ενοικιαζόμενα δωμάτια, όχι εστιατόριο. Μας αφορά;", "Ναι. Στα δωμάτια, το ίδιο ταμπλό ανοίγει τις πληροφορίες του καταλύματος: Wi-Fi, ώρες, κανόνες, προτάσεις για φαγητό, στη γλώσσα του επισκέπτη."],
  },
  {
    slug: "paralia-katerinis",
    name: "Παραλία Κατερίνης",
    in: "στην Παραλία Κατερίνης",
    lead: "Η Παραλία Κατερίνης, κάτω από τον Όλυμπο, είναι ένα από τα πιο ζωντανά θέρετρα της Βόρειας Ελλάδας: μεγάλη αμμουδιά, beach bar, ταβέρνες και ενοικιαζόμενα διαμερίσματα.",
    who: "Η Παραλία Κατερίνης είναι διαχρονικά αγαπημένη στους επισκέπτες από τη Σερβία, και έρχονται επίσης πολλοί από τη Βόρεια Μακεδονία, τη Βουλγαρία, τη Ρουμανία, την Πολωνία και την Τσεχία. Πολλοί ταξιδεύουν με το αυτοκίνητο και μένουν μία ή δύο εβδομάδες.",
    venues: "Beach bar κατά μήκος της παραλίας, ταβέρνες και ψητοπωλεία, καφέ και μπαρ, ενοικιαζόμενα διαμερίσματα και ξενοδοχεία. Πολλά καταστήματα έχουν ήδη σερβικά στον κατάλογο, αλλά σπάνια ενημερωμένα.",
    langs: ["ελληνικά", "σερβικά", "μακεδονικά", "βουλγαρικά", "ρουμανικά", "πολωνικά", "τσέχικα"],
    faq: ["Ο κατάλογός μας είναι ήδη στα σερβικά. Τι κερδίζουμε;", "Κάθε επισκέπτης βλέπει το μενού στη δική του γλώσσα, όχι μόνο στα σερβικά, και κάθε αλλαγή τιμής φαίνεται αμέσως σε όλες τις γλώσσες χωρίς επανεκτύπωση."],
  },
  {
    slug: "nea-kallikratia",
    name: "Νέα Καλλικράτεια",
    in: "στη Νέα Καλλικράτεια",
    lead: "Η Νέα Καλλικράτεια, η πρώτη στάση της Χαλκιδικής από τη Θεσσαλονίκη, έχει μια μεγάλη παραλιακή με καφέ, ταβέρνες και μπαρ που ζουν και εκτός καλοκαιριού.",
    who: "Εδώ έρχονται πολλοί Θεσσαλονικείς με εξοχικά και επισκέπτες για το Σαββατοκύριακο, και το καλοκαίρι τουρίστες από τη Σερβία, τη Βουλγαρία και τη Ρουμανία. Η πελατεία αλλάζει πολύ από τις καθημερινές στα Σαββατοκύριακα.",
    venues: "Καφέ και μπαρ στην παραλιακή, ταβέρνες και ψαροταβέρνες, ζαχαροπλαστεία, beach bar και μικρά ξενοδοχεία. Με το ψηφιακό μενού μπορείτε να έχετε διαφορετικές προτάσεις για τις καθημερινές και για το Σαββατοκύριακο.",
    langs: ["ελληνικά", "σερβικά", "βουλγαρικά", "ρουμανικά", "αγγλικά"],
    faq: ["Μπορούμε να έχουμε προτάσεις ημέρας;", "Ναι. Προσθέτετε ή κρύβετε πιάτα από τον πίνακα ελέγχου όποτε θέλετε, και η αλλαγή φαίνεται αμέσως σε κάθε τραπέζι."],
  },
  {
    slug: "asprovalta",
    name: "Ασπροβάλτα",
    in: "στην Ασπροβάλτα",
    lead: "Η Ασπροβάλτα, στον Στρυμονικό κόλπο, συνδυάζει εξοχικά Θεσσαλονικέων, οικογενειακές ταβέρνες και μια μεγάλη αμμουδιά στον δρόμο από τη Βουλγαρία προς τη θάλασσα.",
    who: "Οι επισκέπτες είναι κυρίως οικογένειες από τη Θεσσαλονίκη και τη Βουλγαρία, που φτάνει κανείς σε λίγες ώρες οδικώς, καθώς και από τη Ρουμανία και τη Σερβία. Πολλοί έρχονται για το Σαββατοκύριακο.",
    venues: "Οικογενειακές ταβέρνες, ψαροταβέρνες, καφέ και beach bar, ενοικιαζόμενα δωμάτια και μικρά ξενοδοχεία. Για τα καταστήματα με πολλούς Βούλγαρους πελάτες, ο κατάλογος στη γλώσσα τους κάνει μεγάλη διαφορά.",
    langs: ["ελληνικά", "βουλγαρικά", "ρουμανικά", "σερβικά", "αγγλικά"],
    faq: ["Είστε κοντά μας;", "Ναι. Είμαστε στη Βουλγαρία, λίγες ώρες από τον Στρυμονικό κόλπο, και ετοιμάζουμε το σχέδιο και την προσφορά από απόσταση."],
  },
  {
    slug: "leptokarya",
    name: "Λεπτοκαρυά",
    in: "στη Λεπτοκαρυά",
    lead: "Η Λεπτοκαρυά, ανάμεσα στον Όλυμπο και τη θάλασσα, έχει μεγάλη παραλία, ταβέρνες, beach bar και εύκολη πρόσβαση στην Πλάκα και στο κάστρο του Πλαταμώνα.",
    who: "Έρχονται πολλοί επισκέπτες από τη Σερβία, τη Βόρεια Μακεδονία, τη Βουλγαρία και την Πολωνία, συχνά οικογένειες που μένουν σε διαμερίσματα για μία ή δύο εβδομάδες. Πολλοί συνδυάζουν τη θάλασσα με εκδρομές στον Όλυμπο.",
    venues: "Ταβέρνες και ψητοπωλεία, beach bar, καφέ, ενοικιαζόμενα διαμερίσματα και ξενοδοχεία. Οι οικογένειες με παιδιά θέλουν να βλέπουν τα αλλεργιογόνα καθαρά, στη γλώσσα τους.",
    langs: ["ελληνικά", "σερβικά", "μακεδονικά", "βουλγαρικά", "πολωνικά", "αγγλικά"],
    faq: ["Πώς εμφανίζονται τα αλλεργιογόνα;", "Σημειώνονται μία φορά σε κάθε πιάτο και εμφανίζονται στη γλώσσα του επισκέπτη."],
    links: [["/el/blog/14-allergiogona-sto-menou", "Τα 14 αλλεργιογόνα στο μενού"]],
  },
  {
    slug: "alexandroupoli",
    name: "Αλεξανδρούπολη",
    in: "στην Αλεξανδρούπολη",
    lead: "Η Αλεξανδρούπολη είναι πόλη με ζωή όλο τον χρόνο: καφέ και ταβέρνες στην παραλία, φοιτητές, και το λιμάνι προς τη Σαμοθράκη.",
    who: "Εκτός από τους κατοίκους και τους φοιτητές, η πόλη υποδέχεται επισκέπτες από τη Βουλγαρία και την Τουρκία, ταξιδιώτες προς τη Σαμοθράκη και επαγγελματίες. Το καλοκαίρι οι παραλίες της γύρω περιοχής γεμίζουν.",
    venues: "Καφέ και μπαρ στην παραλία, ψαροταβέρνες και μεζεδοπωλεία, ξενοδοχεία πόλης και παραλιακά ξενοδοχεία. Τα καταστήματα που δουλεύουν όλο τον χρόνο χρειάζονται μενού που αλλάζει εύκολα με την εποχή.",
    langs: ["ελληνικά", "βουλγαρικά", "τουρκικά", "αγγλικά", "γερμανικά"],
    faq: ["Μπορεί το μενού να εμφανίζεται στα τουρκικά και στα βουλγαρικά;", "Ναι. Εμφανίζεται αυτόματα στη γλώσσα του κινητού κάθε επισκέπτη, και τα ελληνικά είναι πάντα διαθέσιμα."],
  },
];

function sqPage(t) {
  const links = [...(t.links || []), ["/sq/", "Menu dixhitale NFC dhe QR"], ["/sq/menu-dixhitale-hotel", "Hotele dhe resorte"], ["/sq/cmimet", "Çmimet"]];
  return {
    lang: "sq",
    country: "albania",
    town: t.name,
    crumb: t.name,
    title: `Menu dixhitale ${t.in} për restorante dhe hotele | TapMyMenu`,
    description: `Menu dixhitale NFC dhe QR për restorante, beach bar dhe hotele ${t.in}: në gjuhën e çdo mysafiri, me çmime që i ndryshoni vetë dhe room service.`,
    h1: `Menu dixhitale ${t.in}`,
    lead: t.lead,
    service: `Menu dixhitale NFC dhe QR ${t.in}`,
    body: `
<h2>Kush vjen ${t.in}</h2>
<p>${t.who}</p>
<h2>Lokalet ${t.in}</h2>
<p>${t.venues}</p>
<h2>Gjuhët që i duhen menusë</h2>
<p>Menuja shfaqet automatikisht në gjuhën e telefonit të mysafirit. ${t.in.replace(/^në/, "Në")} kjo do të thotë kryesisht: ${t.langs.join(", ")}.</p>
<h2>Si ndihmon TapMyMenu</h2>
<p>Një menu e vetme për tavolinat, barin, plazhin dhe dhomat: mysafiri e hap me një prekje telefoni ose me kodin QR, dhe ju i ndryshoni pjatat dhe çmimet nga paneli. Hotelet marrin edhe <a href="/sq/menu-dixhitale-hotel#room-service">room service nga telefoni</a>.</p>
<p>Prodhimi zgjat rreth 2 javë pas miratimit të dizajnit, ndaj për sezonin na shkruani sa më herët.</p>`,
    faq: [t.faq, ["Sa kushton?", "Një shumë e njëhershme për menutë fizike dhe një abonim mujor. Oferta e saktë varet nga numri i tavolinave dhe i dhomave, në lek ose në euro."]],
    related: links,
  };
}

function elPage(t) {
  const links = [...(t.links || []), ["/el/", "Ψηφιακό μενού NFC και QR"], ["/el/psifiako-menou-xenodocheio", "Ξενοδοχεία και resort"], ["/el/times", "Τιμές"]];
  const In = t.in.charAt(0).toUpperCase() + t.in.slice(1);
  return {
    lang: "el",
    country: "greece",
    town: t.name,
    crumb: t.name,
    title: `Ψηφιακό μενού ${t.in} για εστιατόρια και ξενοδοχεία | TapMyMenu`,
    description: `Ψηφιακό μενού NFC και QR για εστιατόρια, beach bar και ξενοδοχεία ${t.in}: στη γλώσσα κάθε επισκέπτη, με τιμές που αλλάζετε μόνοι σας και room service.`,
    h1: `Ψηφιακό μενού ${t.in}`,
    lead: t.lead,
    service: `Ψηφιακό μενού NFC και QR ${t.in}`,
    body: `
<h2>Ποιοι έρχονται ${t.in}</h2>
<p>${t.who}</p>
<h2>Τα καταστήματα ${t.in}</h2>
<p>${t.venues}</p>
<h2>Οι γλώσσες που χρειάζεται το μενού</h2>
<p>Το μενού εμφανίζεται αυτόματα στη γλώσσα του κινητού του επισκέπτη. ${In} αυτό σημαίνει κυρίως: ${t.langs.join(", ")}.</p>
<h2>Πώς βοηθά το TapMyMenu</h2>
<p>Ένα ενιαίο μενού για τα τραπέζια, το μπαρ, την παραλία και τα δωμάτια: ο επισκέπτης το ανοίγει με ένα άγγιγμα του κινητού ή με τον κωδικό QR, και εσείς αλλάζετε πιάτα και τιμές από τον πίνακα ελέγχου. Τα ξενοδοχεία έχουν και <a href="/el/psifiako-menou-xenodocheio#room-service">room service από το κινητό</a>.</p>
<p>Η κατασκευή διαρκεί περίπου 2 εβδομάδες μετά την έγκριση του σχεδίου, γι' αυτό για τη σεζόν επικοινωνήστε μαζί μας το συντομότερο.</p>`,
    faq: [t.faq, ["Πόσο κοστίζει;", "Ένα εφάπαξ ποσό για τα φυσικά μενού και μια μηνιαία συνδρομή, σε ευρώ. Η ακριβής προσφορά εξαρτάται από τον αριθμό των τραπεζιών και των δωματίων."]],
    related: links,
  };
}

const TOWN_PAGES = {};
for (const t of SQ_TOWNS) TOWN_PAGES[`/sq/menu-dixhitale-${t.slug}`] = sqPage(t);
for (const t of EL_TOWNS) TOWN_PAGES[`/el/psifiako-menou-${t.slug}`] = elPage(t);

const TOWN_LINKS = {
  sq: SQ_TOWNS.map((t) => [`/sq/menu-dixhitale-${t.slug}`, t.name]),
  el: EL_TOWNS.map((t) => [`/el/psifiako-menou-${t.slug}`, t.name]),
};

module.exports = { TOWN_PAGES, TOWN_LINKS };
