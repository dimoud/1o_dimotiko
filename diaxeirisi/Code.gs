/**
 * Πίνακας διαχείρισης — ιστοσελίδα 1ου Δημοτικού Σχολείου Πολίχνης
 *
 * Ζει δεμένο στο Φύλλο «Ιστοσελίδα σχολείου – Διαχείριση», στον λογαριασμό Google του σχολείου.
 * Ανάπτυξη: Εφαρμογή ιστού · Εκτέλεση ως: εγώ (λογαριασμός σχολείου) · Πρόσβαση: οποιοσδήποτε.
 * Η πρόσβαση ελέγχεται σε ΚΑΘΕ κλήση, στον διακομιστή: Διεύθυνση με τον κωδικό της· εκπαιδευτικοί με τον κωδικό
 * Συντάκτη ΚΑΙ email που υπάρχει στη λίστα της Διεύθυνσης.
 *
 * Τα μυστικά ζουν στις Ιδιότητες σεναρίου (ποτέ στο Φύλλο, ποτέ στον περιηγητή):
 *   SALT, HASH_SYNTAKTI, HASH_DIEYTHYNSIS, API_KEY, GITHUB_TOKEN, GITHUB_REPO, NOTIFY_EMAIL, ROOT_ID
 */

var FYLLA = {
  anartiseis: ['id', 'katastasi', 'imerominia', 'titlos', 'enotita', 'alles_enotites', 'taxeis', 'diktya', 'keimeno',
               'fotografies', 'arxeia', 'video', 'syggrafeas', 'synainesi', 'sxolio', 'url_slug',
               'protasi', 'dimiourgia', 'tropopoiisi', 'arithmos', 'ekdosi', 'teleftaios', 'dimosiefthike'],
  selides: ['id', 'omada', 'seira', 'titlos', 'perigrafi', 'keimeno', 'fotografies', 'arxeia', 'simeiosi', 'katastasi', 'tropopoiisi', 'ekdosi', 'teleftaios'],
  istoriko: ['xronos', 'rolos', 'onoma', 'energeia', 'id', 'titlos']
};
// Επικεφαλίδες στηλών στο Φύλλο (ελληνικά). Ο κώδικας δουλεύει με τα λατινικά κλειδιά.
var ETIKETES = { id: 'Κωδικός', katastasi: 'Κατάσταση', imerominia: 'Ημερομηνία', titlos: 'Τίτλος', enotita: 'Ενότητα', alles_enotites: 'Και σε ενότητες',
  taxeis: 'Τάξεις', diktya: 'Δίκτυα', keimeno: 'Κείμενο', fotografies: 'Φωτογραφίες', arxeia: 'Αρχεία', video: 'Βίντεο',
  syggrafeas: 'Συντάκτης', synainesi: 'Συγκατάθεση κηδεμόνων', sxolio: 'Σχόλιο Διεύθυνσης', url_slug: 'Διεύθυνση σελίδας',
  protasi: 'Πρόταση αλλαγής', dimiourgia: 'Δημιουργία', tropopoiisi: 'Τελευταία αλλαγή', omada: 'Ομάδα', seira: 'Σειρά',
  perigrafi: 'Περιγραφή', simeiosi: 'Σημείωση', arithmos: 'Α/Α', xronos: 'Χρόνος', rolos: 'Ρόλος', onoma: 'Όνομα', energeia: 'Ενέργεια',
  ekdosi: 'Έκδοση', teleftaios: 'Τελευταία αλλαγή από', dimosiefthike: 'Δημοσιεύτηκε', prin_kado: 'Κατάσταση πριν τον κάδο' };
function etiketa_(k) { return ETIKETES[k] || k; }
function kleidi_(h) { for (var k in ETIKETES) if (ETIKETES[k] === h) return k; return h; }

var ONOMATA_FYLLON = { anartiseis: 'Αναρτήσεις', selides: 'Σελίδες', istoriko: 'Ιστορικό' };
var KATASTASEIS = ['Πρόχειρο', 'Προς έγκριση', 'Επιστράφηκε', 'Δημοσιευμένη', 'Αποσυρμένη'];
var ENOTITES = [
  ['anakoinoseis', 'Ανακοινώσεις'], ['draseis', 'Εκπαιδευτικές δράσεις'], ['episkepseis', 'Εκπαιδευτικές επισκέψεις'],
  ['giortes', 'Γιορτές και εκδηλώσεις'], ['dimiourgies', 'Μαθητικές δημιουργίες'], ['synergasies', 'Συνεργασίες με φορείς'],
  ['perivallon', 'Περιβαλλοντικές δράσεις'], ['athlitika', 'Αθλητικές δράσεις'], ['kipos', 'Σχολικός κήπος'], ['energos-politis', 'Δράσεις Ενεργού Πολίτη'],
  ['diagonismoi', 'Διαγωνισμοί και διακρίσεις'], ['goneis', 'Ενημερώσεις γονέων']];
var TAXEIS = ['Α', 'Β', 'Γ', 'Δ', 'Ε', 'ΣΤ', 'Ένταξη', 'Ολοήμερο'];
var DIKTYA = [['asfaleia-diadiktyo', 'Ασφάλεια στο Διαδίκτυο'], ['sima-aep', 'ΣΗ.ΜΑ.-Α.Ε.Π.'], ['oikologika', 'Οικολογικά Σχολεία'],
  ['thriving', 'Thriving Schools'], ['laxanokipoi', 'Σχολικοί Λαχανόκηποι'], ['kids-save-lives', 'KIDS SAVE LIVES']];
/* Περιγραφές των δικτύων όπως ήταν στο periexomeno/diktya.json (06/12/2026): με αυτές μπαίνουν στο Φύλλο την πρώτη φορά. */
var DIKTYA_PERIGRAFI = {"asfaleia-diadiktyo": "Το σχολείο συμμετέχει σε δράσεις ψηφιακής παιδείας, ασφαλούς χρήσης του διαδικτύου και πρόληψης του διαδικτυακού εκφοβισμού.", "sima-aep": "Το δίκτυο προάγει τη δημιουργικότητα, τη συνεργασία, την ενεργό πολιτειότητα και την κοινωνική υπευθυνότητα.", "oikologika": "Το σχολείο συμμετέχει στο δίκτυο της Ελληνικής Εταιρίας Προστασίας της Φύσης (ΕΕΠΦ). Για το σχολικό έτος 2026–2027 περιλαμβάνεται η θεματική δράση «Δεύτερη Ζωή», σε συνεργασία με τη Re-Battery, με επίκεντρο την ανακύκλωση και την κυκλική οικονομία.", "thriving": "Το πρόγραμμα προωθεί την ψυχική υγεία, την ευημερία, τη συμπερίληψη και τη δημιουργία θετικού σχολικού περιβάλλοντος. Οι εκπαιδευτικοί επιμορφώνονται σε μηνιαίες συναντήσεις, οι μαθητές συμμετέχουν σε δραστηριότητες στην τάξη και οι γονείς σε ενημερωτικές συναντήσεις με τους εκπαιδευτικούς του σχολείου, κατά τα σχολικά έτη 2025–2027.", "laxanokipoi": "Το σχολείο συμμετέχει σε δράσεις περιβαλλοντικής εκπαίδευσης και καλλιέργειας του σχολικού κήπου. Εδώ παρουσιάζονται οι φυτεύσεις, οι δημιουργίες και οι δραστηριότητες των μαθητών.", "kids-save-lives": "Η συνεργασία με τον οργανισμό KIDS SAVE LIVES ευαισθητοποιεί τη σχολική κοινότητα σε θέματα πρώτων βοηθειών, καρδιοπνευμονικής αναζωογόνησης (ΚΑΡΠΑ) και αντιμετώπισης επειγόντων περιστατικών."};
/* «Γενικά της ιστοσελίδας» (07/12/2026): καλωσόρισμα, φωτογραφίες εξωφύλλου, χρήσιμοι σύνδεσμοι, στοιχεία επικοινωνίας.
 *  Μέχρι τότε ήταν μόνο στο αποθετήριο (periexomeno/rythmiseis.json, syndesmoi.json) και η Διεύθυνση δεν μπορούσε να τα αλλάξει.
 *  Μπαίνουν στο Φύλλο ως σελίδες ομάδας «genika» την πρώτη φορά, με τις τιμές που έχει τώρα η ιστοσελίδα. */
