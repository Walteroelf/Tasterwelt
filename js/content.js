/*
  Mitgelieferte Inhalte – bewusst altersneutral, damit sie für Kinder,
  Jugendliche und Erwachsene passen. Sie sind als Vorlage gedacht:
  "Als Kopie bearbeiten" und die Grafiken durch eigene Fotos ersetzen.
*/

function builtinPages(list) {
  return list.map(([svg, text, sound, soundBg], index) => ({
    id: "p" + index,
    // Name einer eingebauten Grafik – oder einer Bilddatei in bilder/
    svg: ILL[svg] ? svg : null,
    imageUrl: ILL[svg] ? null : "bilder/" + svg + ".jpg",
    text,
    // Kernsatz: nach dem Vorlesen wartet die App auf den Taster (siehe story.js)
    kern: /Butt, Butt in der See/.test(text),
    sound: sound || null,
    soundBg: Boolean(soundBg),
    sfx: null,
    image: null,
    audio: null,
    video: null
  }));
}

const BUILTIN_COLLECTIONS = [
  {
    id: "kaffeepause",
    builtin: true,
    name: "Kaffeepause",
    pages: builtinPages([
      ["uhr", "Zeit für einen Kaffee."],
      ["wasserkocher", "Das Wasser kocht."],
      ["filter", "Der Kaffee läuft durch.", "kaffeemaschine"],
      ["milch", "Ein Schuss Milch.", "kuh"],
      ["umruehren", "Einmal umrühren."],
      ["pause", "Und jetzt: Pause."]
    ])
  },
  {
    id: "fischer",
    builtin: true,
    storyOnly: true,
    name: "Der Fischer und seine Frau",
    pages: builtinPages([
      ["fischer_angeln", "Es war einmal ein armer Fischer.", "wellen", true],
      ["fischer_angeln", "Er lebte mit seiner Frau in einer alten Hütte am Meer."],
      ["fischer_angeln", "Jeden Tag ging er zum Wasser und angelte.", "moewe"],
      ["fischer_angeln", "Eines Tages saß er wieder am Ufer und wartete."],
      ["fischer_angeln", "Da zuckte seine Angel."],
      ["fischer_angeln", "Er zog kräftig, und an der Angel hing ein riesiger Butt."],

      ["fischer_butt", "Der Butt sprach: „Lieber Fischer, lass mich leben!“"],
      ["fischer_butt", "„Ich bin kein gewöhnlicher Fisch, ich bin ein verzauberter Prinz.“"],
      ["fischer_butt", "Der Fischer erschrak."],
      ["fischer_butt", "„Ein sprechender Fisch! Den muss ich schwimmen lassen.“"],
      ["fischer_butt", "Er setzte den Butt zurück ins Wasser."],
      ["fischer_butt", "Der Butt tauchte tief hinab und war verschwunden."],

      ["fischer_huette", "Der Fischer ging heim zur Hütte."],
      ["fischer_huette", "Seine Frau Ilsebill fragte: „Hast du heute nichts gefangen?“"],
      ["fischer_huette", "„Doch, einen Butt. Aber er konnte sprechen, da habe ich ihn freigelassen.“"],
      ["fischer_huette", "„Und du hast dir nichts gewünscht?“, rief sie."],
      ["fischer_huette", "„Geh sofort zurück und wünsch dir ein kleines Haus!“"],

      ["fischer_strand", "Der Fischer ging ungern zum Meer zurück."],
      ["fischer_strand", "Das Wasser war grün und gelb und nicht mehr so klar."],
      ["fischer_strand", "Er rief: „Butt, Butt in der See, meine Frau, die Ilsebill, will nicht so, wie ich wohl will.“"],
      ["fischer_strand", "Der Butt kam und fragte: „Was will sie denn?“"],
      ["fischer_strand", "„Sie möchte ein kleines Haus“, sagte der Fischer."],
      ["fischer_strand", "„Geh nur heim. Sie hat es schon.“"],
      ["fischer_strand", "Und wirklich: Da stand ein hübsches Häuschen mit einem Garten."],
      ["fischer_strand", "Aber nach ein paar Wochen sagte die Frau: „Das Haus ist zu klein. Ich will ein Schloss!“"],

      ["fischer_sturm", "Der Fischer ging wieder zum Meer.", "regen", true],
      ["fischer_sturm", "Das Wasser war dunkelblau und unruhig."],
      ["fischer_sturm", "Der Butt erfüllte den Wunsch, und die Frau wohnte in einem Schloss."],
      ["fischer_sturm", "Doch bald wollte sie König sein, dann Kaiser, dann sogar Papst."],
      ["fischer_sturm", "Jedes Mal wurde das Meer wilder."],
      ["fischer_sturm", "Am Ende wollte Ilsebill sein wie der liebe Gott."],
      ["fischer_sturm", "Der Fischer lief zum Strand. Es stürmte und donnerte.", "donner"],
      ["fischer_sturm", "Der Himmel war schwarz, und die Wellen waren hoch wie Berge."],
      ["fischer_sturm", "Zitternd rief er: „Butt, Butt in der See, meine Frau, die Ilsebill, will nicht so, wie ich wohl will.“"],
      ["fischer_sturm", "„Was will sie denn?“, fragte der Butt."],
      ["fischer_sturm", "„Sie will sein wie der liebe Gott.“"],
      ["fischer_sturm", "„Geh nur heim. Sie sitzt schon wieder in ihrer alten Hütte.“"],

      ["fischer_huette", "Der Fischer ging heim.", "wellen", true],
      ["fischer_huette", "Da stand die alte Hütte am Meer, und die Frau saß davor."],
      ["fischer_huette", "Dort wohnen die beiden noch heute."],
      ["fischer_huette", "Wer nie genug bekommt, verliert am Ende alles."]
    ])
  },
  {
    id: "mara",
    builtin: true,
    storyOnly: true,
    name: "Mara und die Schneekönigin",
    pages: builtinPages([
      ["mara_winter", "Seit vielen Wochen schneite es im Dorf, und der Winter wollte nicht enden.", "syn-wind", true],
      ["mara_winter", "Mara, fünfzehn Jahre alt, stand am Fenster und sah auf die weißen Dächer."],
      ["mara_winter", "Alle Farben waren verschwunden, sogar das Lachen der Leute."],

      ["mara_fee", "Plötzlich flackerte ein winziges Licht vor der Scheibe.", "glitzer"],
      ["mara_fee", "Eine kleine Fee schwebte herein und zitterte vor Kälte.", "syn-glocke-3"],
      ["mara_fee", "„Ich heiße Lilu“, flüsterte sie. „Die Schneekönigin hat den Frühling in ihrem Eispalast eingesperrt.“"],
      ["mara_fee", "„Nur du kannst ihn befreien, denn du hast keine Angst vor der Kälte.“"],
      ["mara_fee", "Mara zog ihren dicksten Mantel an und folgte dem Licht hinaus in die Nacht.", "tuer"],

      ["mara_winter", "Sie stapften durch den tiefen Schnee, an dunklen Tannen vorbei."],
      ["mara_winter", "Der Wind heulte, aber Lilus Licht zeigte ihnen den Weg."],

      ["mara_see", "Am Morgen erreichten sie einen zugefrorenen See.", "glas-2"],
      ["mara_see", "Dahinter funkelte der Eispalast wie ein Berg aus Glas.", "glitzer"],
      ["mara_see", "Das Tor öffnete sich ganz von allein.", "tuer"],

      ["mara_koenigin", "Auf einem Thron aus Eis saß die Königin, schön und still.", "syn-schale"],
      ["mara_koenigin", "„Wer wagt es, in mein Reich zu kommen?“, fragte sie kühl."],
      ["mara_koenigin", "„Ich bin Mara. Ich möchte den Frühling zurück.“"],
      ["mara_koenigin", "Die Königin schwieg lange. Dann sagte sie leise: „Ich bin so allein. Nur der Winter bleibt bei mir.“"],
      ["mara_koenigin", "Mara trat näher und reichte ihr die Hand. „Komm mit uns ins Dorf. Dort bist du nicht allein.“"],
      ["mara_koenigin", "Da zersprang das Eis, und der Frühling strömte aus dem Palast.", "glitzer"],

      ["mara_fruehling", "Als sie zurückkamen, blühten Blumen im Schnee, und die Welt hatte wieder Farben.", "voegel", true],
      ["mara_fruehling", "Die Menschen lachten, und die Schneekönigin lachte mit ihnen.", "applaus"]
    ])
  },
  {
    id: "licht",
    builtin: true,
    storyOnly: true,
    name: "Das verlorene Licht",
    pages: builtinPages([
      ["licht_dunkel", "Am Abend vor Weihnachten ging im ganzen Dorf plötzlich das Licht aus.", "syn-wind", true],
      ["licht_dunkel", "Alle Fenster waren schwarz, und kein einziger Stern war zu sehen."],
      ["licht_laterne", "Mara suchte im Schrank und fand eine alte Laterne."],
      ["licht_laterne", "Doch die Laterne war leer und kalt.", "glas-2"],
      ["licht_laterne", "„Dann suche ich mir eben ein Licht“, sagte Mara und zog los.", "tuer"],
      ["licht_tuer", "An der ersten Tür klopfte sie dreimal.", "syn-klopfen"],
      ["licht_tuer", "Die Bäckerin öffnete und schenkte ihr eine dicke Kerze."],
      ["licht_tuer", "An der zweiten Tür wohnte der Schmied.", "syn-klopfen"],
      ["licht_tuer", "Er gab ihr ein Streichholz und sagte: „Nimm es, es ist mein letztes.“"],
      ["licht_tuer", "An der dritten Tür sang ein kleiner Junge ganz leise ein Lied.", "syn-glocke-3"],
      ["licht_tuer", "Er brachte es Mara bei, damit sie keine Angst haben musste."],
      ["licht_tuer", "Nun zündete sie die Kerze an, und die Laterne leuchtete warm.", "glitzer"],
      ["licht_mann", "Auf dem Heimweg sah Mara einen alten Mann, der allein im Dunkeln saß.", "syn-wind", true],
      ["licht_mann", "Sie wollte schnell weitergehen, denn die Kerze war schon klein."],
      ["licht_mann", "Dann blieb sie stehen und setzte sich neben ihn."],
      ["licht_mann", "„Mein Licht reicht auch für zwei“, sagte sie.", "syn-schale"],
      ["licht_mann", "Da lächelte der Mann, holte seine eigene Kerze hervor und zündete sie an ihrer an.", "glitzer"],
      ["licht_fest", "Von Haus zu Haus wanderte nun das Licht, von Kerze zu Kerze.", "syn-glocke-1"],
      ["licht_fest", "Bald leuchtete das Dorf heller als je zuvor.", "glitzer"],
      ["licht_fest", "Alle kamen auf den Platz und sangen das Lied des Jungen.", "applaus"],
      ["licht_fest", "Geteiltes Licht wird nicht weniger."]
    ])
  },
  {
    id: "meer",
    builtin: true,
    name: "Ein Tag am Meer",
    pages: builtinPages([
      ["auto", "Wir fahren ans Meer.", "auto"],
      ["sonne", "Die Sonne scheint.", "voegel"],
      ["wellen", "Die Wellen rauschen.", "wellen", true],
      ["schiff", "Ein Schiff fährt vorbei.", "schiffshorn"],
      ["moewe", "Eine Möwe fliegt über das Wasser.", "moewe"],
      ["untergang", "Die Sonne geht unter."]
    ])
  }
];

