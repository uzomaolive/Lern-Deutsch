import type { Lesson } from "../../../schema";
import { cards, fill1, listen, match, mc, wo } from "../lesson-helpers";

export const reklamationen: Lesson = {
  id: "reklamationen",
  title: "Reklamationen",
  summary:
    "Complain about defective goods and return items: describe problems, show the receipt, ask for an exchange or refund, and use polite conditional forms.",
  status: "ready",
  sections: [
    {
      heading: "Defekte Ware reklamieren",
      blocks: [
        {
          type: "paragraph",
          text: "When something you bought is not in order, you reklamieren the item. Say clearly what is wrong with it and when you bought it. Bring the item and the receipt to the shop.",
        },
        {
          type: "table",
          caption: "Probleme mit der Ware",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["defekt", "defective", "Das Gerät ist defekt."],
            ["kaputt", "broken", "Der Reißverschluss ist kaputt."],
            ["der Kratzer", "scratch", "Die Jacke hat einen Kratzer."],
            ["der Fleck", "stain", "Auf dem Hemd ist ein Fleck."],
            ["der Reißverschluss", "zipper", "Der Reißverschluss funktioniert nicht."],
            ["funktionieren", "to work", "Das Gerät funktioniert nicht."],
            ["beschädigt", "damaged", "Die Lieferung ist beschädigt."],
          ],
        },
        {
          type: "example",
          de: "Die Jacke hat einen Fleck.",
          en: "The jacket has a stain.",
        },
        {
          type: "example",
          de: "Das Gerät funktioniert nicht.",
          en: "The device does not work.",
        },
        {
          type: "tip",
          text: "Describe the problem in one short sentence and show the item. A clear description makes it easier for the shop to help you.",
        },
      ],
    },
    {
      heading: "Kassenzettel, Rechnung und Garantie",
      blocks: [
        {
          type: "paragraph",
          text: "For a Reklamation you usually need the Kassenzettel or the Rechnung. The shop uses it as proof of purchase. The item should still be in its Verpackung if possible. For new devices there is often a Garantie of two years.",
        },
        {
          type: "table",
          caption: "Wichtige Wörter für die Reklamation",
          head: ["Deutsch", "Englisch", "Beispiel"],
          rows: [
            ["der Kassenzettel", "receipt", "Haben Sie den Kassenzettel noch?"],
            ["die Rechnung", "invoice, bill", "Ich habe die Rechnung nicht mehr."],
            ["die Garantie", "warranty", "Die Garantie gilt zwei Jahre."],
            ["die Verpackung", "packaging", "Die Ware ist noch in der Verpackung."],
            ["der Umtausch", "exchange", "Der Umtausch ist kostenlos."],
            ["die Rückerstattung", "refund", "Die Rückerstattung dauert drei Tage."],
            ["das Geschäft", "shop", "Ich gehe zurück ins Geschäft."],
          ],
        },
        {
          type: "example",
          de: "Haben Sie den Kassenzettel noch?",
          en: "Do you still have the receipt?",
        },
        {
          type: "example",
          de: "Ohne Rechnung kann der Umtausch schwierig werden.",
          en: "Without a receipt, an exchange can be difficult.",
        },
        {
          type: "tip",
          text: "Keep the receipt after you buy something. It is your proof of purchase if you need to return the item.",
        },
      ],
    },
    {
      heading: "Höflich reklamieren",
      blocks: [
        {
          type: "paragraph",
          text: "Stay calm and polite when you complain. Explain the problem, show the receipt, and ask for a clear solution: exchange, repair, or money back. A polite request with könnten or hätten gern gets better results than an angry complaint.",
        },
        {
          type: "table",
          caption: "Höfliche Sätze bei der Reklamation",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Entschuldigung, ich habe ein Problem mit diesem Gerät.", "Excuse me, I have a problem with this device."],
            ["Es funktioniert nicht richtig.", "It is not working properly."],
            ["Könnten Sie es bitte umtauschen?", "Could you please exchange it?"],
            ["Ich möchte die Jacke zurückgeben.", "I would like to return the jacket."],
            ["Ich hätte gern mein Geld zurück.", "I would like my money back."],
            ["Könnten Sie mir bitte helfen?", "Could you please help me?"],
          ],
        },
        {
          type: "example",
          de: "Entschuldigung, das Gerät funktioniert nicht. Könnten Sie es bitte umtauschen?",
          en: "Excuse me, the device is not working. Could you please exchange it?",
        },
        {
          type: "example",
          de: "Ich hätte gern mein Geld zurück.",
          en: "I would like my money back.",
        },
        {
          type: "tip",
          text: "Ich hätte gern ... is softer than Ich will. Ich will mein Geld zurück sounds demanding, while Ich hätte gern mein Geld zurück is polite.",
        },
      ],
    },
    {
      heading: "Bedingungen und höfliche Formen",
      blocks: [
        {
          type: "paragraph",
          text: "Use wenn clauses to describe the condition for an exchange or refund. In a wenn clause, the conjugated verb goes to the end. The main clause starts with its verb: Wenn Sie den Kassenzettel haben, können wir Ihnen helfen. Use the Konjunktiv II forms könnten, hätten, and würden for polite requests.",
        },
        {
          type: "table",
          caption: "Wenn-Sätze und höfliche Formen",
          head: ["Deutsch", "Englisch"],
          rows: [
            ["Wenn die Ware defekt ist, kann ich sie reklamieren.", "If the item is defective, I can complain about it."],
            ["Wenn Sie den Kassenzettel haben, können wir die Ware umtauschen.", "If you have the receipt, we can exchange the item."],
            ["Wenn das Gerät nicht funktioniert, möchte ich es umtauschen.", "If the device does not work, I would like to exchange it."],
            ["Könnten Sie die Ware bitte umtauschen?", "Could you please exchange the item?"],
            ["Ich hätte gern ein neues Gerät.", "I would like a new device."],
          ],
        },
        {
          type: "example",
          de: "Wenn die Ware defekt ist, reklamiere ich sie.",
          en: "If the item is defective, I complain about it.",
        },
        {
          type: "example",
          de: "Wenn ich den Kassenzettel habe, bekomme ich mein Geld zurück.",
          en: "If I have the receipt, I get my money back.",
        },
        {
          type: "tip",
          text: "A wenn clause has the verb at the end. If the wenn clause comes first, the main clause begins with the verb: Wenn die Ware defekt ist, reklamiere ich sie.",
        },
      ],
    },
    {
      heading: "Die häufigsten Fehler",
      blocks: [
        {
          type: "table",
          caption: "Fehler und die Lösung",
          head: ["Fehler", "Besser", "Warum"],
          rows: [
            [
              "Ich möchte zurückgeben die Jacke.",
              "Ich möchte die Jacke zurückgeben.",
              "The infinitive goes to the end of the sentence.",
            ],
            [
              "Ich möchte das Gerät um tauschen.",
              "Ich möchte das Gerät umtauschen.",
              "With a modal verb, the infinitive umtauschen stays together at the end.",
            ],
            [
              "Wenn ich habe den Kassenzettel, bekomme ich das Geld zurück.",
              "Wenn ich den Kassenzettel habe, bekomme ich das Geld zurück.",
              "In a wenn clause, the conjugated verb goes to the end.",
            ],
            [
              "Ich will mein Geld zurück!",
              "Ich hätte gern mein Geld zurück.",
              "hätte gern is the polite form for a request or wish.",
            ],
          ],
        },
      ],
    },
  ],
  vocab: [
    { id: "reklamieren", de: "reklamieren", en: "to complain about, to return defective goods", part: "verb", audio: true },
    { id: "umtauschen", de: "umtauschen", en: "to exchange", part: "verb", audio: true },
    { id: "zurueckgeben", de: "zurückgeben", en: "to return", part: "verb", audio: true },
    { id: "defekt", de: "defekt", en: "defective", part: "adjective", audio: true },
    { id: "kaputt", de: "kaputt", en: "broken", part: "adjective", audio: true },
    { id: "die-rechnung", de: "die Rechnung", en: "the invoice, the bill", part: "noun f.", plural: "die Rechnungen", audio: true },
    { id: "der-kassenzettel", de: "der Kassenzettel", en: "the receipt", part: "noun m.", plural: "die Kassenzettel", audio: true },
    { id: "die-garantie", de: "die Garantie", en: "the warranty", part: "noun f.", plural: "die Garantien", audio: true },
    { id: "die-verpackung", de: "die Verpackung", en: "the packaging", part: "noun f.", plural: "die Verpackungen", audio: true },
    { id: "das-geraet", de: "das Gerät", en: "the device", part: "noun n.", plural: "die Geräte", audio: true },
    { id: "der-kratzer", de: "der Kratzer", en: "the scratch", part: "noun m.", plural: "die Kratzer", audio: true },
    { id: "das-geschaeft", de: "das Geschäft", en: "the shop", part: "noun n.", plural: "die Geschäfte", audio: true },
  ],
  exercises: [
    mc(
      "rk01",
      "Übung 1: Höflich reklamieren",
      "Wählen Sie den höflichen Satz.",
      "Sie möchten eine defekte Jacke umtauschen. Was sagen Sie höflich?",
      ["Könnten Sie die Jacke bitte umtauschen?", "Tauschen Sie die Jacke um!", "Die Jacke ist kaputt, geben Sie mir Geld!"],
      0,
      "Könnten Sie ... bitte is a polite request. The other two sentences sound like orders.",
    ),
    mc(
      "rk02",
      "Übung 2: Wenn-Satz",
      "Wählen Sie die richtige Verbform.",
      "Wenn ich den Kassenzettel ___, bekomme ich das Geld zurück.",
      ["habe", "haben", "hat"],
      0,
      "In a wenn clause, the conjugated verb goes to the end. With ich, the form is habe: Wenn ich den Kassenzettel habe.",
    ),
    fill1(
      "rk03",
      "Übung 3: Umtauschen",
      "Ergänzen Sie das Verb.",
      "Das Gerät funktioniert nicht. Ich möchte es ___.",
      "umtauschen",
      "With möchte, the infinitive goes to the end. umtauschen stays together as one word.",
      "exchange",
      "The device does not work. I would like to exchange it.",
    ),
    fill1(
      "rk04",
      "Übung 4: Höfliche Bitte",
      "Ergänzen Sie die höfliche Verbform.",
      "Entschuldigung, ___ Sie mir bitte helfen? Das Gerät ist defekt.",
      "könnten",
      "Könnten Sie ... bitte is a polite request. Use the Konjunktiv II form könnten.",
      "höfliche Form von können",
      "Excuse me, could you please help me? The device is defective.",
    ),
    wo(
      "rk05",
      "Übung 5: Die Reklamation",
      "Bauen Sie den Satz.",
      ["Ich", "möchte", "das", "Gerät", "umtauschen."],
      "möchte is in position 2, and the infinitive umtauschen goes to the end.",
      "I would like to exchange the device.",
    ),
    {
      ...match(
        "rk06",
        "Übung 6: Wörter verbinden",
        "Verbinden Sie das deutsche Wort mit der englischen Bedeutung.",
        [
          ["der Kassenzettel", "the receipt"],
          ["die Garantie", "the warranty"],
          ["defekt", "defective"],
          ["umtauschen", "to exchange"],
        ],
      ),
      explain:
        "These are key words for a Reklamation. Bring the Kassenzettel and explain what is defekt.",
    },
    listen(
      "rk07",
      "Übung 7: Hören",
      "Hören Sie den Satz und wählen Sie die richtige Bedeutung.",
      "Entschuldigung, das Gerät funktioniert nicht. Könnten Sie es bitte umtauschen?",
      [
        "Excuse me, the device is not working. Could you please exchange it?",
        "Excuse me, the device is working. Could you please keep it?",
        "Excuse me, the device is too expensive. Could you give me a discount?",
      ],
      0,
      "funktioniert nicht means does not work, and umtauschen means to exchange.",
    ),
    cards(
      "rk08",
      "Übung 8: Reklamationen",
      "Sagen Sie den Satz laut, dann drehen Sie die Karte um.",
      [
        { front: "Die Jacke hat einen Kratzer.", back: "The jacket has a scratch." },
        { front: "Ich möchte das Gerät umtauschen.", back: "I would like to exchange the device." },
        { front: "Hätten Sie den Kassenzettel noch?", back: "Do you still have the receipt?" },
        { front: "Ich hätte gern mein Geld zurück.", back: "I would like my money back." },
      ],
    ),
  ],
};