var GENIKA = [{"id": "g-arxiki", "titlos": "Καλώς ήρθατε στο 1ο Δημοτικό Σχολείο Πολίχνης!", "perigrafi": "Με οδηγό τα όνειρα των παιδιών, τη χαρά της γνώσης και τη δύναμη της συνεργασίας, δημιουργούμε καθημερινά ένα σχολείο γεμάτο ζωή, αγάπη και ελπίδα.", "keimeno": "", "fotografies": [], "simeiosi": "Αρχική σελίδα, καλωσόρισμα: ο Τίτλος μπαίνει με έντονα γράμματα και η Σύντομη περιγραφή ακολουθεί, κάτω από το όνομα του σχολείου."}, {"id": "g-exofyllo", "titlos": "Φωτογραφίες εξωφύλλου της αρχικής", "perigrafi": "", "keimeno": "", "fotografies": [{"id": "r2026-toixografia-gi", "perigrafi": "2ο Πανελλήνιο Βραβείο Τοιχογραφίας | «Όλοι μαζί για τη Γη»", "anartisi": "2ο Πανελλήνιο Βραβείο στον Διαγωνισμό Τοιχογραφίας Αειφόρου Σχολείου"}, {"id": "r2026-zografoi-a1", "perigrafi": "Τμήμα Α1 | «Αστερισμοί» · Ζουάν Μιρό", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-a2", "perigrafi": "Τμήμα Α2 | «Τα χρυσόψαρα» · Ανρί Ματίς", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-b1", "perigrafi": "Τμήμα Β1 | «Γκερνίκα» · Πάμπλο Πικάσο", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-b2", "perigrafi": "Τμήμα Β2 | «Το κάστρο και ο ήλιος» · Πάουλ Κλέε", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-g1", "perigrafi": "Τμήμα Γ1 | «Η κραυγή» · Έντβαρντ Μουνκ", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-g2", "perigrafi": "Τμήμα Γ2 | «Τα νούφαρα» · Κλωντ Μονέ", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-d1", "perigrafi": "Τμήμα Δ1 | «Το μεγάλο κύμα» · Κατσουσίκα Χοκουσάι", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-d2", "perigrafi": "Τμήμα Δ2 | «Τα μπλε πουλιά» · Αλέκος Φασιανός", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-e1", "perigrafi": "Τμήμα Ε1 | «Η έναστρη νύχτα» · Βίνσεντ βαν Γκογκ", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-e2", "perigrafi": "Τμήμα Ε2 | «Το κορίτσι με το μαργαριταρένιο σκουλαρίκι» · Γιοχάνες Βερμέερ", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-st1", "perigrafi": "Τμήμα ΣΤ1 | «Το φιλί» · Γκούσταβ Κλιμτ", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-st2", "perigrafi": "Τμήμα ΣΤ2 | «Μόνα Λίζα» · Λεονάρντο ντα Βίντσι", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}, {"id": "r2026-zografoi-st3", "perigrafi": "Τμήμα ΣΤ3 | «Τσίκι-Τσίκι» · Αλέξης Ακριθάκης", "anartisi": "13 έργα εμπνευσμένα από μεγάλους ζωγράφους"}], "simeiosi": "Αρχική σελίδα, φωτογραφίες που εναλλάσσονται δεξιά. Λεζάντα: «Μικρή επικεφαλίδα | Τίτλος» (π.χ. «Τμήμα Α1 | Αστερισμοί»). Αν σβήσετε όλες τις φωτογραφίες, η αρχική δείχνει αυτόματα φωτογραφίες από τις πιο πρόσφατες αναρτήσεις."}, {"id": "g-syndesmoi", "titlos": "Χρήσιμοι σύνδεσμοι", "perigrafi": "", "keimeno": "### Ψηφιακά βιβλία και εκπαιδευτικό υλικό\n- **[Διαδραστικά Σχολικά Βιβλία](https://ebooks.edu.gr/ebooks/)**\n- [Φωτόδεντρο](https://photodentro.edu.gr/)\n- [Ψηφιακό Σχολείο](https://dschool.edu.gr/)\n- [Ελληνική Ιστορία (Ίδρυμα Μείζονος Ελληνισμού)](https://www.fhw.gr/chronos/gr/)\n- [Λεξικό της κοινής νεοελληνικής (Ίδρυμα Τριανταφυλλίδη)](https://www.greek-language.gr/greekLang/modern_greek/tools/lexica/triantafyllides/index.html)\n\n### Εκπαιδευτικές πλατφόρμες\n- **[Πανελλήνιο Σχολικό Δίκτυο](https://www.sch.gr/)**\n- **[Ψηφιακή Εκπαιδευτική Πλατφόρμα e-me](https://e-me.edu.gr/)**\n- **[Ηλεκτρονική Σχολική Τάξη eClass](https://eclass.sch.gr/)**\n\n### Εκπαιδευτικοί και θεσμικοί φορείς\n- **[Υπουργείο Παιδείας](https://www.minedu.gov.gr/)**\n- [Ινστιτούτο Εκπαιδευτικής Πολιτικής](https://www.iep.edu.gr/)\n\n### Ασφάλεια στο Διαδίκτυο\n- **[Ενημερωτικός Κόμβος Ασφάλειας στο Διαδίκτυο του ΠΣΔ](https://internet-safety.sch.gr/)**", "fotografies": [], "simeiosi": "Σελίδα «Χρήσιμοι σύνδεσμοι». Κάθε υπότιτλος είναι μια ομάδα και κάθε σημείο της λίστας ένας σύνδεσμος. Όσοι σύνδεσμοι είναι με έντονα γράμματα εμφανίζονται και στην αρχική σελίδα."}, {"id": "g-epikoinonia", "titlos": "Στοιχεία επικοινωνίας", "perigrafi": "", "keimeno": "Διεύθυνση: Σχολείου 1, 565 33 Πολίχνη\nΤηλέφωνο: 2310 654739\nEmail: mail@1dim-polichn.thess.sch.gr\nΥπαγωγή: Διεύθυνση Π.Ε. Δυτικής Θεσσαλονίκης", "fotografies": [], "simeiosi": "Στοιχεία επικοινωνίας σε όλες τις σελίδες (κάτω μέρος, Επικοινωνία, κουμπί τηλεφώνου). Αλλάξτε μόνο ό,τι υπάρχει μετά την άνω και κάτω τελεία, μία γραμμή για κάθε στοιχείο. Η φόρμα επικοινωνίας στέλνει πάντα στο email του σχολείου (mail@1dim-polichn.thess.sch.gr)."}];
var SYNEDRIA_ORES = 6, MEGISTES_APOTYXIES = 8, KADOS_MERES = 40;

var P = function () { return PropertiesService.getScriptProperties(); };

/* ═══════════════ Μενού στο Φύλλο (μόνο για τον κάτοχο του λογαριασμού) ═══════════════ */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Ιστοσελίδα')
    .addItem('🔒 Άνοιγμα Πίνακα διαχείρισης', 'anoigmaPinaka')
    .addItem('🚀 Δημοσίευση αλλαγών του Φύλλου στην ιστοσελίδα', 'dimosiefsiTora')
    .addItem('📖 Οδηγίες χρήσης (πλήρεις, στην ιστοσελίδα)', 'anoigmaOdigion')
    .addItem('📄 Ανανέωση καρτέλας «Οδηγίες» στο Φύλλο', 'odigiesFyllou')
    .addSeparator()
    .addItem('1. Αρχικοποίηση (μία φορά)', 'arxikopoiisi')
    .addItem('2. Ορισμός κωδικών Συντάκτη και Διεύθυνσης', 'orismosKodikon')
    .addItem('3. Κλειδί GitHub', 'orismosGithub')
    .addItem('4. Μεταφορά περιεχομένου από την ιστοσελίδα', 'eisagogiGithub')
    .addSeparator()
    .addItem('Αντίγραφο ασφαλείας τώρα', 'antigrafo')
    .addItem('Εμφάνιση κλειδιού API (για το GitHub)', 'deiksiApi')
    .addToUi();
  // Η καρτέλα «Οδηγίες» δημιουργείται μόνη της την πρώτη φορά, για όποιον ανοίξει το Φύλλο
  try { if (!SpreadsheetApp.getActive().getSheetByName('Οδηγίες')) odigiesFyllou(true); } catch (e) {}
}

var PINAKAS_URL = 'https://1dim-polichnis.gr/diaxeirisi/';
var ODIGIES_URL = 'https://1dim-polichnis.gr/diaxeirisi/#odigies';   // μόνο μετά από σύνδεση

function anoigmaOdigion() {
  var h = HtmlService.createHtmlOutput(
    '<div style="font:15px system-ui;line-height:1.5"><p>Οι οδηγίες ανοίγουν σε νέα καρτέλα. Αν δεν άνοιξαν, πατήστε:</p>' +
    '<p><a href="' + ODIGIES_URL + '" target="_blank" style="font-size:17px;font-weight:700">' + ODIGIES_URL + '</a></p></div>' +
    '<script>window.open("' + ODIGIES_URL + '","_blank");</script>').setWidth(480).setHeight(150);
  SpreadsheetApp.getUi().showModalDialog(h, 'Οδηγίες χρήσης');
}

function anoigmaPinaka() {
  var h = HtmlService.createHtmlOutput(
    '<div style="font:15px system-ui;line-height:1.5">' +
    '<p>Ο Πίνακας ανοίγει σε νέα καρτέλα. Αν δεν άνοιξε, πατήστε:</p>' +
    '<p><a href="' + PINAKAS_URL + '" target="_blank" style="font-size:17px;font-weight:700">' + PINAKAS_URL + '</a></p>' +
    '<p style="color:#52606d">Εκπαιδευτικοί: email (από τη λίστα της Διεύθυνσης) και κωδικός Συντάκτη. Διεύθυνση: μόνο ο κωδικός της.</p></div>' +
    '<script>window.open("' + PINAKAS_URL + '","_blank");</script>').setWidth(460).setHeight(190);
  SpreadsheetApp.getUi().showModalDialog(h, 'Πίνακας διαχείρισης');
}

function dimosiefsiTora() {
  var r = ksekinaDimosiefsi_(), ui = SpreadsheetApp.getUi();
  if (r.ok) ui.alert('Η δημοσίευση ξεκίνησε', 'Μέσα σε μισή ώρα η ιστοσελίδα θα δείχνει ό,τι υπάρχει τώρα στο Φύλλο.\n\n' +
    'Δημοσιεύονται μόνο οι γραμμές με Κατάσταση «Δημοσιευμένη».', ui.ButtonSet.OK);
  else ui.alert('Η δημοσίευση δεν ξεκίνησε', r.minima, ui.ButtonSet.OK);
}

function odigiesFyllou(siopi) {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName('Οδηγίες') || ss.insertSheet('Οδηγίες', 0);
  sh.clear();
  var g = [
    ['Πώς σχετίζεται αυτό το Φύλλο με την ιστοσελίδα 1dim-polichnis.gr'],
    [''],
    [''],
    [''],
    ['1. Το Φύλλο είναι η «αποθήκη» της ιστοσελίδας. Κάθε γραμμή της καρτέλας «Αναρτήσεις» είναι μία ανάρτηση της ιστοσελίδας.'],
    ['2. Στην ιστοσελίδα εμφανίζονται ΜΟΝΟ οι γραμμές με Κατάσταση «Δημοσιευμένη». «Πρόχειρο», «Προς έγκριση», «Επιστράφηκε», «Αποσυρμένη» δεν φαίνονται.'],
    ['3. Η ιστοσελίδα ενημερώνεται όταν γίνει δημοσίευση: αυτόματα όταν η Διεύθυνση πατά «Δημοσίευση» στον Πίνακα, ή χειροκίνητα από το μενού Ιστοσελίδα → «🚀 Δημοσίευση αλλαγών του Φύλλου». Χρόνος: έως μισή ώρα.'],
    ['4. Συνιστάται όλες οι αλλαγές να γίνονται από τον Πίνακα διαχείρισης (μενού Ιστοσελίδα → «🔒 Άνοιγμα Πίνακα», ή ' + PINAKAS_URL + '). Εκεί φαίνονται οι φωτογραφίες, ανεβαίνουν αρχεία και γίνεται έλεγχος πριν από τη δημοσίευση.'],
    ['5. Οι στήλες «Φωτογραφίες» και «Αρχεία» είναι τεχνικές (λίστα αρχείων του Drive). Μην τις αλλάζετε με το χέρι: προσθήκη, αφαίρεση, σειρά και εξώφυλλο γίνονται από τον Πίνακα.'],
    ['6. Διόρθωση κειμένου ή τίτλου μπορεί να γίνει και εδώ στο Φύλλο. Μετά: μενού Ιστοσελίδα → «🚀 Δημοσίευση αλλαγών του Φύλλου».'],
    ['7. Για να φύγει μια ανάρτηση από την ιστοσελίδα χωρίς να χαθεί: Κατάσταση «Αποσυρμένη» (ή «Αφαίρεση» από τον Πίνακα) και δημοσίευση.'],
    ['8. Κάθε αλλαγή καταγράφεται στην καρτέλα «Ιστορικό». Αντίγραφο ασφαλείας: μενού Ιστοσελίδα → «Αντίγραφο ασφαλείας τώρα».']
  ];
  sh.getRange(1, 1, g.length, 1).setValues(g).setWrap(true).setVerticalAlignment('top');
  sh.setColumnWidth(1, 900);
  sh.getRange(1, 1).setFontSize(15).setFontWeight('bold');
  sh.getRange(5, 1, g.length - 4, 1).setFontSize(12);
  sh.getRange(2, 1).setFormula('=HYPERLINK("' + ODIGIES_URL + '","📖  ΠΛΗΡΕΙΣ ΟΔΗΓΙΕΣ ΧΡΗΣΗΣ (πατήστε εδώ)")');
  sh.getRange(3, 1).setFormula('=HYPERLINK("' + PINAKAS_URL + '","🔒  ΠΙΝΑΚΑΣ ΔΙΑΧΕΙΡΙΣΗΣ: εδώ γίνεται η καθημερινή δουλειά (πατήστε εδώ)")');
  sh.getRange(2, 1, 2, 1).setFontSize(14).setFontWeight('bold').setBackground('#e8f1fa');
  sh.setRowHeights(2, 2, 34);
  sh.setFrozenRows(3);
  sh.setTabColor('#1e64a8');
  ['anartiseis', 'selides'].forEach(function (k) {
    var f = fyllo_(k); if (!f || f.getLastColumn() < 1) return;
    var hd = f.getRange(1, 1, 1, f.getLastColumn()).getValues()[0];
    hd.forEach(function (h, i) {
      var key = kleidi_(h);
      if (key === 'fotografies' || key === 'arxeia') {
        f.getRange(1, i + 1).setNote('Τεχνική στήλη: αλλάζει μόνο από τον Πίνακα διαχείρισης (' + PINAKAS_URL + ').');
        f.setColumnWidth(i + 1, 110);
        if (f.getLastRow() > 1) f.getRange(2, i + 1, f.getLastRow() - 1, 1).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP).setFontColor('#9aa5b1');
      }
      if (key === 'katastasi') f.getRange(1, i + 1).setNote('Στην ιστοσελίδα φαίνονται μόνο οι «Δημοσιευμένη».');
    });
  });
  if (!siopi) ss.setActiveSheet(sh);
}

function arxikopoiisi() {
  var ui = SpreadsheetApp.getUi(), ss = SpreadsheetApp.getActive(), p = P();
  Object.keys(FYLLA).forEach(function (k) {
    var sh = ss.getSheetByName(ONOMATA_FYLLON[k]) || ss.insertSheet(ONOMATA_FYLLON[k]);
    if (sh.getLastRow() === 0 || sh.getRange(1, 1).getValue() === 'id' || sh.getRange(1, 1).getValue() === 'xronos') {
      sh.getRange(1, 1, 1, FYLLA[k].length).setValues([FYLLA[k].map(etiketa_)]).setFontWeight('bold').setBackground('#eef5fc');
      sh.setFrozenRows(1);
    }
    sh.protect().setDescription('Αλλαγές μόνο από τον Πίνακα διαχείρισης').setWarningOnly(true);
  });
  var s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Φύλλο1');
  if (s1 && ss.getSheets().length > 1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
  if (!p.getProperty('ROOT_ID')) {
    var parent = DriveApp.getFileById(ss.getId()).getParents();
    var base = parent.hasNext() ? parent.next() : DriveApp.getRootFolder();
    var root = base.createFolder('Ιστοσελίδα σχολείου – Αρχεία');
    ['Φωτογραφίες', 'Έγγραφα', 'Αντίγραφα ασφαλείας', 'Εισαγωγή'].forEach(function (n) { root.createFolder(n); });
    p.setProperty('ROOT_ID', root.getId());
  }
  if (!p.getProperty('SALT')) p.setProperty('SALT', Utilities.getUuid());
  if (!p.getProperty('API_KEY')) p.setProperty('API_KEY', Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''));
  if (!p.getProperty('GITHUB_REPO')) p.setProperty('GITHUB_REPO', 'dimoud/1o_dimotiko');
  if (!p.getProperty('NOTIFY_EMAIL')) p.setProperty('NOTIFY_EMAIL', 'mail@1dim-polichn.thess.sch.gr');
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'antigrafo') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('antigrafo').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(3).create();
  ui.alert('Έτοιμο', 'Δημιουργήθηκαν οι καρτέλες, ο φάκελος «Ιστοσελίδα σχολείου – Αρχεία» και το εβδομαδιαίο αντίγραφο ασφαλείας.\n\nΕπόμενο: «2. Ορισμός κωδικών».', ui.ButtonSet.OK);
}

function orismosKodikon() {
  var ui = SpreadsheetApp.getUi();
  var a = ui.prompt('Κωδικός ΣΥΝΤΑΚΤΗ', 'Τον ξέρουν οι εκπαιδευτικοί που γράφουν αναρτήσεις (τουλάχιστον 8 χαρακτήρες).', ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  var b = ui.prompt('Κωδικός ΔΙΕΥΘΥΝΣΗΣ', 'Μόνο για τη Διεύθυνση: εγκρίνει και δημοσιεύει (τουλάχιστον 10 χαρακτήρες, διαφορετικός).', ui.ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() !== ui.Button.OK) return;
  var s = a.getResponseText().trim(), d = b.getResponseText().trim();
  if (s.length < 8 || d.length < 10 || s === d) { ui.alert('Οι κωδικοί δεν δεκτοί: μήκος 8 και 10 χαρακτήρες, και διαφορετικοί μεταξύ τους.'); return; }
  P().setProperty('HASH_SYNTAKTI', hash_(s));
  P().setProperty('HASH_DIEYTHYNSIS', hash_(d));
  akyrosiSynedrion_();
  katagrafi_('διεύθυνση', 'Κάτοχος λογαριασμού', 'Ορισμός κωδικών', '', '');
  ui.alert('Οι κωδικοί ορίστηκαν. Όσοι ήταν συνδεδεμένοι αποσυνδέθηκαν.');
}

function orismosGithub() {
  var ui = SpreadsheetApp.getUi();
  var a = ui.prompt('Κλειδί GitHub', 'Επικολλήστε το κλειδί (fine-grained token) που επιτρέπει μόνο «Actions: Read and write» στο αποθετήριο της ιστοσελίδας.', ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  var t = a.getResponseText().trim();
  if (!/^github_pat_|^ghp_/.test(t)) { ui.alert('Αυτό δεν μοιάζει με κλειδί GitHub.'); return; }
  P().setProperty('GITHUB_TOKEN', t);
  P().setProperty('GITHUB_TOKEN_DATE', new Date().toISOString());
  ui.alert('Αποθηκεύτηκε. Θα χρειαστεί ανανέωση πριν λήξει (ο Πίνακας θα σας το θυμίσει).');
}

function deiksiApi() {
  SpreadsheetApp.getUi().alert('Κλειδί API', 'Αντιγράψτε το στο GitHub: Settings → Secrets and variables → Actions → DEDOMENA_KLEIDI\n\n' + P().getProperty('API_KEY'), SpreadsheetApp.getUi().ButtonSet.OK);
}

/* ═══════════════ Εφαρμογή ιστού: Πίνακας (σελίδα) ή API για τη δημοσίευση ═══════════════ */

function doGet(e) {
  e = e || { parameter: {} };
  if (e.parameter.api) return api_(e.parameter);
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('Διαχείριση ιστοσελίδας')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

function api_(q) {
  var out = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  if (!q.k || q.k !== P().getProperty('API_KEY')) return out({ sfalma: 'άκυρο κλειδί' });
  if (q.api === 'dedomena') {
    var an = diavase_('anartiseis').filter(function (r) { return r.katastasi === 'Δημοσιευμένη'; });
    var sel = diavase_('selides');
    return out({ anartiseis: an.map(gia_dimosiefsi_), selides: sel.map(gia_dimosiefsi_), xronos: new Date().toISOString() });
  }
  if (q.api === 'arxeio' && q.id) {
    if (!epitreptoArxeio_(q.id)) return out({ sfalma: 'μη δημοσιευμένο αρχείο' });
    var f = DriveApp.getFileById(q.id), blob = f.getBlob();
    return out({ id: q.id, onoma: f.getName(), mime: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) });
  }
  return out({ sfalma: 'άγνωστη κλήση' });
}

/* ═══════════════ Πίνακας μέσα στην ιστοσελίδα (1dim-polichnis.gr/diaxeirisi/) ═══════════════
 * Η σελίδα στέλνει POST text/plain {fn, args}· απαντάμε {r} ή {sfalma}.
 * Μόνο οι παρακάτω συναρτήσεις· όλες ελέγχουν μόνες τους τη συνεδρία (token).          */
function rpc_(b) {
  var out = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  var F = { syndesi: syndesi, listaAnartiseon: listaAnartiseon, fereAnartisi: fereAnartisi, apothikefsi: apothikefsi,
            apofasi: apofasi, anevasma: anevasma, mikrografia: mikrografia, mikrografies: mikrografies,
            afairesiFotografias: afairesiFotografias, listaSelidon: listaSelidon, apothikefsiSelidas: apothikefsiSelidas,
            rythmiseis: rythmiseis, allagiKodikou: allagiKodikou, allagiEmail: allagiEmail,
            katastasiDimosiefsis: katastasiDimosiefsis, odigies: odigies, odigosPdf: odigosPdf,
            emailSyntakton: emailSyntakton, apothikefsiEmailSyntakton: apothikefsiEmailSyntakton,
            neaSelida: neaSelida, afairesiSelidas: afairesiSelidas, xanaDimosiefsi: xanaDimosiefsi, anoixti: anoixti, xoros: xoros,
            epiloges: epiloges, anaforaSfalmatos: anaforaSfalmatos };
  if (!b || !F[b.fn]) return out({ sfalma: 'άγνωστη κλήση' });
  try {
    var r = F[b.fn].apply(null, b.args || []);
    return out({ r: r === undefined ? null : r });
  } catch (e) {
    return out({ sfalma: (e && e.message) || String(e) });
  }
}

function gia_dimosiefsi_(r) {
  var o = {};
  Object.keys(r).forEach(function (k) {
    if (k === '_row' || k === 'protasi') return;
    o[k] = /^(fotografies|arxeia)$/.test(k) ? json_(r[k], []) : r[k];
  });
  o.taxeis = (r.taxeis || '').toString().split(',').map(function (x) { return x.trim(); }).filter(String);
  o.alles_enotites = (r.alles_enotites || '').toString().split(',').map(function (x) { return x.trim(); }).filter(String);
  o.diktya = (r.diktya || '').toString().split(',').map(function (x) { return x.trim(); }).filter(String);
  o.video = (r.video || '').toString().split(/\s+/).map(youtubeId_).filter(String).map(function (id) { return { eidos: 'youtube', id: id }; });
  if (r.imerominia instanceof Date) o.imerominia = Utilities.formatDate(r.imerominia, 'Europe/Athens', 'yyyy-MM-dd');
  o.dimosiefthike = r.dimosiefthike instanceof Date ? Utilities.formatDate(r.dimosiefthike, 'Europe/Athens', "yyyy-MM-dd'T'HH:mm") : '';
  return o;
}

function epitreptoArxeio_(id) {
  var ok = false;
  diavase_('anartiseis').concat(diavase_('selides')).forEach(function (r) {
    if (r.katastasi && r.katastasi !== 'Δημοσιευμένη') return;
    json_(r.fotografies, []).concat(json_(r.arxeia, [])).forEach(function (f) { if (f.id === id) ok = true; });
  });
  return ok;
}

/* ═══════════════ Σύνδεση με κωδικό ═══════════════ */

/* Εκπαιδευτικοί: εκτός από τον κωδικό Συντάκτη, το email τους πρέπει να είναι στη λίστα της Διεύθυνσης.
 * Η Διεύθυνση μπαίνει μόνο με τον δικό της κωδικό. Η λίστα: Script Properties → EMAILS_SYNTAKTON (JSON). */
function emailNorm_(e) { return String(e || '').trim().toLowerCase(); }
function listaEmail_() { try { return JSON.parse(P().getProperty('EMAILS_SYNTAKTON') || '[]'); } catch (e) { return []; } }
function vresEmail_(e) { e = emailNorm_(e); return listaEmail_().filter(function (x) { return x.email === e; })[0] || null; }

function syndesi(kodikos, email) {
  var c = CacheService.getScriptCache(), p = P();
  var fails = Number(c.get('apotyxies') || 0);
  if (fails >= MEGISTES_APOTYXIES) return { ok: false, minima: 'Πολλές λάθος προσπάθειες. Δοκιμάστε ξανά σε 15 λεπτά.' };
  if (!p.getProperty('HASH_SYNTAKTI')) return { ok: false, minima: 'Δεν έχουν οριστεί κωδικοί. Ρωτήστε τη Διεύθυνση.' };
  var h = hash_((kodikos || '').trim()), rolos = null;
  if (h === p.getProperty('HASH_DIEYTHYNSIS')) rolos = 'diefthynsi';
  var melos = null;
  if (!rolos && h === p.getProperty('HASH_SYNTAKTI')) {
    melos = vresEmail_(email);
    if (melos) rolos = 'syntaktis';
    else {   // σωστός κωδικός Συντάκτη, αλλά το email δεν είναι δηλωμένο: σαφές μήνυμα (όχι «λάθος κωδικός»)
      katagrafi_('syntaktis', String(email || '').slice(0, 80), 'Άρνηση εισόδου: email εκτός λίστας', '', '');
      return { ok: false, minima: !listaEmail_().length
        ? 'Ο κωδικός είναι σωστός, αλλά η Διεύθυνση δεν έχει δηλώσει ακόμα κανένα email εκπαιδευτικού. Ζητήστε της να σας προσθέσει (Ρυθμίσεις → Εκπαιδευτικοί με πρόσβαση).'
        : !String(email || '').trim() ? 'Γράψτε και το email σας (αυτό που έχει δηλώσει η Διεύθυνση).'
        : 'Ο κωδικός είναι σωστός, αλλά το email «' + String(email).trim() + '» δεν είναι στη λίστα της Διεύθυνσης. Ελέγξτε το ή ζητήστε από τη Διεύθυνση να το προσθέσει.' };
    }
  }
  if (!rolos) {
    c.put('apotyxies', String(fails + 1), 900);
    if (fails + 1 >= MEGISTES_APOTYXIES && !c.get('eidopoiisi_kleidoma')) {   // μία ειδοποίηση ανά κλείδωμα
      c.put('eidopoiisi_kleidoma', '1', 900);
      try {
        eidopoiisi_('Προειδοποίηση: κλείδωσε η είσοδος στον Πίνακα διαχείρισης',
          'Έγιναν ' + MEGISTES_APOTYXIES + ' αποτυχημένες προσπάθειες σύνδεσης με λάθος κωδικό στον Πίνακα διαχείρισης της ιστοσελίδας ' +
          '(ώρα ' + Utilities.formatDate(new Date(), 'Europe/Athens', 'dd/MM/yyyy HH:mm') + ').\n\n' +
          'Η είσοδος κλείδωσε για 15 λεπτά για όλους.\n\n' +
          'Αν δεν ήταν κάποιος από εσάς που ξέχασε τον κωδικό, αλλάξτε τους κωδικούς: Πίνακας → Ρυθμίσεις → Κωδικοί, ' +
          'ή στο Φύλλο: μενού Ιστοσελίδα → 2. Ορισμός κωδικών.');
        katagrafi_('σύστημα', '', 'Κλείδωμα εισόδου μετά από ' + MEGISTES_APOTYXIES + ' λάθη', '', '');
      } catch (e) {}
    }
    Utilities.sleep(800);
    return { ok: false, minima: 'Λάθος κωδικός, ή το email δεν είναι στη λίστα της Διεύθυνσης. Οι εκπαιδευτικοί γράφουν και το email τους.' };
  }
  var token = Utilities.getUuid() + Utilities.getUuid();
  c.put('s_' + token, JSON.stringify({ rolos: rolos, gen: p.getProperty('GENIA') || '0', email: melos ? melos.email : '', onoma: melos ? melos.onoma : '' }), SYNEDRIA_ORES * 3600);
  if (melos) try { katagrafi_('syntaktis', melos.onoma || melos.email, 'Είσοδος (' + melos.email + ')', '', ''); } catch (e) {}
  return { ok: true, token: token, rolos: rolos, onoma: melos ? melos.onoma : '', epiloges: epiloges_() };
}

function synedria_(token, apaitisi) {
  var s = token && CacheService.getScriptCache().get('s_' + token);
  if (!s) throw new Error('Η σύνδεση έληξε. Μπείτε ξανά με τον κωδικό σας.');
  s = JSON.parse(s);
  if (s.gen !== (P().getProperty('GENIA') || '0')) throw new Error('Οι κωδικοί άλλαξαν. Μπείτε ξανά με τον νέο κωδικό.');
  if (apaitisi === 'diefthynsi' && s.rolos !== 'diefthynsi') throw new Error('Μόνο η Διεύθυνση μπορεί να το κάνει αυτό.');
  if (s.rolos === 'syntaktis' && !vresEmail_(s.email)) {   // βγήκε από τη λίστα → αποσυνδέεται αμέσως
    CacheService.getScriptCache().remove('s_' + token);
    throw new Error('Το email σας δεν είναι πια στη λίστα της Διεύθυνσης. Ρωτήστε τη Διεύθυνση.');
  }
  return s;
}

function akyrosiSynedrion_() { P().setProperty('GENIA', String(Number(P().getProperty('GENIA') || 0) + 1)); }

/** Πού μπορεί να μπει μια ανάρτηση: οι ενότητες της Σχολικής Ζωής ΚΑΙ κάθε δημοσιευμένη σελίδα των μενού
 *  (κωδικός «s:» + id σελίδας). Δυναμικό: νέα σελίδα στον Πίνακα = νέα επιλογή, χωρίς αλλαγή κώδικα. */
function enotitesOles_() {
  var SEIRA_OM = { sxoleio: 1, zoi: 2, goneis: 3 };
  var sel = diavase_('selides').filter(function (s) { return s.katastasi === 'Δημοσιευμένη' && SEIRA_OM[s.omada] &&
    !ENOTITES.some(function (e) { return e[0] === String(s.id); }); });   // π.χ. «Σχολικός κήπος»: υπάρχει ήδη ως ενότητα
  sel.sort(function (a, b) { return (SEIRA_OM[a.omada] - SEIRA_OM[b.omada]) || (Number(a.seira) - Number(b.seira)); });
  return ENOTITES.concat(sel.map(function (s) { return ['s:' + s.id, String(s.titlos), s.omada]; }));
}
/** Αναφορά προβλήματος από το κουμπί «🐞» του Πίνακα: email στον υπεύθυνο ανάπτυξης (DEV_EMAIL στις ρυθμίσεις του
 *  script, όχι στον κώδικα: το αποθετήριο είναι δημόσιο). Δουλεύει και χωρίς σύνδεση (π.χ. «δεν μπορώ να μπω»),
 *  με όριο αποστολών για να μη γίνει κανάλι ανεπιθύμητων. */
function anaforaSfalmatos(token, perigrafi, plaisio, eikones) {
  var s = synedria_(token);   // μόνο για όσους έχουν συνδεθεί (το κουμπί δεν φαίνεται πριν από τη σύνδεση)
  perigrafi = String(perigrafi || '').trim();
  if (perigrafi.length < 5) throw new Error('Γράψτε με λίγα λόγια τι έγινε (τουλάχιστον μία πρόταση).');
  if (perigrafi.length > 5000) perigrafi = perigrafi.slice(0, 5000) + ' …';
  var c = CacheService.getScriptCache(), kl = 'anafora_' + (s.email || s.rolos), n = Number(c.get(kl) || 0);
  if (n >= 10) throw new Error('Στάλθηκαν ήδη αρκετές αναφορές την τελευταία ώρα. Δοκιμάστε ξανά αργότερα ή τηλεφωνήστε.');
  c.put(kl, String(n + 1), 3600);
  var p = P(), pros = p.getProperty('DEV_EMAIL') || p.getProperty('NOTIFY_EMAIL');
  if (!pros) throw new Error('Δεν έχει οριστεί email για αναφορές.');
  var pl = {}; try { pl = typeof plaisio === 'object' && plaisio ? plaisio : JSON.parse(plaisio || '{}'); } catch (e) { pl = {}; }
  var poios = (s.rolos === 'diefthynsi' ? 'Διεύθυνση' : 'Συντάκτης') + (s.onoma ? ' · ' + s.onoma : '') + (s.email ? ' · ' + s.email : '');
  var syn = [], ola = 0;
  (Array.isArray(eikones) ? eikones : []).slice(0, 3).forEach(function (e, i) {
    if (!e || typeof e.b64 !== 'string' || e.b64.length > 6000000) return;   // ~4,5 MB ανά εικόνα
    var bytes; try { bytes = Utilities.base64Decode(e.b64); } catch (x) { return; }
    var jpg = bytes.length > 3 && (bytes[0] & 255) === 0xFF && (bytes[1] & 255) === 0xD8;
    var png = bytes.length > 8 && (bytes[0] & 255) === 0x89 && bytes[1] === 0x50;
    if (!jpg && !png) return;                                               // μόνο εικόνες
    ola += bytes.length; if (ola > 12000000) return;
    syn.push(Utilities.newBlob(bytes, jpg ? 'image/jpeg' : 'image/png', 'othoni-' + (i + 1) + (jpg ? '.jpg' : '.png')));
  });
  var gr = function (k, v) { return v === undefined || v === null || v === '' ? '' : k + ': ' + String(v).slice(0, 1500) + '\n'; };
  var soma = 'Αναφορά προβλήματος από τον Πίνακα διαχείρισης\n\n' + perigrafi + '\n\n——— Τεχνικά στοιχεία ———\n' +
    gr('Ποιος', poios) + gr('Ώρα', Utilities.formatDate(new Date(), 'Europe/Athens', 'dd/MM/yyyy HH:mm:ss')) +
    gr('Οθόνη Πίνακα', pl.othoni) + gr('Ανάρτηση/σελίδα', pl.anartisi) + gr('Τελευταία μηνύματα λάθους', pl.lathi) +
    gr('Σφάλματα JavaScript', pl.js) + gr('Τελευταίες κλήσεις', pl.kliseis) + gr('Συσκευή', pl.syskevi) + gr('Διεύθυνση', pl.url) +
    gr('Έκδοση Πίνακα', pl.ekdosi) + gr('Συνημμένες εικόνες', syn.length || '');
  var email = s.email || '';
  var mail = { to: pros, subject: '🐞 Πίνακας ιστοσελίδας: αναφορά προβλήματος (' + poios.split(' · ')[0] + ')', body: soma, name: 'Πίνακας ιστοσελίδας σχολείου' };
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) mail.replyTo = email;
  if (syn.length) mail.attachments = syn;   // «Απάντηση» πηγαίνει κατευθείαν στον εκπαιδευτικό
  MailApp.sendEmail(mail);
  katagrafi_(s.rolos, s.onoma || s.email || '', 'Αναφορά προβλήματος', '', perigrafi.slice(0, 120));
  return { ok: true, minima: 'Ευχαριστούμε! Η αναφορά στάλθηκε στον υπεύθυνο της ιστοσελίδας.' };
}

/** Ανανέωση των επιλογών στον Πίνακα (κάθε φόρτωση με ενεργή σύνδεση). */
function epiloges(token) { synedria_(token); return epiloges_(); }
function epiloges_() {
  return { enotites: enotitesOles_(), taxeis: TAXEIS, diktya: diktyaOla_(), katastaseis: KATASTASEIS };
}
/** Δίκτυα για την ετικέτα των αναρτήσεων: τα αρχικά (με τον τίτλο που έχουν τώρα στις Σελίδες) και όσα πρόσθεσε η Διεύθυνση.
 *  Αποσυρμένο ή πρόχειρο δίκτυο δεν προσφέρεται (07/12/2026). */
function diktyaOla_() {
  var sel = {}, nea = [];
  try {
    diavase_('selides').forEach(function (r) { if (r.omada === 'diktya') { sel[String(r.id)] = r; if (!DIKTYA.some(function (x) { return x[0] === String(r.id); })) nea.push(r); } });
  } catch (e) { return DIKTYA; }
  var energo = function (r) { return !r || r.katastasi === 'Δημοσιευμένη'; };
  var out = DIKTYA.filter(function (x) { return energo(sel[x[0]]); }).map(function (x) { return [x[0], sel[x[0]] && sel[x[0]].titlos ? String(sel[x[0]].titlos) : x[1]]; });
  nea.filter(energo).sort(function (a, b) { return Number(a.seira) - Number(b.seira); }).forEach(function (r) { out.push([String(r.id), String(r.titlos)]); });
  return out;
}

/* ═══════════════ Αναρτήσεις ═══════════════ */

function listaAnartiseon(token) {
  synedria_(token);
  if (diavase_('anartiseis').some(function (r) { return !Number(r.arithmos); })) {
    var lock = kleidoma_();
    try { arithmisi_(); } finally { lock.releaseLock(); }
  }
  return diavase_('anartiseis').map(function (r) {
    var fot = json_(r.fotografies, []);
    return { id: r.id, katastasi: r.katastasi, imerominia: hm_(r.imerominia), titlos: r.titlos, enotita: r.enotita,
             taxeis: String(r.taxeis || ''), diktya: String(r.diktya || ''), alles_enotites: String(r.alles_enotites || ''),
             syggrafeas: r.syggrafeas, sxolio: r.sxolio, exei_protasi: !!r.protasi,
             fotografies: fot.length, exofyllo: fot.length ? fot[0].id : '',
             tropopoiisi: r.tropopoiisi instanceof Date ? r.tropopoiisi.toISOString() : '',
             arithmos: Number(r.arithmos) || 0, meres_kadou: r.katastasi === 'Αποσυρμένη' ? meresKadou_(r) : null,
             apospasma: String(r.keimeno || '').replace(/\{\{[a-z0-9,]+:|\}\}|\{(aristera|kentro|dexia|plires)\}/g, ' ').replace(/[*#|=\[\]()]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140) };
  }).sort(function (a, b) { return a.imerominia < b.imerominia ? 1 : -1; });
}

function fereAnartisi(token, id) {
  var s = synedria_(token);
  var r = vres_('anartiseis', id);
  if (!r) throw new Error('Δεν βρέθηκε η ανάρτηση.');
  var o = morfi_(r);
  if (r.protasi && s.rolos) o.protasi = json_(r.protasi, null);
  return o;
}

function morfi_(r) {
  return { id: r.id, katastasi: r.katastasi, imerominia: hm_(r.imerominia), titlos: r.titlos, enotita: r.enotita,
           taxeis: (r.taxeis || '').toString(), diktya: (r.diktya || '').toString(), alles_enotites: (r.alles_enotites || '').toString(), keimeno: r.keimeno,
           fotografies: json_(r.fotografies, []), arxeia: json_(r.arxeia, []), video: r.video || '',
           syggrafeas: r.syggrafeas, synainesi: r.synainesi === true || r.synainesi === 'TRUE', sxolio: r.sxolio || '',
           arithmos: Number(r.arithmos) || 0, meres_kadou: r.katastasi === 'Αποσυρμένη' ? meresKadou_(r) : null, prin_kado: String(r.prin_kado || ''),
           ekdosi: Number(r.ekdosi) || 0, teleftaios: String(r.teleftaios || ''), tropopoiisi: r.tropopoiisi instanceof Date ? r.tropopoiisi.toISOString() : '' };
}

/**
 * Αποθήκευση από Συντάκτη ή Διεύθυνση.
 * energeia: 'proxeiro' | 'egkrisi' (αποστολή για έγκριση) | 'dimosiefsi' (μόνο Διεύθυνση)
 * Σε ήδη δημοσιευμένη ανάρτηση, ο Συντάκτης δημιουργεί ΠΡΟΤΑΣΗ αλλαγής· η ζωντανή μένει ως έχει.
 */
/** «&amp;», «&quot;» κ.λπ. που ήρθαν μέσα σε κείμενο (π.χ. επικόλληση από το παλιό WordPress) → χαρακτήρες. */
function ontotites_(x) {
  if (typeof x !== 'string') return x;
  var O = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  for (var k = 0; k < 3; k++) {
    var n = x.replace(/&(amp|lt|gt|quot|apos|nbsp|#\d{1,6}|#x[0-9a-fA-F]{1,6});/g, function (m, e) {
      if (O[e] !== undefined) return O[e];
      var c = e.charAt(1) === 'x' || e.charAt(1) === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : m;
    });
    if (n === x) break; x = n;
  }
  return x;
}
function katharise_(d, pedia) { if (d) pedia.forEach(function (k) { if (d[k] !== undefined) d[k] = ontotites_(d[k]); }); return d; }

function apothikefsi(token, d, energeia) {
  var s = synedria_(token);
  katharise_(d, ['titlos', 'keimeno']);
  elegxos_(d, energeia, s.rolos);
  if (energeia === 'dimosiefsi' && s.rolos !== 'diefthynsi') throw new Error('Μόνο η Διεύθυνση δημοσιεύει.');
  var lock = kleidoma_();
  try {
    var sh = fyllo_('anartiseis'); stili_(sh, 'alles_enotites'); stili_(sh, 'ekdosi'); stili_(sh, 'teleftaios'); stili_(sh, 'dimosiefthike');
    var r = d.id ? vres_('anartiseis', d.id) : null, now = new Date(), epanalipsi = false;
    if (!r && !d.id && /^a\d{14}$/.test(d.neo_id || '')) {   // νέα ανάρτηση με κωδικό από τη συσκευή: αν ξαναπατηθεί (π.χ. κόπηκε η σύνδεση), δεν γίνεται διπλή
      r = vres_('anartiseis', d.neo_id);
      var idia = r && String(r.syggrafeas || '').trim() === String(d.syggrafeas || '').trim() && r.dimiourgia instanceof Date && now - r.dimiourgia < 3600000;
      if (r && !idia) { r = null; d.neo_id = ''; }   // σπάνια σύμπτωση κωδικού με ανάρτηση άλλου: νέος κωδικός, τίποτα δεν πατιέται
      epanalipsi = !!r;
    }
    if (r && !epanalipsi) elegxosEkdosis_(r, d.ekdosi, d, poios_(s, d));
    var OLES = enotitesOles_();
    var pedia = {
      imerominia: d.imerominia, titlos: d.titlos.trim(), enotita: d.enotita,
      alles_enotites: (d.alles_enotites || []).filter(function (k) { return k && k !== d.enotita && OLES.some(function (e) { return e[0] === k; }); }).join(','),
      taxeis: (d.taxeis || []).join(','),
      diktya: (d.diktya || []).join(','), keimeno: d.keimeno || '', fotografies: JSON.stringify(d.fotografies || []),
      arxeia: JSON.stringify(d.arxeia || []), video: d.video || '', syggrafeas: (d.syggrafeas || '').trim(),
      synainesi: !!d.synainesi, tropopoiisi: now,
      ekdosi: r ? (Number(r.ekdosi) || 0) + 1 : 1, teleftaios: poios_(s, d)
    };
    if (r && r.katastasi === 'Δημοσιευμένη' && s.rolos !== 'diefthynsi') {
      grapse_(sh, r._row, { protasi: JSON.stringify(pedia), sxolio: '', ekdosi: pedia.ekdosi, teleftaios: pedia.teleftaios });
      katagrafi_(s.rolos, pedia.syggrafeas, 'Πρόταση αλλαγής σε δημοσιευμένη', r.id, pedia.titlos);
      eidopoiisi_('Πρόταση αλλαγής: ' + pedia.titlos, pedia.syggrafeas + ' πρότεινε αλλαγή σε δημοσιευμένη ανάρτηση.');
      return { ok: true, id: r.id, ekdosi: pedia.ekdosi, minima: 'Η αλλαγή στάλθηκε στη Διεύθυνση. Η ανάρτηση μένει όπως είναι μέχρι την έγκριση.' };
    }
    pedia.katastasi = energeia === 'dimosiefsi' ? 'Δημοσιευμένη' : energeia === 'egkrisi' ? 'Προς έγκριση' : 'Πρόχειρο';
    if (energeia === 'dimosiefsi') { pedia.protasi = ''; pedia.sxolio = ''; if (!(r && r.dimosiefthike instanceof Date)) pedia.dimosiefthike = now; }   // η ώρα της ΠΡΩΤΗΣ δημοσίευσης
    var id = r ? r.id : /^a\d{14}$/.test(d.neo_id || '') ? d.neo_id : 'a' + Utilities.formatDate(now, 'Europe/Athens', 'yyMMddHHmmss') + Math.floor(Math.random() * 90 + 10);
    if (!r) { var piasmena = {}; diavase_('anartiseis').forEach(function (x) { piasmena[String(x.id)] = 1; });   // ποτέ δύο αναρτήσεις με τον ίδιο κωδικό
      while (piasmena[id]) id = 'a' + Utilities.formatDate(now, 'Europe/Athens', 'yyMMddHHmmss') + Math.floor(Math.random() * 90 + 10); }
    if (r) grapse_(sh, r._row, pedia);
    else { pedia.id = id; pedia.dimiourgia = now; pedia.arithmos = arithmisi_() + 1; prosthese_(sh, 'anartiseis', pedia); }
    katagrafi_(s.rolos, pedia.syggrafeas, { proxeiro: 'Αποθήκευση προχείρου', egkrisi: 'Αποστολή για έγκριση', dimosiefsi: 'Δημοσίευση' }[energeia], id, pedia.titlos);
    if (energeia === 'egkrisi') eidopoiisi_('Νέα ανάρτηση προς έγκριση: ' + pedia.titlos, (pedia.syggrafeas || 'Συντάκτης') + ' έστειλε ανάρτηση για έγκριση.');
  } finally { lock.releaseLock(); }
  var apot = { ok: true, id: id, ekdosi: pedia.ekdosi, minima: { proxeiro: 'Αποθηκεύτηκε ως πρόχειρο.', egkrisi: 'Στάλθηκε στη Διεύθυνση για έγκριση.', dimosiefsi: 'Δημοσιεύεται. Θα φανεί στον ιστότοπο μέσα σε μισή ώρα.' }[energeia] };
  if (energeia === 'dimosiefsi') apot.github = ksekinaDimosiefsi_();
  return apot;
}

/** Διεύθυνση: έγκριση πρότασης, επιστροφή με σχόλιο, απόσυρση. */
function apofasi(token, id, praxi, sxolio, ekdosi) {
  var s = synedria_(token, 'diefthynsi');
  var lock = kleidoma_();
  var r, sh = fyllo_('anartiseis');
  try {
    r = vres_('anartiseis', id);
    if (!r) throw new Error('Δεν βρέθηκε η ανάρτηση.');
    if (praxi === 'egkrisi' || praxi === 'epistrofi') elegxosEkdosis_(r, ekdosi);   // να εγκρίνεται αυτό που είδε η Διεύθυνση
    var nea = { ekdosi: (Number(r.ekdosi) || 0) + 1, teleftaios: poios_(s) };
    if (praxi === 'egkrisi') {
      var pedia = r.protasi ? json_(r.protasi, {}) : {};
      pedia.katastasi = 'Δημοσιευμένη'; pedia.protasi = ''; pedia.sxolio = ''; pedia.tropopoiisi = new Date(); pedia.ekdosi = nea.ekdosi; pedia.teleftaios = nea.teleftaios;
      stili_(sh, 'dimosiefthike'); pedia.dimosiefthike = r.dimosiefthike instanceof Date ? r.dimosiefthike : new Date();
      var fotoEg = json_(pedia.fotografies !== undefined ? pedia.fotografies : r.fotografies, []);   // συγκατάθεση μόνο όταν υπάρχουν φωτογραφίες
      var synEg = pedia.synainesi !== undefined ? pedia.synainesi === true : (r.synainesi === true || r.synainesi === 'TRUE');
      if (fotoEg.length && !synEg) throw new Error('Λείπει η επιβεβαίωση συγκατάθεσης κηδεμόνων για τις φωτογραφίες. Ανοίξτε την ανάρτηση, τσεκάρετε τη συγκατάθεση στο βήμα 3 και πατήστε δημοσίευση.');
      grapse_(sh, r._row, pedia);
    } else if (praxi === 'epistrofi') {
      if (r.protasi) grapse_(sh, r._row, { protasi: '', sxolio: sxolio || '', ekdosi: nea.ekdosi, teleftaios: nea.teleftaios });
      else grapse_(sh, r._row, { katastasi: 'Επιστράφηκε', sxolio: sxolio || '', ekdosi: nea.ekdosi, teleftaios: nea.teleftaios });
    } else if (praxi === 'aposyrsi') {   // από κάθε κατάσταση (και πρόχειρη ή επιστραμμένη)· κρατά την προηγούμενη για την επαναφορά
      if (r.katastasi === 'Αποσυρμένη') throw new Error('Η ανάρτηση είναι ήδη στον κάδο.');
      stili_(sh, 'prin_kado');
      grapse_(sh, r._row, { katastasi: 'Αποσυρμένη', prin_kado: r.katastasi || 'Δημοσιευμένη', protasi: '', tropopoiisi: new Date(), ekdosi: nea.ekdosi, teleftaios: nea.teleftaios });
      egkatastasiKadou_();
    } else if (praxi === 'diagrafi') {      // οριστική διαγραφή: μόνο από τον κάδο
      if (r.katastasi !== 'Αποσυρμένη') throw new Error('Οριστική διαγραφή γίνεται μόνο σε ανάρτηση που είναι στον κάδο.');
      oristikiDiagrafi_(sh, diavase_('anartiseis'), [r], 'διεύθυνση', 'Οριστική διαγραφή');
      return { ok: true, minima: 'Η ανάρτηση διαγράφηκε οριστικά. Οι φωτογραφίες της πήγαν στον Κάδο του Google Drive (30 ημέρες).' };
    } else if (praxi === 'epanafora') {   // γυρνά στην κατάσταση που είχε (μια πρόχειρη δεν δημοσιεύεται κατά λάθος)
      var prin = KATASTASEIS.indexOf(r.prin_kado) >= 0 && r.prin_kado !== 'Αποσυρμένη' ? r.prin_kado : 'Δημοσιευμένη';
      grapse_(sh, r._row, { katastasi: prin, prin_kado: '', tropopoiisi: new Date(), ekdosi: nea.ekdosi, teleftaios: nea.teleftaios });
    } else throw new Error('Άγνωστη ενέργεια.');
  } finally { lock.releaseLock(); }
  katagrafi_('διεύθυνση', 'Διεύθυνση', { egkrisi: 'Έγκριση και δημοσίευση', epistrofi: 'Επιστροφή με σχόλιο', aposyrsi: 'Απόσυρση', epanafora: 'Επαναφορά' }[praxi], id, r.titlos);
  var zontani = r.katastasi === 'Δημοσιευμένη' || (praxi === 'epanafora' && (!r.prin_kado || r.prin_kado === 'Δημοσιευμένη'));   // αλλάζει κάτι στην ιστοσελίδα;
  var ap = { ok: true, minima: { egkrisi: 'Εγκρίθηκε. Θα φανεί στον ιστότοπο μέσα σε μισή ώρα.', epistrofi: 'Επιστράφηκε στον συντάκτη.',
    aposyrsi: (zontani ? 'Μπήκε στον κάδο ανακύκλωσης. Φεύγει από την ιστοσελίδα μέσα σε μισή ώρα' : 'Μπήκε στον κάδο ανακύκλωσης (δεν είχε δημοσιευτεί)') + ' και διαγράφεται οριστικά σε ' + KADOS_MERES + ' ημέρες· ως τότε επαναφέρεται με ένα πάτημα.',
    epanafora: zontani ? 'Επανήλθε. Θα φανεί μέσα σε μισή ώρα.' : 'Επανήλθε ως «' + r.prin_kado + '». Δεν δημοσιεύτηκε.' }[praxi] };
  if (praxi === 'egkrisi' || (praxi !== 'epistrofi' && zontani)) ap.github = ksekinaDimosiefsi_();
  return ap;
}

function elegxos_(d, energeia, rolos) {
  var l = [];
  if (String(d.keimeno || '').length > MEGISTO_KEIMENO) l.push(MINIMA_MEGETHOUS);
  if (!d.titlos || d.titlos.trim().length < 5) l.push('Ο τίτλος θέλει τουλάχιστον 5 χαρακτήρες.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.imerominia || '')) l.push('Λείπει η ημερομηνία.');
  else if (d.imerominia < '2024-01-01') l.push('Η ημερομηνία πρέπει να είναι από 1/1/2024 και μετά.');
  if (!enotitesOles_().some(function (e) { return e[0] === d.enotita; })) l.push('Διαλέξτε πού ανήκει η ανάρτηση.');
  if (energeia !== 'proxeiro') {
    // ο εκπαιδευτικός υπογράφει πάντα· η Διεύθυνση όχι υποχρεωτικά (π.χ. διόρθωση παλιάς ανάρτησης του WordPress χωρίς συγγραφέα)
    if (rolos !== 'diefthynsi' && (!d.syggrafeas || !d.syggrafeas.trim())) l.push('Συμπληρώστε το «Ποιος το έγραψε».');
    if ((d.fotografies || []).length && !d.synainesi) l.push('Επιβεβαιώστε ότι υπάρχει συγκατάθεση κηδεμόνων για τις φωτογραφίες.');
    if (!(d.keimeno || '').trim() && !(d.fotografies || []).length) l.push('Γράψτε κείμενο ή προσθέστε φωτογραφίες.');
  }
  var vids = String(d.video || '').trim();   // μόνο YouTube εμφανίζεται στην ιστοσελίδα: άλλος σύνδεσμος θα χανόταν σιωπηλά
  if (vids && vids.split(/\s+/).some(function (v) { return !youtubeId_(v); })) l.push('Στο «Βίντεο» μπαίνει μόνο σύνδεσμος YouTube (π.χ. https://youtu.be/…). Για βίντεο από Facebook ή Google Drive ανεβάστε το πρώτα στο κανάλι YouTube του σχολείου.');
  if (l.length) throw new Error(l.join('\n'));
}

/* ═══════════════ Ανέβασμα αρχείων (φωτογραφίες, έγγραφα PDF/Word/Excel) ═══════════════ */

function anevasma(token, onoma, mime, base64, eidos) {
  synedria_(token);
  var DOC = /^application\/(pdf|msword|vnd\.ms-excel|vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet)|vnd\.oasis\.opendocument\.(text|spreadsheet))$/;
  if (!/^image\/(jpeg|png|webp)$/.test(mime) && !DOC.test(mime)) throw new Error('Επιτρέπονται φωτογραφίες (JPG, PNG) και έγγραφα PDF, Word, Excel.');
  if (eidos === 'pdf' ? !DOC.test(mime) : !/^image\//.test(mime)) throw new Error('Λάθος είδος αρχείου.');
  var bytes = Utilities.base64Decode(base64);
  if (bytes.length > 15 * 1024 * 1024) throw new Error('Το αρχείο είναι μεγαλύτερο από 15 MB.');
  var root = DriveApp.getFolderById(P().getProperty('ROOT_ID'));
  var fakelos = root.getFoldersByName(eidos === 'pdf' ? 'Έγγραφα' : 'Φωτογραφίες').next();
  var mina = Utilities.formatDate(new Date(), 'Europe/Athens', 'yyyy-MM');
  var it = fakelos.getFoldersByName(mina), sub = it.hasNext() ? it.next() : fakelos.createFolder(mina);
  var f = sub.createFile(Utilities.newBlob(bytes, mime, onoma.replace(/[^\w.\-α-ωΑ-Ωάέήίόύώϊϋΐΰ ]/g, '_')));
  return { id: f.getId(), onoma: f.getName() };
}

/** Μικρογραφία για τον Πίνακα (data URL), μόνο για συνδεδεμένους. */
function mikrografia(token, id) {
  synedria_(token);
  var t = DriveApp.getFileById(id).getThumbnail();
  return t ? 'data:image/png;base64,' + Utilities.base64Encode(t.getBytes()) : '';
}

/** Πολλές μικρογραφίες μαζί (έως 16 ανά κλήση) για τον Πίνακα: { id: dataURL }. */
function mikrografies(token, ids) {
  synedria_(token);
  var c = CacheService.getScriptCache(), out = {};
  (ids || []).slice(0, 16).forEach(function (id) {
    var k = 'th_' + id, v = c.get(k);
    if (!v) {
      try {
        var t = DriveApp.getFileById(id).getThumbnail();
        v = t ? 'data:image/png;base64,' + Utilities.base64Encode(t.getBytes()) : '';
        if (v && v.length < 90000) c.put(k, v, 21600);
      } catch (e) { v = ''; }
    }
    out[id] = v;
  });
  return out;
}

/** Οριστική αφαίρεση φωτογραφίας (π.χ. ανάκληση συγκατάθεσης): κάδος Drive, 30 ημέρες. Μόνο Διεύθυνση. */
function afairesiFotografias(token, anartisiId, fotoId) {
  synedria_(token, 'diefthynsi');
  var lock = kleidoma_(), r;   // δύο γρήγορες αφαιρέσεις μαζί δεν πατάνε η μία την άλλη
  try {
    r = vres_('anartiseis', anartisiId);
    if (!r) throw new Error('Δεν βρέθηκε η ανάρτηση.');
    var fot = json_(r.fotografies, []).filter(function (f) { return f.id !== fotoId; });
    grapse_(fyllo_('anartiseis'), r._row, { fotografies: JSON.stringify(fot) });
  } finally { lock.releaseLock(); }
  try { DriveApp.getFileById(fotoId).setTrashed(true); } catch (e) {}
  katagrafi_('διεύθυνση', 'Διεύθυνση', 'Αφαίρεση φωτογραφίας', anartisiId, r.titlos);
  var ap = { ok: true, minima: 'Η φωτογραφία αφαιρέθηκε. Θα φύγει από τον ιστότοπο μέσα σε μισή ώρα.' };
  if (r.katastasi === 'Δημοσιευμένη') ap.github = ksekinaDimosiefsi_();
  return ap;
}

/* ═══════════════ Σταθερές σελίδες (μόνο Διεύθυνση) ═══════════════ */

/** Τα δίκτυα γίνονται σελίδες του Φύλλου (ομάδα «diktya») την πρώτη φορά που ανοίγουν οι Σελίδες: έτσι η Διεύθυνση
 *  αλλάζει τίτλο, περιγραφή, κείμενο, φωτογραφίες και έγγραφα από τον Πίνακα (αναφορά 06/12/2026: «δεν μπορώ να μπω στα δίκτυα»).
 *  Το είδος, ο σύνδεσμος του φορέα και το λογότυπο μένουν στο periexomeno/diktya.json. */
function sporosDiktyon_() {
  var rows = diavase_('selides'), ids = {};
  rows.forEach(function (r) { ids[String(r.id)] = r; });
  var leipoun = DIKTYA.filter(function (x) { return !ids[x[0]]; });
  var leipounG = GENIKA.filter(function (x) { return !ids[x.id]; });
  if (!leipoun.length && !leipounG.length) return 0;
  var lock = kleidoma_();
  try {
    var sh = fyllo_('selides'), tora = diavase_('selides').map(function (r) { return String(r.id); });   // ξανά, μέσα στο κλείδωμα
    leipoun.forEach(function (x) {
      if (tora.indexOf(x[0]) >= 0) return;
      prosthese_(sh, 'selides', { id: x[0], omada: 'diktya', seira: DIKTYA.indexOf(x) + 1, titlos: x[1], perigrafi: DIKTYA_PERIGRAFI[x[0]] || '',
        keimeno: '', fotografies: '[]', arxeia: '[]', simeiosi: '', katastasi: 'Δημοσιευμένη', tropopoiisi: new Date() });
    });
    leipounG.forEach(function (x, i) {
      if (tora.indexOf(x.id) >= 0) return;
      prosthese_(sh, 'selides', { id: x.id, omada: 'genika', seira: GENIKA.indexOf(x) + 1, titlos: x.titlos, perigrafi: x.perigrafi, keimeno: x.keimeno,
        fotografies: JSON.stringify(x.fotografies || []), arxeia: '[]', simeiosi: x.simeiosi, katastasi: 'Δημοσιευμένη', tropopoiisi: new Date() });
    });
  } finally { lock.releaseLock(); }
  katagrafi_('διεύθυνση', 'Συντήρηση', 'Δίκτυα και Γενικά της ιστοσελίδας μπήκαν στις Σελίδες', '', (leipoun.length + leipounG.length) + ' σελίδες');
  return leipoun.length + leipounG.length;
}

function listaSelidon(token) {
  synedria_(token, 'diefthynsi');
  try { sporosDiktyon_(); } catch (e) { console.warn('δίκτυα: ' + e); }
  return diavase_('selides').map(function (r) {
    return { id: r.id, omada: r.omada, seira: r.seira, titlos: r.titlos, perigrafi: r.perigrafi, keimeno: r.keimeno,
             simeiosi: r.simeiosi, katastasi: r.katastasi, fotografies: json_(r.fotografies, []), arxeia: json_(r.arxeia, []),
             ekdosi: Number(r.ekdosi) || 0, teleftaios: String(r.teleftaios || ''), tropopoiisi: r.tropopoiisi instanceof Date ? r.tropopoiisi.toISOString() : '' };
  });
}

function apothikefsiSelidas(token, d, dimosiefsi) {
  var s = synedria_(token, 'diefthynsi');
  katharise_(d, ['titlos', 'perigrafi', 'keimeno']);
  if (String(d.keimeno || '').length > MEGISTO_KEIMENO) throw new Error(MINIMA_MEGETHOUS);
  var lock = kleidoma_(), ekd;
  try {
    var sh = fyllo_('selides'); stili_(sh, 'ekdosi'); stili_(sh, 'teleftaios');
    var r = vres_('selides', d.id);
    if (!r) throw new Error('Δεν βρέθηκε η σελίδα.');
    elegxosEkdosis_(r, d.ekdosi, d, poios_(s));
    ekd = (Number(r.ekdosi) || 0) + 1;
    var allagi = { titlos: d.titlos, perigrafi: d.perigrafi, keimeno: d.keimeno, simeiosi: d.simeiosi || '',
      katastasi: d.katastasi, arxeia: JSON.stringify(d.arxeia || []), fotografies: JSON.stringify(d.fotografies || []), tropopoiisi: new Date(),
      ekdosi: ekd, teleftaios: poios_(s) };
    if (['sxoleio', 'goneis', 'zoi'].indexOf(d.omada) >= 0 && d.omada !== r.omada && r.omada !== 'diktya' && r.omada !== 'genika') {   // τα δίκτυα μένουν δίκτυα   // μεταφορά σε άλλο μενού: μπαίνει τελευταία εκεί
      var seira = 0; diavase_('selides').forEach(function (x) { if (x.omada === d.omada && Number(x.seira) > seira) seira = Number(x.seira); });
      allagi.omada = d.omada; allagi.seira = seira + 1;
    }
    grapse_(sh, r._row, allagi);
  } finally { lock.releaseLock(); }
  katagrafi_('διεύθυνση', 'Διεύθυνση', 'Αλλαγή σελίδας', d.id, d.titlos);
  var ap = { ok: true, ekdosi: ekd, minima: dimosiefsi ? 'Δημοσιεύεται. Θα φανεί μέσα σε μισή ώρα.' : 'Αποθηκεύτηκε.' };
  if (dimosiefsi) ap.github = ksekinaDimosiefsi_();
  return ap;
}

/** Λατινική διεύθυνση σελίδας από τον τίτλο (ίδια λογική με το slug του build/kelyfos.py). */
function slugSelidas_(t) {
  var TR = { 'α': 'a', 'β': 'v', 'γ': 'g', 'δ': 'd', 'ε': 'e', 'ζ': 'z', 'η': 'i', 'θ': 'th', 'ι': 'i', 'κ': 'k', 'λ': 'l', 'μ': 'm', 'ν': 'n', 'ξ': 'x',
    'ο': 'o', 'π': 'p', 'ρ': 'r', 'σ': 's', 'ς': 's', 'τ': 't', 'υ': 'y', 'φ': 'f', 'χ': 'ch', 'ψ': 'ps', 'ω': 'o' };
  var s = String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  s = s.split('').map(function (c) { return TR[c] !== undefined ? TR[c] : c; }).join('');
  return s.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');
}

/** Νέα σελίδα (μόνο Διεύθυνση). Ξεκινά ως «Πρόχειρο»: φαίνεται στην ιστοσελίδα όταν αποθηκευτεί με «Αποθήκευση και δημοσίευση». */
function neaSelida(token, d) {
  synedria_(token, 'diefthynsi');
  var tit = String((d && d.titlos) || '').trim();
  if (tit.length < 3) throw new Error('Γράψτε τίτλο για τη νέα σελίδα (τουλάχιστον 3 γράμματα).');
  var om = ['goneis', 'zoi', 'diktya'].indexOf(d.omada) >= 0 ? d.omada : 'sxoleio';   // diktya: νέο δίκτυο ή πρόγραμμα (07/12/2026)
  var lock = kleidoma_();
  try {
    var rows = diavase_('selides'), ids = rows.map(function (r) { return String(r.id); });
    var base = slugSelidas_(tit) || 'selida', id = base, n = 2;
    while (ids.indexOf(id) >= 0 || id === 'enimeroseis') id = base + '-' + n++;
    var seira = 0; rows.forEach(function (r) { if (r.omada === om && Number(r.seira) > seira) seira = Number(r.seira); });
    var o = { id: id, omada: om, seira: seira + 1, titlos: tit, perigrafi: '', keimeno: '', fotografies: '[]', arxeia: '[]', simeiosi: '', katastasi: 'Πρόχειρο', tropopoiisi: new Date() };
    prosthese_(fyllo_('selides'), 'selides', o);
    katagrafi_('διεύθυνση', 'Διεύθυνση', 'Νέα σελίδα', id, tit);
    o.fotografies = []; o.arxeia = []; delete o.tropopoiisi;
    return o;
  } finally { lock.releaseLock(); }
}

/** Αφαίρεση σελίδας από την ιστοσελίδα (κατάσταση «Αποσυρμένη») ή επαναφορά. Το κείμενο μένει στο Φύλλο. */
function afairesiSelidas(token, id, epanafora) {
  synedria_(token, 'diefthynsi');
  var lock = kleidoma_(), r;
  try {
    r = vres_('selides', id);
    if (!r) throw new Error('Δεν βρέθηκε η σελίδα.');
    grapse_(fyllo_('selides'), r._row, { katastasi: epanafora ? 'Δημοσιευμένη' : 'Αποσυρμένη', tropopoiisi: new Date(), ekdosi: (Number(r.ekdosi) || 0) + 1 });
  } finally { lock.releaseLock(); }
  katagrafi_('διεύθυνση', 'Διεύθυνση', epanafora ? 'Επαναφορά σελίδας' : 'Αφαίρεση σελίδας', id, r.titlos);
  return { ok: true, minima: epanafora ? 'Η σελίδα θα ξαναφανεί στην ιστοσελίδα μέσα σε μισή ώρα.' : 'Η σελίδα θα αφαιρεθεί από την ιστοσελίδα μέσα σε μισή ώρα. Μπορείτε να την επαναφέρετε όποτε θέλετε.',
           ekdosi: (Number(r.ekdosi) || 0) + 1, github: ksekinaDimosiefsi_() };
}

/* ═══════════════ Ρυθμίσεις Διεύθυνσης ═══════════════ */

function rythmiseis(token) {
  synedria_(token, 'diefthynsi');
  var p = P(), d = p.getProperty('GITHUB_TOKEN_DATE');
  return { email: p.getProperty('NOTIFY_EMAIL') || '', github: !!p.getProperty('GITHUB_TOKEN'),
           github_imeres: d ? Math.floor((new Date() - new Date(d)) / 864e5) : null, istoriko: istoriko_(80) };
}

function allagiKodikou(token, poios, neos) {
  var s = synedria_(token, 'diefthynsi');
  neos = (neos || '').trim();
  if (poios === 'syntaktis' && neos.length < 8) throw new Error('Ο κωδικός Συντάκτη θέλει τουλάχιστον 8 χαρακτήρες.');
  if (poios === 'diefthynsi' && neos.length < 10) throw new Error('Ο κωδικός Διεύθυνσης θέλει τουλάχιστον 10 χαρακτήρες.');
  var allos = P().getProperty(poios === 'syntaktis' ? 'HASH_DIEYTHYNSIS' : 'HASH_SYNTAKTI');
  if (hash_(neos) === allos) throw new Error('Οι δύο κωδικοί πρέπει να διαφέρουν.');
  P().setProperty(poios === 'syntaktis' ? 'HASH_SYNTAKTI' : 'HASH_DIEYTHYNSIS', hash_(neos));
  akyrosiSynedrion_();
  katagrafi_('διεύθυνση', 'Διεύθυνση', poios === 'syntaktis' ? 'Νέος κωδικός Συντάκτη' : 'Νέος κωδικός Διεύθυνσης', '', '');
  return { ok: true, minima: 'Ο κωδικός άλλαξε. Όλοι αποσυνδέθηκαν και μπαίνουν με τους ισχύοντες κωδικούς.' };
}

/** Λίστα εκπαιδευτικών με πρόσβαση (μόνο Διεύθυνση). */
function emailSyntakton(token) {
  synedria_(token, 'diefthynsi');
  return listaEmail_();
}
/** lista: [{email, onoma}]. Όποιος αφαιρείται, αποσυνδέεται στην επόμενη κίνησή του. */
function apothikefsiEmailSyntakton(token, lista) {
  synedria_(token, 'diefthynsi');
  var seen = {}, out = [];
  (lista || []).forEach(function (x) {
    var e = emailNorm_(x && x.email);
    if (!e) return;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('Μη έγκυρο email: ' + e);
    if (seen[e]) return; seen[e] = 1;
    out.push({ email: e, onoma: String(x.onoma || '').trim().slice(0, 80) });
  });
  if (out.length > 150) throw new Error('Έως 150 email.');
  var prin = listaEmail_().map(function (x) { return x.email; });
  P().setProperty('EMAILS_SYNTAKTON', JSON.stringify(out));
  var nea = out.filter(function (x) { return prin.indexOf(x.email) < 0; }).length;
  var fygan = prin.filter(function (e) { return !seen[e]; }).length;
  katagrafi_('διεύθυνση', 'Διεύθυνση', 'Λίστα εκπαιδευτικών: ' + out.length + ' email (+' + nea + ', −' + fygan + ')', '', '');
  return { ok: true, lista: out, minima: 'Αποθηκεύτηκε: ' + out.length + ' εκπαιδευτικοί με πρόσβαση.' + (fygan ? ' Όσοι αφαιρέθηκαν αποσυνδέονται αμέσως.' : '') };
}

function allagiEmail(token, email) {
  synedria_(token, 'diefthynsi');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email || '')) throw new Error('Μη έγκυρο email.');
  P().setProperty('NOTIFY_EMAIL', email.trim());
  return { ok: true, minima: 'Οι ειδοποιήσεις θα πηγαίνουν στο ' + email.trim() };
}

/* ═══════════════ Δημοσίευση: εντολή στο GitHub Actions ═══════════════ */

/* Πού βρίσκεται η δημοσίευση στο GitHub: για την ένδειξη «Ανεβαίνει / Στην ιστοσελίδα» στον Πίνακα */
function katastasiDimosiefsis(token) {
  synedria_(token);
  var c = CacheService.getScriptCache(), k = 'gh_runs', v = c.get(k);
  if (v) return JSON.parse(v);
  var p = P(), t = p.getProperty('GITHUB_TOKEN'), repo = p.getProperty('GITHUB_REPO');
  if (!t) return { runs: [], xoris_kleidi: true };
  var res;
  try {
    res = UrlFetchApp.fetch('https://api.github.com/repos/' + repo + '/actions/workflows/dimosieusi.yml/runs?per_page=6', {
      muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } });
  } catch (e) { return { runs: [], sfalma: 0 }; }   // «Μη διαθέσιμη διεύθυνση»: παροδικό· ο Πίνακας ξαναρωτά σε 15 δευτερόλεπτα, χωρίς μήνυμα σφάλματος
  if (res.getResponseCode() !== 200) return { runs: [], sfalma: res.getResponseCode() };
  var o = { runs: JSON.parse(res.getContentText()).workflow_runs.map(function (r) {
    return { status: r.status, conclusion: r.conclusion, created: r.created_at, updated: r.updated_at }; }) };
  c.put(k, JSON.stringify(o), 20);
  return o;
}

function ksekinaDimosiefsi_() {
  var p = P(), t = p.getProperty('GITHUB_TOKEN'), repo = p.getProperty('GITHUB_REPO');
  if (!t) return { ok: false, minima: 'Δεν έχει οριστεί κλειδί GitHub· η αλλαγή αποθηκεύτηκε αλλά δεν δημοσιεύτηκε.' };
  var res;
  try {
    res = UrlFetchApp.fetch('https://api.github.com/repos/' + repo + '/actions/workflows/dimosieusi.yml/dispatches', {
      method: 'post', muteHttpExceptions: true, contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      payload: JSON.stringify({ ref: 'main' })
    });
  } catch (e) { return ekkremis_(p, String((e && e.message) || e)); }
  var c = res.getResponseCode();
  if (c >= 500 || c === 429) return ekkremis_(p, 'κωδικός ' + c);
  if (c === 204) { p.setProperty('TELEFTAIA_ENTOLI', String(Date.now())); p.deleteProperty('EKKREMEI'); CacheService.getScriptCache().remove('gh_runs'); return { ok: true }; }
  p.deleteProperty('EKKREMEI');   // μόνιμη άρνηση (π.χ. κλειδί): μία ειδοποίηση, όχι επανάληψη κάθε μισή ώρα
  katagrafi_('σύστημα', '', 'Αποτυχία εντολής δημοσίευσης (' + c + ')', '', '');
  eidopoiisiSystimatos_('Η δημοσίευση δεν ξεκίνησε', 'Το GitHub απάντησε με κωδικό ' + c + (c === 401 || c === 403 ? ': το κλειδί GitHub έληξε ή ακυρώθηκε. Φτιάξτε νέο κλειδί και βάλτε το στις Ιδιότητες του σεναρίου (GITHUB_TOKEN).' : '.') +
    '\nΟι αλλαγές είναι αποθηκευμένες στο Φύλλο· θα δημοσιευτούν μόλις αποκατασταθεί η σύνδεση.\n\n' + res.getContentText().slice(0, 300));
  return { ok: false, minima: 'Η αλλαγή αποθηκεύτηκε, αλλά η δημοσίευση δεν ξεκίνησε (κωδικός ' + c + '). Ενημερώστε την τεχνική υποστήριξη.' };
}

/* Η Google δεν έφτασε στο GitHub (παροδικό, ~2% των κλήσεων· 21/12/2026: η Διεύθυνση είδε σφάλμα ενώ η ανάρτηση είχε αποθηκευτεί).
 * Η αλλαγή είναι ήδη στο Φύλλο: κρατάμε την εντολή σε εκκρεμότητα και ξαναδοκιμάζουμε μόνοι μας σε 1 λεπτό, και μετά ο φύλακας κάθε μισή ώρα. */
function ekkremis_(p, aitia) {
  var apo = Number(p.getProperty('EKKREMEI') || 0);
  if (!apo) { p.setProperty('EKKREMEI', String(Date.now())); try { katagrafi_('σύστημα', '', 'Η δημοσίευση θα ξαναδοκιμαστεί αυτόματα (δεν απάντησε το GitHub)', '', ''); } catch (e) {} }
  if (!apo || Date.now() - apo < 6 * 60000) try {
    if (!ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'epanalipsiDimosiefsis'; })) ScriptApp.newTrigger('epanalipsiDimosiefsis').timeBased().after(60000).create();
  } catch (e) {}
  console.warn('Δημοσίευση σε εκκρεμότητα: ' + aitia);
  return { ok: true, ekkremei: true };
}
function epanalipsiDimosiefsis() {
  try { ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'epanalipsiDimosiefsis') ScriptApp.deleteTrigger(t); }); } catch (e) {}
  if (P().getProperty('EKKREMEI')) ksekinaDimosiefsi_();
}

