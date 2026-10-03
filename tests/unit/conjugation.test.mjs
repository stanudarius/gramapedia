import assert from "node:assert/strict";
import { test } from "node:test";
import { conjugate, findVerb } from "../../lib/conjugation/lookup.ts";
import { POPULAR_VERBS } from "../../lib/conjugation/popular-verbs.ts";
import { ALTERNATING_VERBS, DERIVED_VERBS, ESC_VERBS, EZ_VERBS } from "../../lib/conjugation/regular-verbs.ts";

/** Prezent 1, 2, 3 sg., 1 și 3 pl., conjunctiv 3, participiu, gerunziu; verificate în DOOM3. */
const DOOM_FORMS = {
  "fi": "sunt ești este suntem sunt fie fost fiind",
  "vrea": "vreau vrei vrea vrem vor vrea vrut vrând",
  "așeza": "așez așezi așază așezăm așază așeze așezat așezând",
  "crea": "creez creezi creează creăm creează creeze creat creând",
  "copia": "copiez copiezi copiază copiem copiază copieze copiat copiind",
  "dormi": "dorm dormi doarme dormim dorm doarmă dormit dormind",
  "simți": "simt simți simte simțim simt simtă simțit simțind",
  "pleca": "plec pleci pleacă plecăm pleacă plece plecat plecând",
  "învăța": "învăț înveți învață învățăm învață învețe învățat învățând",
  "ține": "țin ții ține ținem țin țină ținut ținând",
  "cânta": "cânt cânți cântă cântăm cântă cânte cântat cântând",
  "lucra": "lucrez lucrezi lucrează lucrăm lucrează lucreze lucrat lucrând",
  "bate": "bat bați bate batem bat bată bătut bătând",
  "citi": "citesc citești citește citim citesc citească citit citind",
  "înțelege": "înțeleg înțelegi înțelege înțelegem înțeleg înțeleagă înțeles înțelegând",
  "culege": "culeg culegi culege culegem culeg culeagă cules culegând",
  "apărea": "apar apari apare apărem apar apară apărut apărând",
  "adăuga": "adaug adaugi adaugă adăugăm adaugă adauge adăugat adăugând",
  "juca": "joc joci joacă jucăm joacă joace jucat jucând",
  "întreba": "întreb întrebi întreabă întrebăm întreabă întrebe întrebat întrebând",
  "visa": "visez visezi visează visăm visează viseze visat visând",
  "trăi": "trăiesc trăiești trăiește trăim trăiesc trăiască trăit trăind",
  "construi": "construiesc construiești construiește construim construiesc construiască construit construind",
  "studia": "studiez studiezi studiază studiem studiază studieze studiat studiind",
  "parca": "parchez parchezi parchează parcăm parchează parcheze parcat parcând",
  "veghea": "veghez veghezi veghează veghem veghează vegheze vegheat veghind",
  "tăia": "tai tai taie tăiem taie taie tăiat tăind",
  "ajuta": "ajut ajuți ajută ajutăm ajută ajute ajutat ajutând",
  "ajunge": "ajung ajungi ajunge ajungem ajung ajungă ajuns ajungând",
  "cunoaște": "cunosc cunoști cunoaște cunoaștem cunosc cunoască cunoscut cunoscând",
  "acorda": "acord acorzi acordă acordăm acordă acorde acordat acordând",
  "preda": "predau predai predă predăm predau predea predat predând",
  "investi": "investesc investești investește investim investesc investească investit investind",
  "tinde": "tind tinzi tinde tindem tind tindă tins tinzând",
  "țese": "țes țeși țese țesem țes țeasă țesut țesând",
  "înfige": "înfig înfigi înfige înfigem înfig înfigă înfipt înfigând",
  "omorî": "omor omori omoară omorâm omoară omoare omorât omorând",
  "suferi": "sufăr suferi suferă suferim suferă sufere suferit suferind",
  // Derivate: formele vin de la verbul de bază.
  "desface": "desfac desfaci desface desfacem desfac desfacă desfăcut desfăcând",
  "transmite": "transmit transmiți transmite transmitem transmit transmită transmis transmițând",
  "susține": "susțin susții susține susținem susțin susțină susținut susținând",
};

test("present, subjunctive, participle and gerund follow DOOM3", () => {
  for (const [verb, forms] of Object.entries(DOOM_FORMS)) {
    const c = conjugate(verb);
    const [s1, s2, s3, p1, , p3] = c.indicativ.prezent;
    const actual = [s1, s2, s3, p1, p3, c.conjunctiv.prezent[2].slice(3), c.formeNepersonale.participiu, c.formeNepersonale.gerunziu];
    assert.equal(actual.join(" "), forms, verb);
  }
});

