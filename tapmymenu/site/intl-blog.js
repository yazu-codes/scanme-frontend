"use strict";

// Albanian and Greek blog posts (/sq/blog/<slug>, /el/blog/<slug>).
// review: "pending" = published, but not yet checked by a native speaker. Set it to
// "done" (or remove it) once a reviewer has read the post. Nothing is shown to visitors.

const POSTS = {
  sq: [
    {
      slug: "menu-qr-apo-nfc",
      date: "2026-12-07",
      review: "pending",
      title: "Menu QR apo NFC: cilën të zgjidhni për lokalin tuaj | TapMyMenu",
      description:
        "Dallimi midis menusë QR dhe NFC, në gjuhë të thjeshtë: si hapet secila, ku funksionon më mirë dhe pse shumë restorante dhe hotele zgjedhin të dyja.",
      h1: "Menu QR apo NFC: cilën të zgjidhni",
      lead: "Të dyja hapin të njëjtën menu dixhitale në telefonin e mysafirit. Dallimi është si hapet, sa shpejt dhe si duket në tavolinë.",
      body: `
<h2>Menuja QR në pak fjalë</h2>
<p>Kodi QR është katrori bardh e zi që mysafiri e skanon me kamerën e telefonit. E njohin pothuajse të gjithë, funksionon në çdo telefon me kamerë dhe kushton pak për t'u printuar. Për këtë arsye u përhap shumë pas vitit 2020.</p>
<p>Problemi nuk është kodi, por çfarë hap. Shumë lokale e lidhin kodin QR me një PDF të menusë së printuar: tekst i vogël, ngarkim i ngadaltë dhe çmime që nuk përditësohen. Një kod QR që hap një menu të vërtetë dixhitale, me foto dhe në gjuhën e mysafirit, është krejt tjetër përvojë.</p>
<h2>Menuja NFC në pak fjalë</h2>
<p>NFC është teknologjia e pagesave me telefon. Një çip i vogël brenda tabelës së menusë e hap menunë sapo mysafiri afron telefonin, pa hapur kamerën. Shumica e telefonave të sotëm e lexojnë pa asnjë aplikacion.</p>
<h2>Krahasimi</h2>
<ul>
<li><strong>Shpejtësia:</strong> NFC hapet me një prekje; QR kërkon hapjen e kamerës dhe fokusimin.</li>
<li><strong>Drita:</strong> NFC funksionon edhe në tarracë në mbrëmje; QR lexohet me vështirësi kur ka pak dritë ose reflektim.</li>
<li><strong>Telefonat:</strong> QR funksionon në çdo telefon me kamerë; NFC në shumicën e telefonave të sotëm, por disa e kanë të çaktivizuar.</li>
<li><strong>Pamja:</strong> NFC fshihet brenda një tabele druri ose objekti me logon tuaj; QR është gjithmonë i dukshëm.</li>
</ul>
<h2>Pse jo të dyja?</h2>
<p>Zgjidhja më e mirë në praktikë është një menu fizike me të dyja: çip NFC për ata që duan një prekje dhe kod QR për të gjithë të tjerët. Kështu askush nuk mbetet pa menu, dhe lokali duket më i kujdesshëm se me një letër me kod të ngjitur në tavolinë.</p>
<h2>Çfarë ka më shumë rëndësi se QR apo NFC</h2>
<p>Mysafiri nuk kujtohet nëse e hapi menunë me kamerë apo me prekje. Kujtohet nëse e kuptoi menunë, nëse pa foto, nëse çmimet ishin të sakta dhe nëse u desh të priste kamarierin. Ndaj, para se të zgjidhni teknologjinë, pyesni:</p>
<ol>
<li>A shfaqet menuja në gjuhën e mysafirit?</li>
<li>A mund t'i ndryshoni çmimet vetë, menjëherë?</li>
<li>A ka foto dhe alergjenë?</li>
<li>A funksionon e njëjta menu në bar, në plazh dhe në dhomat e hotelit?</li>
</ol>
<p>Lexoni më shumë për <a href="/sq/menu-nfc">menunë NFC</a>, <a href="/sq/menu-qr">menunë QR</a> dhe <a href="/sq/menu-druri">menutë prej druri dhe 3D</a> që i mbajnë të dyja.</p>`,
    },
    {
      slug: "menu-per-turistet-italiane-polake-gjermane",
      date: "2026-12-07",
      review: "pending",
      title: "Si t'u shërbeni mysafirëve të huaj në gjuhën e tyre | TapMyMenu",
      description:
        "Këshilla praktike për restorante dhe hotele në Shqipëri që presin mysafirë nga Italia, Polonia, Gjermania dhe gjithë Evropa: menuja, alergjenët, çmimet dhe stafi.",
      h1: "Si t'u shërbeni mysafirëve nga Italia, Polonia dhe Gjermania në gjuhën e tyre",
      lead: "Mysafirët e huaj nuk presin që kamarieri të flasë gjuhën e tyre. Presin të kuptojnë çfarë po porosisin. Ja si ta arrini pa përkthyes dhe pa menu me pesë gjuhë.",
      body: `
<h2>1. Mos e kufizoni menunë në tre gjuhë</h2>
<p>Menuja në shqip, anglisht dhe italisht ishte e mjaftueshme dikur. Sot në bregdet vijnë mysafirë nga Polonia, Çekia, Gjermania, Skandinavia, Franca dhe shumë vende të tjera. Shumë prej tyre e flasin anglishten pak ose aspak, sidomos të moshuarit dhe familjet. Një menu dixhitale që shfaqet në gjuhën e telefonit të mysafirit e zgjidh këtë pa shtuar faqe në menunë e printuar.</p>
<h2>2. Mbani emrat shqip, shtoni përshkrime</h2>
<p>Tavë kosi, fërgesë, byrek, qofte, sufllaqe: këta emra janë pjesë e përvojës dhe nuk duhen përkthyer fjalë për fjalë. Shtoni një përshkrim të shkurtër të përbërësve dhe të gatimit ("mish qengji i pjekur me kos dhe vezë"), dhe mysafiri e lexon atë në gjuhën e vet.</p>
<h2>3. Shënoni alergjenët qartë</h2>
<p>Mysafirët nga Evropa janë mësuar të shohin alergjenët në menu. Gluteni, qumështi, vezët, arrat, peshku dhe frutat e detit janë pyetjet më të shpeshta. Kur alergjenët janë të shënuar te çdo pjatë dhe në gjuhën e mysafirit, kamarieri merr më pak pyetje dhe rreziku i gabimeve bie.</p>
<h2>4. Çmimet të qarta, në monedhën që përdorni</h2>
<p>Shumë lokale turistike pranojnë edhe lekë edhe euro. Nëse e bëni këtë, shkruani qartë në menu cilën monedhë përdorni për çmimet dhe si llogaritet tjetra. Paqartësia te llogaria është një nga arsyet më të shpeshta të vlerësimeve negative.</p>
<h2>5. Fotot shesin më shumë se përshkrimet</h2>
<p>Një foto e mirë e pjatës i ndihmon mysafirët që nuk e njohin kuzhinën shqiptare të provojnë diçka të re, në vend që të porosisin gjithmonë pica ose pasta. Kjo vlen sidomos për specialitetet lokale dhe pjatat me peshk.</p>
<h2>6. Ndihmojeni stafin, mos e zëvendësoni</h2>
<p>Menuja në gjuhën e mysafirit nuk e zëvendëson kamarierin. E çliron nga shpjegimi i çdo pjate dhe i lë kohë për atë që ka rëndësi: rekomandimin, buzëqeshjen dhe shërbimin e shpejtë në orët me shumë njerëz.</p>
<h2>7. Mos harroni hotelin</h2>
<p>Në hotel, pyetjet e mysafirëve të huaj nuk mbarojnë te menuja: Wi-Fi, ora e mëngjesit, check-out, transporti. Kur i njëjti informacion është në gjuhën e tyre në dhomë, recepsioni merr më pak telefonata. Shihni <a href="/sq/menu-dixhitale-hotel">menunë dixhitale për hotele</a>.</p>
<p>Lexoni më shumë për <a href="/sq/menu-ne-shume-gjuhe">menunë në shumë gjuhë</a>.</p>`,
    },
  ],
  el: [
    {
      slug: "14-allergiogona-sto-menou",
      date: "2026-12-07",
      review: "pending",
      title: "Τα 14 αλλεργιογόνα στο μενού: τι ορίζει ο Κανονισμός 1169/2011 | TapMyMenu",
      description:
        "Ποια είναι τα 14 αλλεργιογόνα του Κανονισμού (ΕΕ) 1169/2011, γιατί αφορούν και τα εστιατόρια, και πώς να τα δείχνετε καθαρά στον κατάλογο, σε κάθε γλώσσα.",
      h1: "Τα 14 αλλεργιογόνα στο μενού: τι πρέπει να ξέρει ένα εστιατόριο",
      lead: "Ο Κανονισμός (ΕΕ) 1169/2011 ορίζει 14 ουσίες που προκαλούν αλλεργίες ή δυσανεξίες. Η πληροφορία για αυτές πρέπει να είναι διαθέσιμη και στα τρόφιμα που σερβίρονται σε εστιατόρια, καφέ και ξενοδοχεία.",
      body: `
<h2>Τα 14 αλλεργιογόνα</h2>
<p>Το Παράρτημα II του Κανονισμού (ΕΕ) 1169/2011 απαριθμεί τις ουσίες ή τα προϊόντα που προκαλούν αλλεργίες ή δυσανεξίες:</p>
<ol>
<li>Δημητριακά που περιέχουν γλουτένη (σιτάρι, σίκαλη, κριθάρι, βρώμη και τα προϊόντα τους)</li>
<li>Οστρακοειδή</li>
<li>Αυγά</li>
<li>Ψάρια</li>
<li>Αραχίδες (φιστίκια)</li>
<li>Σόγια</li>
<li>Γάλα (και λακτόζη)</li>
<li>Καρποί με κέλυφος (αμύγδαλα, φουντούκια, καρύδια, κάσιους, φιστίκια Αιγίνης και άλλοι)</li>
<li>Σέλινο</li>
<li>Μουστάρδα</li>
<li>Σουσάμι</li>
<li>Διοξείδιο του θείου και θειώδη, σε συγκέντρωση πάνω από 10 mg/kg ή 10 mg/l</li>
<li>Λούπινο</li>
<li>Μαλάκια (όπως καλαμάρι, χταπόδι, μύδια)</li>
</ol>
<h2>Αφορά και τα εστιατόρια;</h2>
<p>Ναι. Ο Κανονισμός δεν αφορά μόνο τα συσκευασμένα τρόφιμα. Για τα τρόφιμα που δεν είναι προσυσκευασμένα, όπως τα πιάτα ενός εστιατορίου, η πληροφορία για τα αλλεργιογόνα πρέπει επίσης να είναι διαθέσιμη στον καταναλωτή (άρθρο 44), με τον τρόπο που ορίζουν οι εθνικές αρχές. Για τις λεπτομέρειες στην Ελλάδα, συμβουλευτείτε τον ΕΦΕΤ ή τον λογιστή και τον σύμβουλο ασφάλειας τροφίμων σας.</p>
<h2>Πού κάνουν λάθος τα καταστήματα</h2>
<ul>
<li><strong>Η πληροφορία υπάρχει μόνο στην κουζίνα.</strong> Ο σερβιτόρος πρέπει να ρωτήσει κάθε φορά, και μέσα στη σεζόν αυτό καθυστερεί.</li>
<li><strong>Η μετάφραση λείπει.</strong> Ένας επισκέπτης από τη Σερβία ή τη Γερμανία με αλλεργία στους ξηρούς καρπούς δεν θα καταλάβει ένα σημείωμα μόνο στα ελληνικά.</li>
<li><strong>Οι συνταγές αλλάζουν, ο κατάλογος όχι.</strong> Ένα νέο γλυκό με φιστίκι Αιγίνης μπαίνει στο μενού, αλλά ο έντυπος κατάλογος δεν ενημερώνεται.</li>
<li><strong>Τα «κρυφά» αλλεργιογόνα.</strong> Σέλινο στον ζωμό, μουστάρδα στη σάλτσα, σουσάμι στο ψωμί, θειώδη στο κρασί και στα αποξηραμένα φρούτα.</li>
</ul>
<h2>Πώς να τα δείχνετε καθαρά</h2>
<ol>
<li>Κάντε μια λίστα με κάθε πιάτο και τα αλλεργιογόνα του, μαζί με τον σεφ.</li>
<li>Σημειώστε τα δίπλα σε κάθε πιάτο στον κατάλογο, με εικονίδια ή αριθμούς από την παραπάνω λίστα.</li>
<li>Ενημερώνετε τη λίστα κάθε φορά που αλλάζει μια συνταγή ή ένας προμηθευτής.</li>
<li>Εκπαιδεύστε το προσωπικό να απαντά, και να ρωτά την κουζίνα όταν δεν είναι σίγουρο.</li>
</ol>
<h2>Το ψηφιακό μενού βοηθά</h2>
<p>Σε ένα ψηφιακό μενού, τα αλλεργιογόνα σημειώνονται μία φορά σε κάθε πιάτο και εμφανίζονται στη γλώσσα του επισκέπτη. Όταν αλλάζει μια συνταγή, η αλλαγή φαίνεται αμέσως σε κάθε τραπέζι, χωρίς επανεκτύπωση. Δείτε το <a href="/el/psifiako-menou-estiatoriou">ψηφιακό μενού για εστιατόρια</a> και το <a href="/el/menou-se-polles-glosses">μενού σε πολλές γλώσσες</a>.</p>
<p class="tmm-note">Το άρθρο είναι ενημερωτικό και δεν αποτελεί νομική συμβουλή. Για τις υποχρεώσεις του δικού σας καταστήματος, συμβουλευτείτε τον ΕΦΕΤ ή έναν επαγγελματία.</p>`,
      sources: [
        ["Κανονισμός (ΕΕ) αριθ. 1169/2011, EUR-Lex", "https://eur-lex.europa.eu/eli/reg/2011/1169/oj?locale=el"],
        ["Ενιαίος Φορέας Ελέγχου Τροφίμων (ΕΦΕΤ)", "https://www.efet.gr/"],
      ],
    },
    {
      slug: "menou-gia-episkeptes-chalkidiki",
      date: "2026-12-07",
      review: "pending",
      title: "Μενού για επισκέπτες από Βαλκάνια, Γερμανία και Βρετανία | TapMyMenu",
      description:
        "Πρακτικές συμβουλές για εστιατόρια, beach bar και ξενοδοχεία στη Χαλκιδική και τη Βόρεια Ελλάδα που εξυπηρετούν επισκέπτες από τα Βαλκάνια, τη Γερμανία και τη Βρετανία.",
      h1: "Μενού για επισκέπτες από τα Βαλκάνια, τη Γερμανία και τη Βρετανία",
      lead: "Στη Χαλκιδική, στην Πιερία, στην Καβάλα και στη Θάσο, το ίδιο τραπέζι μπορεί να φιλοξενήσει Σέρβους, Βούλγαρους, Ρουμάνους, Γερμανούς και Βρετανούς μέσα σε μία μέρα. Ο κατάλογος πρέπει να τους εξυπηρετεί όλους.",
      body: `
<h2>1. Τα αγγλικά δεν αρκούν</h2>
<p>Πολλοί επισκέπτες από τη Σερβία, τη Βουλγαρία, τη Ρουμανία και τη Βόρεια Μακεδονία, ειδικά οι οικογένειες και οι μεγαλύτεροι σε ηλικία, μιλούν λίγα αγγλικά ή καθόλου. Ένας κατάλογος μόνο στα ελληνικά και στα αγγλικά τους αφήνει να μαντεύουν, ή να παραγγέλνουν πάντα τα ίδια ασφαλή πιάτα.</p>
<h2>2. Προσοχή στο αλφάβητο</h2>
<p>Τα βουλγαρικά γράφονται σε κυριλλικό αλφάβητο, τα σερβικά σε κυριλλικό ή λατινικό, τα ρουμανικά σε λατινικό. Μια λέξη γραμμένη «περίπου» σε λάθος αλφάβητο δείχνει πρόχειρη. Ένα ψηφιακό μενού που εμφανίζεται στη γλώσσα του κινητού λύνει το πρόβλημα χωρίς να τυπώσετε πέντε καταλόγους.</p>
<h2>3. Κρατήστε τα ελληνικά ονόματα, εξηγήστε τα πιάτα</h2>
<p>Μουσακάς, γεμιστά, σουτζουκάκια, κοντοσούβλι, μπουγάτσα: τα ονόματα είναι μέρος της εμπειρίας. Προσθέστε μια σύντομη περιγραφή των υλικών, και ο επισκέπτης θα δοκιμάσει κάτι νέο αντί για ένα ακόμη σουβλάκι.</p>
<h2>4. Δείξτε καθαρά μερίδες και τιμές</h2>
<p>Οι επισκέπτες από χώρες με χαμηλότερο κόστος ζωής συγκρίνουν τιμές προσεκτικά. Γράψτε αν η τιμή είναι ανά μερίδα, ανά κιλό (στα ψάρια) ή για δύο άτομα. Η ασάφεια στον λογαριασμό είναι από τους πιο συχνούς λόγους για αρνητικές κριτικές.</p>
<h2>5. Τα αλλεργιογόνα στη γλώσσα τους</h2>
<p>Οι οικογένειες με παιδιά ρωτούν συχνά για ξηρούς καρπούς, γάλα, αυγά και γλουτένη. Όταν τα αλλεργιογόνα είναι σημειωμένα σε κάθε πιάτο και στη γλώσσα του επισκέπτη, ο σερβιτόρος δέχεται λιγότερες ερωτήσεις. Διαβάστε για <a href="/el/blog/14-allergiogona-sto-menou">τα 14 αλλεργιογόνα στο μενού</a>.</p>
<h2>6. Το beach bar θέλει δικό του κατάλογο</h2>
<p>Στην ξαπλώστρα κανείς δεν θέλει ολόκληρο τον κατάλογο του εστιατορίου. Ποτά, κοκτέιλ, καφές και ελαφριά φαγητά, με φωτογραφίες, αρκούν. Με ένα ψηφιακό μενού, η παραλία μπορεί να δείχνει μόνο αυτά, ενώ το εστιατόριο ολόκληρο τον κατάλογο. Δείτε το <a href="/el/menou-beach-bar">μενού για beach bar</a>.</p>
<h2>7. Στο ξενοδοχείο, οι ερωτήσεις δεν τελειώνουν στο μενού</h2>
<p>Wi-Fi, ώρα πρωινού, check-out, πού να φάνε, πώς να πάνε στην παραλία: οι ίδιες ερωτήσεις, σε πέντε γλώσσες, κάθε μέρα. Όταν οι απαντήσεις είναι στο δωμάτιο, στη γλώσσα του επισκέπτη, η ρεσεψιόν ανασαίνει. Δείτε το <a href="/el/psifiako-menou-xenodocheio">ψηφιακό μενού για ξενοδοχεία</a>.</p>
<p>Διαβάστε επίσης για το <a href="/el/menou-se-polles-glosses">μενού σε πολλές γλώσσες</a>.</p>`,
    },
  ],
};

module.exports = { POSTS };