/* ═══════════════ Αντίγραφα, ιστορικό, ειδοποιήσεις ═══════════════ */

function antigrafo() {
  var root = DriveApp.getFolderById(P().getProperty('ROOT_ID'));
  var f = root.getFoldersByName('Αντίγραφα ασφαλείας').next();
  var ss = SpreadsheetApp.getActive();
  DriveApp.getFileById(ss.getId()).makeCopy('Αντίγραφο ' + Utilities.formatDate(new Date(), 'Europe/Athens', 'yyyy-MM-dd'), f);
  var files = [], it = f.getFiles();
  while (it.hasNext()) files.push(it.next());
  files.sort(function (a, b) { return b.getDateCreated() - a.getDateCreated(); });
  files.slice(12).forEach(function (x) { x.setTrashed(true); });
  var d = P().getProperty('GITHUB_TOKEN_DATE');
  if (d && (new Date() - new Date(d)) / 864e5 > 330) eidopoiisi_('Ανανέωση κλειδιού GitHub', 'Το κλειδί δημοσίευσης λήγει σύντομα. Χρειάζεται ανανέωση (5 λεπτά).');
}

function katagrafi_(rolos, onoma, energeia, id, titlos) {
  var sh = fyllo_('istoriko');
  sh.appendRow([new Date(), rolos === 'diefthynsi' ? 'διεύθυνση' : rolos === 'syntaktis' ? 'συντάκτης' : rolos, keli_(String(onoma || '')), energeia, id || '', keli_(String(titlos || '').slice(0, 300))]);
}