test("the other tenses are built from the same parts", () => {
  assert.equal(conjugate("fi").indicativ.maiMultCaPerfect[0], "fusesem");
  assert.equal(conjugate("vrea").indicativ.imperfect[0], "voiam");
  assert.equal(conjugate("auzi").indicativ.imperfect[4], "auzeați");
  assert.deepEqual(conjugate("scoate").indicativ.perfectSimplu, ["scosei", "scoseși", "scoase", "scoaserăm", "scoaserăți", "scoaseră"]);
  assert.deepEqual(conjugate("trage").indicativ.perfectSimplu, ["trăsei", "trăseși", "trase", "traserăm", "traserăți", "traseră"]);
  assert.equal(conjugate("răspunde").indicativ.maiMultCaPerfect[4], "răspunseserăți");
  assert.equal(conjugate("ploua").indicativ.prezent[0], "—", "impersonal verbs have no first person");
  const { indicativ, conditional, formeNepersonale } = conjugate("desface");
  assert.equal(indicativ.perfectCompus[4], "ați desfăcut");
  assert.equal(indicativ.viitorStandard[0], "voi desface");
  assert.equal(indicativ.viitorAnterior[4], "veți fi desfăcut");
  assert.equal(conditional.prezent[2], "ar desface");
  assert.equal(formeNepersonale.infinitivLung, "desfacere");
  assert.equal(conjugate("combate").formeNepersonale.infinitivLung, "combatere");
});

test("imperatives keep their irregular forms", () => {
  for (const [verb, affirmative, negative] of [["fi", "fii", "nu fi"], ["veni", "vino", "nu veni"], ["dormi", "dormi", "nu dormi"],
    ["conduce", "condu", "nu conduce"], ["desface", "desfă", "nu desface"]]) {
    const { afirmativ, negativ } = conjugate(verb).imperativ;
    assert.deepEqual([afirmativ.s2, negativ.s2], [affirmative, negative]);
  }
});

test("homonyms and common traps come with an explanation", () => {
  assert.ok(conjugate("vrea").notes.some(({ rule }) => rule.includes("voiam")));
  assert.match(findVerb("acordez").homonymNote, /instrument/);
  assert.equal(findVerb("costa").indicativ.prezent[5], "costă");
  assert.equal(findVerb("consta").indicativ.prezent[5], "constau");
});

test("unlisted verbs are generated and flagged as such", () => {
  for (const [verb, group, s1, s3] of [["teleporta", 1, "teleportez", "teleportează"], ["gugăli", 4, "gugălesc", "gugălește"]]) {
    const c = findVerb(verb);
    assert.equal(c.isVerified, false);
    assert.deepEqual([c.group, c.indicativ.prezent[0], c.indicativ.prezent[2]], [group, s1, s3]);
    for (const form of c.indicativ.maiMultCaPerfect) assert.equal(findVerb(form).infinitive, verb);
  }
  assert.equal(findVerb("replacea").verb, "a replăcea", "derived verbs get their diacritics back");
});

test("what is not a verb gets no invented conjugation", () => {
  for (const input of ["masă", "123", "xyzqw", "frumos", "două cuvinte", ""]) assert.equal(findVerb(input), null, input);
  assert.throws(() => conjugate("xyzqw"));
});

test("any inflected form leads to its verb", () => {
  for (const [form, verb] of Object.entries({
    "fuseserăm": "fi", "mers": "merge", "așează": "așeza", "învaţă": "învăța", "tradus": "traduce", "vroiam": "vrea", "teleporteaza": "teleporta",
    "a se duce": "duce", "s-a dus": "duce", "am înțeles": "înțelege", "a-și aminti": "aminti", "să lucrăm": "lucra",
    "pari": "părea", "arat": "arăta", "precede": "preceda", "creem": "crea",
    "fura": "fura", "ataca": "ataca", "ura": "ura", "rade": "rade", "povesti": "povesti", "impune": "impune",
  })) assert.equal(findVerb(form)?.infinitive, verb, form);
});

test("every form of every listed verb resolves to a verb that has it", () => {
  const listed = [
    ...ALTERNATING_VERBS.trim().split("\n").map((line) => line.split(" ")[0]),
    ...[EZ_VERBS, ESC_VERBS, DERIVED_VERBS].flatMap((list) => list.trim().split(/\s+/)),
  ];
  assert.equal(new Set(listed).size, listed.length, "a verb is listed twice");
  const simpleForms = (c) => [
    ...c.indicativ.prezent, ...c.indicativ.imperfect, ...c.indicativ.perfectSimplu, ...c.indicativ.maiMultCaPerfect,
    ...c.conjunctiv.prezent.map((form) => form.slice(3)), c.imperativ.afirmativ.s2,
    c.formeNepersonale.participiu, c.formeNepersonale.gerunziu, c.formeNepersonale.infinitivLung, c.infinitive,
  ].filter((form) => form && form !== "—");
  for (const verb of [...POPULAR_VERBS.map((item) => item.verb.replace(/^a /, "")), ...listed]) {
    const c = findVerb(verb);
    assert.ok(c?.isVerified, `${verb}: not verified`);
    assert.equal(c.infinitive, verb);
    for (const form of simpleForms(c)) {
      if (form === "arat") continue; // looked up more often for „a arăta”
      const owner = findVerb(form);
      assert.ok(owner?.isVerified && simpleForms(owner).includes(form), `${form} (${verb}) → ${owner?.infinitive}`);
    }
  }
});