/* Baustein 3: Aufbauen */
const BUILD_VARIANTS = [
  { id: "ballon", svg: "ballon", name: "Ballon", note: "Aufpumpen, bis er platzt" },
  { id: "domino", svg: "domino", name: "Domino", note: "Steine aufstellen – dann fällt die Reihe" },
  { id: "rakete", svg: "rakete", name: "Rakete", note: "Volltanken und abheben" }
];

/* Baustein 4: Effekt */
const EFFECT_VARIANTS = [
  { id: "feuerwerk", svg: "feuerwerk", name: "Feuerwerk", note: "Jeder Druck eine Rakete" },
  { id: "wellen", svg: "wellenkreise", name: "Wellen", note: "Tropfen fallen ins Wasser" },
  { id: "polarlicht", svg: "polarlicht", name: "Polarlicht", note: "Lichtschleier am Himmel" },
  { id: "lava", svg: "lavalampe", name: "Lavalampe", note: "Ruhige Formen kommen in Bewegung" },
  { id: "musik", svg: "musik", name: "Musik", note: "Akkord für Akkord ein ruhiges Stück" },
  // Zum Schauen (schauen.js): langsam, ohne Blitze, antippen genügt
  { id: "licht", svg: "lichtpunkt", name: "Lichtpunkt", note: "Einem Licht mit den Augen folgen", screen: true },
  { id: "farben", svg: "farbfluss", name: "Farben fließen", note: "Große, ruhige Farbflächen", screen: true },
  { id: "kontrast", svg: "kontrast", name: "Schwarz und Weiß", note: "Starke Kontraste, gut bei CVI", screen: true },
  { id: "blasen", svg: "blasen", name: "Seifenblasen", note: "Eine Blase nach der anderen platzt", screen: true }
];