function istoriko_(n) {
  var sh = fyllo_('istoriko'), last = sh.getLastRow();
  if (last < 2) return [];
  var from = Math.max(2, last - n + 1);
  return sh.getRange(from, 1, last - from + 1, 6).getValues().reverse().map(function (r) {
    return [Utilities.formatDate(new Date(r[0]), 'Europe/Athens', 'dd/MM/yyyy HH:mm'), r[1], r[2], r[3], r[5]];
  });
}

/* ═══════════════ Αυτοδιόρθωση: «φύλακας» που ξαναδοκιμάζει τη δημοσίευση και ειδοποιεί μόνο όταν χρειάζεται ═══════════════
 * Τρέχει κάθε 30 λεπτά (εγκατάσταση μία φορά: egkatastasiFylaka). Ειδοποιήσεις: στον λογαριασμό Google του σχολείου
 * (ιδιοκτήτης του σεναρίου). Δεν ενοχλεί τους εκπαιδευτικούς. */
function systimaEmail_() {   // ο λογαριασμός Google του σχολείου = ιδιοκτήτης του Φύλλου (χωρίς επιπλέον άδειες)
  var c = CacheService.getScriptCache(), v = c.get('sys_email'); if (v) return v;
  try { v = DriveApp.getFileById(SpreadsheetApp.getActive().getId()).getOwner().getEmail(); } catch (e) { v = ''; }
  v = v || P().getProperty('NOTIFY_EMAIL') || ''; if (v) c.put('sys_email', v, 21600); return v;
}
function eidopoiisiSystimatos_(thema, keimeno) {
  var to = systimaEmail_(); if (!to) return;
  try { MailApp.sendEmail(to, '[Ιστοσελίδα σχολείου · αυτόματος έλεγχος] ' + thema, keimeno + '\n\nΠίνακας διαχείρισης: ' + PINAKAS_URL +
    '\n(Αυτόματο μήνυμα: ο έλεγχος τρέχει κάθε μισή ώρα και ξαναδοκιμάζει μόνος του πριν ειδοποιήσει.)'); } catch (e) {}
}
function egkatastasiFylaka() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'fylakas') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('fylakas').timeBased().everyMinutes(30).create();
  console.log('Ο φύλακας εγκαταστάθηκε: τρέχει κάθε 30 λεπτά. Ειδοποιήσεις στο ' + systimaEmail_());
  fylakas();
}
/* ═══ Χώρος στο Google Drive (του λογαριασμού που τρέχει το script, εκεί μπαίνουν φωτογραφίες και έγγραφα) ═══ */
function xorosDrive_(fresko) {
  var c = CacheService.getScriptCache(), k = 'xoros_drive';
  if (!fresko) { var x = c.get(k); if (x) try { return JSON.parse(x); } catch (e) {} }
  var used = DriveApp.getStorageUsed(), limit = DriveApp.getStorageLimit();
  var o = { used: used, limit: limit > 0 ? limit : 0, pososto: limit > 0 ? Math.round(used / limit * 1000) / 10 : null, pote: new Date().toISOString() };
  c.put(k, JSON.stringify(o), 3600);
  return o;
}
function xoros(token) { synedria_(token); return xorosDrive_(false); }
function gb_(b) { return (b / 1073741824).toFixed(1).replace('.', ',') + ' GB'; }
/* μία φορά την ημέρα: ≥ 85% → email μία φορά την εβδομάδα· ≥ 95% → κάθε μέρα */
function elegxosXorou_(p, simera) {
  if (p.getProperty('XOROS_ELEGXOS') === simera) return;
  p.setProperty('XOROS_ELEGXOS', simera);
  var o; try { o = xorosDrive_(true); } catch (e) { return; }
  if (o.pososto === null || o.pososto < 85) return;
  var teleft = p.getProperty('XOROS_EIDOP') || '', meres = teleft ? (new Date(simera) - new Date(teleft)) / 86400000 : 999;
  if (o.pososto < 95 && meres < 7) return;
  p.setProperty('XOROS_EIDOP', simera);
  eidopoiisiSystimatos_((o.pososto >= 95 ? 'Ο χώρος στο Google Drive σχεδόν τελείωσε' : 'Ο χώρος στο Google Drive λιγοστεύει') + ' (' + String(o.pososto).replace('.', ',') + '%)',
    'Χρησιμοποιούνται ' + gb_(o.used) + ' από ' + gb_(o.limit) + '. Όταν γεμίσει, δεν θα ανεβαίνουν νέες φωτογραφίες και έγγραφα, και δεν θα έρχονται email στον λογαριασμό.\n\n' +
    'Τι μπορείτε να κάνετε:\n1. Να αδειάσετε τον Κάδο στο Google Drive και στο Gmail (μετρούν στον χώρο).\n2. Να σβήσετε μεγάλα αρχεία που δεν χρειάζονται (drive.google.com/drive/quota δείχνει τα μεγαλύτερα).\n' +
    '3. Να αποσύρετε από τον Πίνακα παλιές αναρτήσεις που δεν χρειάζονται: μετά από ' + KADOS_MERES + ' ημέρες οι φωτογραφίες τους πάνε στον Κάδο του Drive, και ο χώρος ελευθερώνεται όταν αδειάσει ο Κάδος.\n' +
    '4. Αν χρειάζεται, περισσότερος χώρος με Google One.');
}
function fylakas() {
  var p = P(), t = p.getProperty('GITHUB_TOKEN'), repo = p.getProperty('GITHUB_REPO');
  try { elegxosXorou_(p, Utilities.formatDate(new Date(), 'Europe/Athens', 'yyyy-MM-dd')); } catch (e) {}
  if (!t || !repo) return;
  var ekkr = Number(p.getProperty('EKKREMEI') || 0);
  if (ekkr) {   // εντολή που δεν έφτασε στο GitHub: ξανά τώρα, χωρίς να περιμένει
    var re = ksekinaDimosiefsi_();
    if (re.ekkremei && Date.now() - ekkr > 3 * 3600000 && !p.getProperty('FYLAKAS_EIDOP')) {
      eidopoiisiSystimatos_('Η ιστοσελίδα δεν ενημερώνεται', 'Το GitHub δεν απαντά εδώ και πάνω από 3 ώρες. Οι αλλαγές είναι αποθηκευμένες στο Φύλλο και η δημοσίευση ξαναδοκιμάζεται αυτόματα κάθε μισή ώρα.');
      p.setProperty('FYLAKAS_EIDOP', String(Date.now()));
    }
    return;
  }
  var res;
  try {
    res = UrlFetchApp.fetch('https://api.github.com/repos/' + repo + '/actions/workflows/dimosieusi.yml/runs?per_page=5', {
      muteHttpExceptions: true, headers: { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } });
  } catch (e) { console.warn('Φύλακας: ' + e); return; }   // παροδικό· ξανά σε μισή ώρα
  var code = res.getResponseCode(), h = res.getAllHeaders(), simera = Utilities.formatDate(new Date(), 'Europe/Athens', 'yyyy-MM-dd');
  // 1. Λήξη κλειδιού GitHub: προειδοποίηση 14 ημέρες πριν, μία φορά την εβδομάδα
  var lixi = h['github-authentication-token-expiration'] || h['Github-Authentication-Token-Expiration'];
  if (lixi) {
    var ld = new Date(String(lixi).replace(' UTC', 'Z').replace(' +0000', 'Z').replace(' ', 'T')), meres = Math.floor((ld - new Date()) / 864e5);
    var pr = p.getProperty('LIXI_EIDOP') || '';
    if (meres <= 14 && (!pr || (new Date(simera) - new Date(pr)) / 864e5 >= 7)) {
      eidopoiisiSystimatos_('Το κλειδί GitHub λήγει σε ' + meres + ' ημέρες', 'Στις ' + Utilities.formatDate(ld, 'Europe/Athens', 'dd/MM/yyyy') +
        ' λήγει το κλειδί με το οποίο ο Πίνακας δημοσιεύει στην ιστοσελίδα. Φτιάξτε νέο στο GitHub (Settings → Developer settings → Fine-grained tokens, δικαίωμα Actions: Read and write) ' +
        'και βάλτε το στις Ιδιότητες του σεναρίου ως GITHUB_TOKEN. Αλλιώς, μετά τη λήξη, οι αλλαγές θα αποθηκεύονται αλλά δεν θα φαίνονται στην ιστοσελίδα.');
      p.setProperty('LIXI_EIDOP', simera);
    }
  }
  if (code === 401 || code === 403) {
    if (p.getProperty('KLEIDI_EIDOP') !== simera) { eidopoiisiSystimatos_('Η σύνδεση με τη δημοσίευση χάθηκε', 'Το GitHub απορρίπτει το κλειδί (κωδικός ' + code + '): έληξε ή ακυρώθηκε. Οι αλλαγές αποθηκεύονται κανονικά στο Φύλλο, αλλά δεν δημοσιεύονται μέχρι να μπει νέο κλειδί (GITHUB_TOKEN).'); p.setProperty('KLEIDI_EIDOP', simera); }
    return;
  }
  if (code !== 200) return;   // παροδικό· ξανά σε μισή ώρα
  var runs = JSON.parse(res.getContentText()).workflow_runs || [], now = Date.now();
  runs = runs.filter(function (r) { return r.conclusion !== 'cancelled'; });   // ακυρώνεται όταν μια νεότερη την αντικαθιστά· δεν είναι βλάβη
  var last = runs[0];
  var entoli = Number(p.getProperty('TELEFTAIA_ENTOLI') || 0), prosp = Number(p.getProperty('FYLAKAS_PROSP') || 0);
  function xanadokimi(aitia) {
    if (prosp < 2) {
      var r = ksekinaDimosiefsi_(); p.setProperty('FYLAKAS_PROSP', String(prosp + 1));
      katagrafi_('σύστημα', '', 'Αυτόματη επανάληψη δημοσίευσης ' + (prosp + 1) + '/2 (' + aitia + ')' + (r.ok ? '' : ': δεν ξεκίνησε'), '', '');
    } else if (!p.getProperty('FYLAKAS_EIDOP')) {
      eidopoiisiSystimatos_('Η ιστοσελίδα δεν ενημερώνεται', 'Η δημοσίευση απέτυχε και μετά από 2 αυτόματες επαναλήψεις (' + aitia + ').\n' +
        'Η ιστοσελίδα δείχνει την τελευταία σωστή έκδοση· τίποτα δεν χάθηκε από το Φύλλο.\nΛεπτομέρειες: ' + (last && last.html_url ? last.html_url : 'https://github.com/' + repo + '/actions'));
      p.setProperty('FYLAKAS_EIDOP', String(now));
    }
  }
  if (last && last.status === 'completed' && last.conclusion === 'success') {
    if (p.getProperty('FYLAKAS_EIDOP')) eidopoiisiSystimatos_('Η ιστοσελίδα ενημερώνεται ξανά κανονικά', 'Το πρόβλημα με τη δημοσίευση λύθηκε· η ιστοσελίδα είναι ενημερωμένη.');
    p.deleteProperty('FYLAKAS_PROSP'); p.deleteProperty('FYLAKAS_EIDOP');
    if (entoli && new Date(last.created_at).getTime() < entoli - 60000 && now - entoli > 20 * 60000 && !runs.some(function (r) { return new Date(r.created_at).getTime() >= entoli - 60000; })) xanadokimi('η εντολή δεν ξεκίνησε δημοσίευση');
    return;
  }
  if (last && last.status === 'completed' && last.conclusion !== 'success') { xanadokimi('η τελευταία δημοσίευση απέτυχε'); return; }
  if (last && last.status !== 'completed' && now - new Date(last.created_at).getTime() > 90 * 60000 && !p.getProperty('FYLAKAS_EIDOP')) {
    eidopoiisiSystimatos_('Η δημοσίευση έχει κολλήσει', 'Μια δημοσίευση τρέχει πάνω από 90 λεπτά: ' + last.html_url); p.setProperty('FYLAKAS_EIDOP', String(now));
  }
  if (entoli && now - entoli > 20 * 60000 && !runs.some(function (r) { return new Date(r.created_at).getTime() >= entoli - 60000; })) xanadokimi('η εντολή δεν ξεκίνησε δημοσίευση');
}
/** Κουμπί «Ξαναδοκίμασε τώρα» στον Πίνακα (μόνο Διεύθυνση). */
function xanaDimosiefsi(token) {
  synedria_(token, 'diefthynsi');
  katagrafi_('διεύθυνση', 'Διεύθυνση', 'Χειροκίνητη επανάληψη δημοσίευσης', '', '');
  var r = ksekinaDimosiefsi_();
  return r.ok ? { ok: true } : { ok: false, minima: r.minima };
}

function eidopoiisi_(thema, keimeno) {
  var to = P().getProperty('NOTIFY_EMAIL');
  if (!to) return;
  try { MailApp.sendEmail(to, '[Ιστοσελίδα σχολείου] ' + thema, keimeno + '\n\nΠίνακας διαχείρισης: ' + PINAKAS_URL + '\nΟδηγίες χρήσης: ' + ODIGIES_URL); } catch (e) {}
}

/* ═══════════════ Εισαγωγή παλιών αναρτήσεων (μία φορά, συνεχίζει αν διακοπεί) ═══════════════ */

function eisagogi() {
  var ui = SpreadsheetApp.getUi(), p = P(), t0 = Date.now();
  var root = DriveApp.getFolderById(p.getProperty('ROOT_ID'));
  var eis = root.getFoldersByName('Εισαγωγή').next();
  var it = eis.getFilesByName('eisagogi.json');
  if (!it.hasNext()) { ui.alert('Λείπει το eisagogi.json στον φάκελο «Εισαγωγή».'); return; }
  var dedomena = JSON.parse(it.next().getBlob().getDataAsString('UTF-8'));
  var xartis = JSON.parse(p.getProperty('EISAGOGI_XARTIS') || '{}');
  if (!p.getProperty('EISAGOGI_XARTIS_OK')) {           // 1ο πέρασμα: διαδρομή αρχείου → id στο Drive
    (function skan(folder, path) {
      var f = folder.getFiles();
      while (f.hasNext()) { var x = f.next(); xartis[path + x.getName()] = x.getId(); }
      var s = folder.getFolders();
      while (s.hasNext()) { var y = s.next(); skan(y, path + y.getName() + '/'); }
    })(eis, '');
    p.setProperty('EISAGOGI_XARTIS', JSON.stringify(xartis));
    p.setProperty('EISAGOGI_XARTIS_OK', '1');
  }
  var ok = JSON.parse(p.getProperty('EISAGOGI_OK') || '[]'), done = {};
  ok.forEach(function (i) { done[i] = 1; });
  var sha = fyllo_('anartiseis'), sels = fyllo_('selides'), leipoun = [];
  var idmap = function (rel, prefix) { return xartis[prefix + rel] || null; };
  (dedomena.anartiseis || []).forEach(function (a) {
    if (done['a' + a.id] || Date.now() - t0 > 300000) return;
    var fot = (a.fotografies || []).map(function (f) {
      var id = idmap(f.arxeio.replace(/\.\w+$/, '-1600.webp'), 'fotografies/');
      if (!id) leipoun.push(f.arxeio);
      return id ? { id: id, perigrafi: f.perigrafi || '' } : null;
    }).filter(Boolean);
    var arx = (a.arxeia || []).map(function (rel) {
      var id = idmap(rel, 'arxeia/');
      if (!id) leipoun.push(rel);
      return id ? { id: id, onoma: rel.split('/').pop() } : null;
    }).filter(Boolean);
    prosthese_(sha, 'anartiseis', {
      id: 'wp' + a.id, katastasi: 'Δημοσιευμένη', imerominia: a.imerominia, titlos: a.titlos, enotita: a.enotita,
      taxeis: (a.taxeis || []).join(','), diktya: (a.diktya || []).join(','), keimeno: a.keimeno,
      fotografies: JSON.stringify(fot), arxeia: JSON.stringify(arx),
      video: (a.video || []).map(function (v) { return 'https://youtu.be/' + v.id; }).join(' '),
      syggrafeas: 'Από τον παλιό ιστότοπο', synainesi: true, url_slug: '', dimiourgia: new Date(), tropopoiisi: new Date()
    });
    ok.push('a' + a.id);
  });
  if (!done['selides']) {
    (dedomena.selides || []).forEach(function (s) {
      var arx = (s.arxeia || []).map(function (rel) { var id = idmap(rel, 'arxeia/'); return id ? { id: id, onoma: rel.split('/').pop() } : null; }).filter(Boolean);
      var fot = (s.fotografies || []).map(function (f) { var id = idmap(f.arxeio.replace(/\.\w+$/, '-1600.webp'), 'fotografies/'); return id ? { id: id, perigrafi: f.perigrafi || '' } : null; }).filter(Boolean);
      prosthese_(sels, 'selides', { id: s.id, omada: s.omada, seira: s.seira, titlos: s.titlos, perigrafi: s.perigrafi, keimeno: s.keimeno || '',
        simeiosi: s.simeiosi || '', katastasi: s.katastasi, arxeia: JSON.stringify(arx), fotografies: JSON.stringify(fot), tropopoiisi: new Date() });
    });
    ok.push('selides');
  }
  p.setProperty('EISAGOGI_OK', JSON.stringify(ok));
  var synolo = (dedomena.anartiseis || []).length, egine = ok.filter(function (x) { return x !== 'selides'; }).length;
  ui.alert(egine < synolo ? 'Η εισαγωγή συνεχίζεται' : 'Η εισαγωγή ολοκληρώθηκε',
    'Αναρτήσεις: ' + egine + ' από ' + synolo + (egine < synolo ? '\n\nΞανατρέξτε «4. Εισαγωγή» για να συνεχίσει από εκεί που σταμάτησε.' : '') +
    (leipoun.length ? '\n\nΔεν βρέθηκαν ' + leipoun.length + ' αρχεία (π.χ. ' + leipoun.slice(0, 2).join(', ') + ').' : ''), ui.ButtonSet.OK);
}

/* ═══════════════ Μεταφορά περιεχομένου απευθείας από το (δημόσιο) αποθετήριο GitHub ═══════════════
 * Διαβάζει periexomeno/*.json και meson/* από το raw.githubusercontent.com, ανεβάζει φωτογραφίες και
 * έγγραφα στο Drive και γράφει τις γραμμές στο Φύλλο. Δουλεύει σε κομμάτια των ~4,5 λεπτών και
 * συνεχίζει μόνη της (χρονικός διακόπτης κάθε 1 λεπτό) μέχρι να τελειώσει. Ξανατρέχει χωρίς διπλότυπα.
 */
var GH_RAW = 'https://raw.githubusercontent.com/dimoud/1o_dimotiko/main/';

function eisagogiGithub() {
  var p = P(), t0 = Date.now(), LIMIT = 200000;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    var ghJson = function (rel) {
      var r = UrlFetchApp.fetch(GH_RAW + rel, { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) throw new Error('Δεν διαβάστηκε το ' + rel + ' (' + r.getResponseCode() + ')');
      return JSON.parse(r.getContentText('UTF-8'));
    };
    var enc = function (rel) { return rel.split('/').map(encodeURIComponent).join('/'); };
    var root = DriveApp.getFolderById(p.getProperty('ROOT_ID'));
    var ypo = function (onoma, sub) {
      var f = root.getFoldersByName(onoma).next(), it = f.getFoldersByName(sub);
      return it.hasNext() ? it.next() : f.createFolder(sub);
    };
    var fFot = ypo('Φωτογραφίες', 'Από τον παλιό ιστότοπο'), fDoc = ypo('Έγγραφα', 'Από τον παλιό ιστότοπο');
    var anevase = function (rel, fakelos) {
      var r = UrlFetchApp.fetch(GH_RAW + enc(rel), { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) return null;
      return fakelos.createFile(r.getBlob().setName(rel.split('/').pop())).getId();
    };
    var fotos = function (list, leipoun) {
      return (list || []).map(function (f) {
        var id = anevase('meson/fotografies/' + f.arxeio.replace(/\.\w+$/, '-1600.webp'), fFot);
        if (!id) leipoun.push(f.arxeio);
        return id ? { id: id, perigrafi: f.perigrafi || '' } : null;
      }).filter(Boolean);
    };
    var docs = function (list, leipoun) {
      return (list || []).map(function (rel) {
        var id = anevase('meson/arxeia/' + rel, fDoc);
        if (!id) leipoun.push(rel);
        return id ? { id: id, onoma: rel.split('/').pop() } : null;
      }).filter(Boolean);
    };

    var an = ghJson('periexomeno/anartiseis.json').filter(function (a) {
      return a.imerominia >= '2024-01-01' && (a.katastasi || 'Δημοσιευμένη') === 'Δημοσιευμένη';
    });
    var yparxoun = {};
    diavase_('anartiseis').forEach(function (r) { yparxoun[r.id] = 1; });
    var sha = fyllo_('anartiseis'), leipoun = JSON.parse(p.getProperty('GH_LEIPOUN') || '[]'), egine = 0, teleiose = true;

    for (var i = 0; i < an.length; i++) {
      var a = an[i];
      if (yparxoun['wp' + a.id]) { egine++; continue; }
      if (Date.now() - t0 > LIMIT) { teleiose = false; break; }
      prosthese_(sha, 'anartiseis', {
        id: 'wp' + a.id, katastasi: 'Δημοσιευμένη', imerominia: a.imerominia, titlos: a.titlos, enotita: a.enotita,
        taxeis: (a.taxeis || []).join(','), diktya: (a.diktya || []).join(','), keimeno: a.keimeno,
        fotografies: JSON.stringify(fotos(a.fotografies, leipoun)), arxeia: JSON.stringify(docs(a.arxeia, leipoun)),
        video: (a.video || []).map(function (v) { return 'https://youtu.be/' + v.id; }).join(' '),
        syggrafeas: 'Από τον παλιό ιστότοπο', synainesi: true, url_slug: '', dimiourgia: new Date(), tropopoiisi: new Date()
      });
      SpreadsheetApp.flush();
      egine++;
    }

    if (teleiose && !p.getProperty('GH_SELIDES')) {
      if (Date.now() - t0 > LIMIT) teleiose = false;
      else {
        var sel = ghJson('periexomeno/selides.json'), wp = {};
        try { ghJson('periexomeno/selides-wp.json').forEach(function (r) { wp[r.slug] = r; }); } catch (e) {}
        var yp = {};
        diavase_('selides').forEach(function (r) { yp[r.id] = 1; });
        var sels = fyllo_('selides');
        sel.forEach(function (s) {
          if (yp[s.id]) return;
          var w = wp[s.apo_wp || ''] || {};
          prosthese_(sels, 'selides', { id: s.id, omada: s.omada, seira: s.seira, titlos: s.titlos, perigrafi: s.perigrafi || '',
            keimeno: s.keimeno || w.keimeno || '', simeiosi: s.simeiosi || '', katastasi: s.katastasi || 'Δημοσιευμένη',
            fotografies: JSON.stringify(fotos(s.fotografies || w.fotografies, leipoun)), arxeia: JSON.stringify(docs(s.arxeia || w.arxeia, leipoun)),
            tropopoiisi: new Date() });
        });
        p.setProperty('GH_SELIDES', '1');
      }
    }
    p.setProperty('GH_LEIPOUN', JSON.stringify(leipoun.slice(0, 200)));

    ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'eisagogiGithub') ScriptApp.deleteTrigger(t); });
    if (!teleiose) {
      ScriptApp.newTrigger('eisagogiGithub').timeBased().after(60 * 1000).create();
      katagrafi_('σύστημα', '', 'Μεταφορά: ' + egine + ' από ' + an.length + ' αναρτήσεις, συνεχίζει', '', '');
    } else {
      katagrafi_('σύστημα', '', 'Μεταφορά ολοκληρώθηκε: ' + an.length + ' αναρτήσεις' + (leipoun.length ? ', λείπουν ' + leipoun.length + ' αρχεία' : ''), '', '');
      eidopoiisi_('Η μεταφορά περιεχομένου ολοκληρώθηκε', an.length + ' αναρτήσεις και οι σελίδες βρίσκονται πλέον στον Πίνακα διαχείρισης.' +
        (leipoun.length ? '\nΔεν βρέθηκαν ' + leipoun.length + ' αρχεία (π.χ. ' + leipoun.slice(0, 3).join(', ') + ').' : ''));
    }
  } finally { lock.releaseLock(); }
}

/* ═══════════════ Βοηθητικά Φύλλου ═══════════════ */

function fyllo_(k) { return SpreadsheetApp.getActive().getSheetByName(ONOMATA_FYLLON[k]); }

function diavase_(k) {
  var sh = fyllo_(k), v = sh.getDataRange().getValues(), kef = v.shift();
  return v.map(function (row, i) {
    var o = { _row: i + 2 };
    kef.forEach(function (h, j) { o[kleidi_(h)] = row[j]; });
    return o;
  }).filter(function (o) { return o.id; });
}

function vres_(k, id) { return diavase_(k).filter(function (r) { return String(r.id) === String(id); })[0] || null; }

/* Μία εγγραφή = μία κίνηση στο Φύλλο (όλη η γραμμή μαζί): πιο γρήγορα, και όποιος διαβάζει την ίδια στιγμή
 * (π.χ. η δημοσίευση) δεν βλέπει ποτέ μισή αλλαγή. */
function grapse_(sh, row, pedia) {
  var n = sh.getLastColumn(), kef = sh.getRange(1, 1, 1, n).getValues()[0].map(kleidi_);
  var rg = sh.getRange(row, 1, 1, n), v = rg.getValues()[0], f = rg.getFormulas()[0];
  for (var j = 0; j < n; j++) v[j] = f[j] ? f[j] : keli_(v[j]);   // τύπος που έβαλε κάποιος με το χέρι μένει τύπος· το κείμενο μένει κείμενο
  Object.keys(pedia).forEach(function (k) { var c = kef.indexOf(k); if (c >= 0) v[c] = keli_(pedia[k]); });
  rg.setValues([v]);
}
var MEGISTO_KEIMENO = 45000;
var MINIMA_MEGETHOUS = 'Το κείμενο είναι πολύ μεγάλο για μία ανάρτηση (πάνω από 45.000 χαρακτήρες). Χωρίστε το σε δύο αναρτήσεις.';
/* Τιμή για κελί: κείμενο που αρχίζει με = + - @ το Φύλλο θα το έπαιρνε για τύπο (π.χ. «- λίστα», «==σημαντικό==») */
function keli_(x) {
  if (typeof x !== 'string') return x;
  if (x.length > 49000) throw new Error('Το κείμενο είναι πολύ μεγάλο για να αποθηκευτεί. Χωρίστε το σε δύο μέρη.');
  return /^[=+\-@]/.test(x) ? "'" + x : x;
}
function kleidoma_() {
  var l = LockService.getScriptLock();
  if (!l.tryLock(30000)) throw new Error('Ο Πίνακας αποθηκεύει αυτή τη στιγμή αλλαγή άλλου χρήστη. Περιμένετε λίγα δευτερόλεπτα και πατήστε ξανά· ό,τι γράψατε είναι φυλαγμένο.');
  return l;
}
/* Ποιος έκανε την αλλαγή (για το μήνυμα «την άλλαξε η …»). */
function poios_(s, d) {
  if (s.rolos === 'diefthynsi') return 'Διεύθυνση';
  return String(s.onoma || (d && d.syggrafeas) || s.email || 'εκπαιδευτικός').trim().slice(0, 80);
}
/* Αισιόδοξος έλεγχος ταυτόχρονης αλλαγής: η συσκευή στέλνει την έκδοση που άνοιξε· αν στο μεταξύ
 * αποθήκευσε κάποιος άλλος, η αποθήκευση σταματά (ο Πίνακας ρωτά τι θα γίνει) αντί να σβήσει τη δουλειά του. */
function elegxosEkdosis_(r, ekdosi, d, poios) {
  if (ekdosi === undefined || ekdosi === null || ekdosi === '') return;   // παλιά καρτέλα χωρίς έκδοση
  if ((Number(r.ekdosi) || 0) === Number(ekdosi)) return;
  // ίδιος χρήστης, ίδιο κείμενο, αμέσως επόμενη έκδοση: ξαναπάτησε γιατί δεν είδε την απάντηση (κόπηκε η σύνδεση)· δεν είναι σύγκρουση
  if (d && poios && Number(r.ekdosi) === Number(ekdosi) + 1 && String(r.teleftaios || '') === poios &&
      String(r.titlos || '').trim() === String(d.titlos || '').trim() && String(r.keimeno || '').trim() === String(d.keimeno || '').trim()) return;
  var t = r.tropopoiisi instanceof Date ? Utilities.formatDate(r.tropopoiisi, 'Europe/Athens', 'HH:mm, dd/MM') : '';
  throw new Error('SYGKROUSI|' + String(r.teleftaios || 'άλλος χρήστης') + '|' + t + '|' + r.id);
}
/* Ποιος άλλος έχει ανοιχτή την ίδια ανάρτηση/σελίδα (ενημερώνεται κάθε λεπτό από τον Πίνακα, λήγει σε 3 λεπτά). */
function anoixti(token, id, kleisimo) {
  var s = synedria_(token), c = CacheService.getScriptCache(), k = 'an_' + String(id).slice(0, 80), now = Date.now();
  var l = []; try { l = JSON.parse(c.get(k) || '[]'); } catch (e) {}
  var ego = String(token).slice(0, 12);
  l = l.filter(function (x) { return x.t !== ego && now - x.w < 180000; });
  if (!kleisimo) l.push({ t: ego, o: poios_(s), w: now });
  c.put(k, JSON.stringify(l), 600);
  return l.filter(function (x) { return x.t !== ego; }).map(function (x) { return { onoma: x.o, apo: Math.round((now - x.w) / 1000) }; });
}

function stili_(sh, k) {   // νέα στήλη στο τέλος, αν λείπει (π.χ. «Και σε ενότητες»)
  var kef = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(kleidi_);
  if (kef.indexOf(k) < 0) sh.getRange(1, kef.length + 1).setValue(etiketa_(k)).setFontWeight('bold').setBackground('#eef5fc');
}

function prosthese_(sh, k, pedia) {   // κατά τις επικεφαλίδες του Φύλλου (όχι κατά θέση: στήλες μπορεί να προστεθούν)
  var kef = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(kleidi_) : FYLLA[k];
  sh.appendRow(kef.map(function (h) { return pedia[h] === undefined ? '' : keli_(pedia[h]); }));
}

/* ═══════════════ Αρίθμηση αναρτήσεων (Α/Α) ═══════════════
 * Σταθερός αύξων αριθμός ανά ανάρτηση· οι παλιές αριθμούνται μία φορά κατά ημερομηνία. Επιστρέφει τον μεγαλύτερο. */
function arithmisi_() {
  var sh = fyllo_('anartiseis'), kef = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(kleidi_);
  if (kef.indexOf('arithmos') < 0) {
    sh.getRange(1, kef.length + 1).setValue(etiketa_('arithmos')).setFontWeight('bold').setBackground('#eef5fc');
  }
  var rows = diavase_('anartiseis'), max = 0;
  rows.forEach(function (r) { var n = Number(r.arithmos) || 0; if (n > max) max = n; });
  var leipoun = rows.filter(function (r) { return !Number(r.arithmos); });
  if (!leipoun.length) return max;
  leipoun.sort(function (a, b) { var x = hm_(a.imerominia), y = hm_(b.imerominia); return x < y ? -1 : x > y ? 1 : (a._row - b._row); })
    .forEach(function (r) { max++; r.arithmos = max; });
  // μία εγγραφή για όλη τη στήλη (όχι μία ανά γραμμή)
  var col = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(kleidi_).indexOf('arithmos') + 1, last = sh.getLastRow();
  if (last >= 2) {
    var vals = sh.getRange(2, col, last - 1, 1).getValues(), ana = {};
    rows.forEach(function (r) { ana[r._row] = r.arithmos; });
    for (var i = 0; i < vals.length; i++) if (ana[i + 2] != null && ana[i + 2] !== '') vals[i][0] = ana[i + 2];
    sh.getRange(2, col, last - 1, 1).setValues(vals);
  }
  return max;
}

/* ═══════════════ Κάδος ανακύκλωσης ═══════════════
 * «Αφαίρεση» = Αποσυρμένη: φεύγει από την ιστοσελίδα, μένει στον κάδο KADOS_MERES ημέρες και επαναφέρεται με ένα πάτημα.
 * Μετά: η γραμμή σβήνεται και οι φωτογραφίες/τα PDF της πάνε στον Κάδο του Drive (εκεί μένουν άλλες 30 ημέρες). */
function meresKadou_(r) {
  var t = r.tropopoiisi instanceof Date ? r.tropopoiisi : (r.tropopoiisi ? new Date(r.tropopoiisi) : null);
  if (!t || isNaN(t)) return KADOS_MERES;
  return Math.max(0, Math.ceil(KADOS_MERES - (new Date() - t) / 864e5));
}
function kadosAnakyklosis() {
  var lock = LockService.getScriptLock(); if (!lock.tryLock(30000)) return 0;
  try {
    var sh = fyllo_('anartiseis'), rows = diavase_('anartiseis');
    var lixi = rows.filter(function (r) { return r.katastasi === 'Αποσυρμένη' && r.tropopoiisi && meresKadou_(r) === 0; });
    if (!lixi.length) return 0;
    oristikiDiagrafi_(sh, rows, lixi, 'σύστημα', 'Οριστική διαγραφή από τον κάδο (' + KADOS_MERES + ' ημέρες)');
    return lixi.length;
  } finally { lock.releaseLock(); }
}
/* Σβήνει γραμμές και στέλνει στον Κάδο του Drive μόνο τα αρχεία που δεν χρησιμοποιεί άλλη ανάρτηση ή σελίδα. */
function oristikiDiagrafi_(sh, rows, svisimo, rolos, energeia) {
  var ids = svisimo.map(function (r) { return r.id; }), menoun = {};
  rows.concat(diavase_('selides')).forEach(function (r) {
    if (ids.indexOf(r.id) >= 0) return;
    json_(r.fotografies, []).concat(json_(r.arxeia, [])).forEach(function (f) { menoun[f.id] = true; });
  });
  svisimo.slice().sort(function (a, b) { return b._row - a._row; }).forEach(function (r) {
    json_(r.fotografies, []).concat(json_(r.arxeia, [])).forEach(function (f) {
      if (f.id && !menoun[f.id]) { try { DriveApp.getFileById(f.id).setTrashed(true); } catch (e) {} }
    });
    sh.deleteRow(r._row);
    katagrafi_(rolos, rolos === 'διεύθυνση' ? 'Διεύθυνση' : '', energeia, r.id, r.titlos);
  });
}
function egkatastasiKadou_() {   // ημερήσιος έλεγχος του κάδου, μία φορά
  try {
    if (ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'kadosAnakyklosis'; })) return;
    ScriptApp.newTrigger('kadosAnakyklosis').timeBased().everyDays(1).atHour(3).create();
  } catch (e) {}
}

function hash_(s) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, P().getProperty('SALT') + '|' + s, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(b);
}

function json_(s, def) { try { return s ? JSON.parse(s) : def; } catch (e) { return def; } }

function hm_(d) { return d instanceof Date ? Utilities.formatDate(d, 'Europe/Athens', 'yyyy-MM-dd') : String(d || ''); }

function youtubeId_(s) {
  var m = String(s || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{6,})/);
  return m ? m[1] : '';
}

function include(n) { return HtmlService.createHtmlOutputFromFile(n).getContent(); }

/* ═══════════════ Οδηγίες χρήσης: μόνο για συνδεδεμένους ═══════════════ */
var ODIGOS_PDF_ONOMA = 'Οδηγός νέας ανάρτησης (για τον Πίνακα, μην το σβήσετε).pdf';
function odigies(token) {
  synedria_(token);
  return { html: odigiesHtml_() };
}
/** Ο οδηγός PDF με εικόνες φυλάσσεται ιδιωτικά στον φάκελο Drive του Πίνακα. */
function odigosPdf(token) {
  synedria_(token);
  var f = odigosPdfArxeio_();
  if (!f) throw new Error('Ο οδηγός PDF δεν βρέθηκε. Ενημερώστε τον τεχνικό υπεύθυνο.');
  return { onoma: 'Odigos_neas_anartisis.pdf', b64: Utilities.base64Encode(f.getBlob().getBytes()) };
}
function odigosPdfArxeio_() {
  var id = P().getProperty('ODIGOS_PDF_ID');
  if (id) { try { var f = DriveApp.getFileById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  return null;
}
/** Μία φορά, από τον editor: αντιγράφει τον οδηγό PDF στο Drive (ιδιωτικά). url: από πού να τον πάρει. */
function egkatastasiOdigou(url) {
  url = url || 'https://1dim-polichnis.gr/static/odigoi/Odigos_neas_anartisis.pdf';
  if (odigosPdfArxeio_()) { console.log('υπάρχει ήδη: ' + odigosPdfArxeio_().getId()); return; }
  var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('λήψη ' + r.getResponseCode());
  var root = DriveApp.getFolderById(P().getProperty('ROOT_ID'));
  var f = root.createFile(r.getBlob().setName(ODIGOS_PDF_ONOMA));
  P().setProperty('ODIGOS_PDF_ID', f.getId());
  console.log('ok ' + f.getId() + ' ' + f.getSize());
}
