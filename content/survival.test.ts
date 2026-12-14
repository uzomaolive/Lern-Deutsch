import { describe, expect, it } from "vitest";
import { survivalCategories } from "./survival";

const EXPECTED_CATEGORIES = [
  { id: "supermarket", title: "At the supermarket", titleDe: "Im Supermarkt" },
  { id: "doctor", title: "At the doctor's office", titleDe: "Beim Arzt" },
  { id: "train-station", title: "At the train station", titleDe: "Am Bahnhof" },
  {
    id: "immigration-office",
    title: "At the immigration office",
    titleDe: "Bei der Ausländerbehörde",
  },
  { id: "work", title: "At work", titleDe: "Bei der Arbeit" },
  { id: "bank", title: "At the bank", titleDe: "Bei der Bank" },
  { id: "apartment", title: "Renting an apartment", titleDe: "Wohnung mieten" },
  { id: "appointments", title: "Making appointments", titleDe: "Termine machen" },
];

const REGISTERS = ["formal", "informal", "neutral"];
const DASHES = /[\u2013\u2014]/;
const FORMAL_ADDRESS = /\b(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)\b/;
const INFORMAL_ADDRESS =
  /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deins|euch|euer|eure|euren|eurem|eurer)\b/i;

function expectBilingualText(value: { de: string; en: string }, label: string) {
  expect(value.de.trim().length, `${label} de`).toBeGreaterThan(0);
  expect(value.en.trim().length, `${label} en`).toBeGreaterThan(0);
}

describe("survival phrase content", () => {
  it("defines exactly the eight expected categories with bilingual metadata", () => {
    expect(survivalCategories).toHaveLength(8);
    expect(
      survivalCategories.map((category) => ({
        id: category.id,
        title: category.title,
        titleDe: category.titleDe,
      })),
    ).toEqual(EXPECTED_CATEGORIES);

    const ids = survivalCategories.map((category) => category.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const category of survivalCategories) {
      expectBilingualText(category.intro, `${category.id} intro`);
      expect(category.tips.length, category.id).toBeGreaterThanOrEqual(1);
      expect(category.tips.length, category.id).toBeLessThanOrEqual(2);
      category.tips.forEach((tip, index) => {
        expectBilingualText(tip, `${category.id} tip ${index + 1}`);
      });
    }
  });

  it("gives every category 6 to 8 unique phrases with complete translations", () => {
    for (const category of survivalCategories) {
      expect(category.phrases.length, category.id).toBeGreaterThanOrEqual(6);
      expect(category.phrases.length, category.id).toBeLessThanOrEqual(8);

      const seen = new Set<string>();
      for (const phrase of category.phrases) {
        expectBilingualText(phrase, `${category.id} phrase`);
        expect(REGISTERS, `${category.id}: ${phrase.de}`).toContain(phrase.register);
        if (phrase.note) {
          expectBilingualText(phrase.note, `${category.id} phrase note`);
        }
        const key = phrase.de.trim().toLowerCase();
        expect(seen.has(key), `${category.id} duplicate phrase: ${phrase.de}`).toBe(false);
        seen.add(key);
      }
    }
  });

  it("gives every category a dialogue of 8 to 12 lines between two speakers", () => {
    for (const category of survivalCategories) {
      expect(category.dialogue.length, category.id).toBeGreaterThanOrEqual(8);
      expect(category.dialogue.length, category.id).toBeLessThanOrEqual(12);

      const speakers = new Set(category.dialogue.map((line) => line.speaker));
      expect(speakers.size, category.id).toBe(2);

      for (const line of category.dialogue) {
        expect(line.speaker.trim().length, category.id).toBeGreaterThan(0);
        expect(line.role.trim().length, category.id).toBeGreaterThan(0);
        expectBilingualText(line, `${category.id} dialogue line`);
        expect(REGISTERS, `${category.id}: ${line.de}`).toContain(line.register);
        if (line.note) {
          expectBilingualText(line.note, `${category.id} dialogue note`);
        }
      }
    }
  });

  it("keeps formal and informal register consistent across phrases and dialogue", () => {
    for (const category of survivalCategories) {
      expect(["formal", "informal"], category.id).toContain(category.dialogueRegister);

      const dialogueHasRegisterLine = category.dialogue.some(
        (line) => line.register === category.dialogueRegister,
      );
      expect(dialogueHasRegisterLine, category.id).toBe(true);

      for (const phrase of category.phrases) {
        if (category.dialogueRegister === "formal") {
          expect(phrase.register, `${category.id}: ${phrase.de}`).not.toBe("informal");
        } else {
          expect(phrase.register, `${category.id}: ${phrase.de}`).not.toBe("formal");
        }
      }

      for (const line of category.dialogue) {
        if (category.dialogueRegister === "formal") {
          expect(line.register, `${category.id}: ${line.de}`).not.toBe("informal");
        } else {
          expect(line.register, `${category.id}: ${line.de}`).not.toBe("formal");
        }
      }

      if (category.dialogueRegister === "formal") {
        expect(
          category.phrases.some((phrase) => phrase.register === "formal"),
          `${category.id} formal phrase`,
        ).toBe(true);
        expect(
          category.dialogue.some((line) => FORMAL_ADDRESS.test(line.de)),
          `${category.id} formal dialogue address`,
        ).toBe(true);

        for (const phrase of category.phrases) {
          expect(INFORMAL_ADDRESS.test(phrase.de), `${category.id}: ${phrase.de}`).toBe(false);
          if (FORMAL_ADDRESS.test(phrase.de)) {
            expect(phrase.register, `${category.id}: ${phrase.de}`).toBe("formal");
          }
        }
        for (const line of category.dialogue) {
          expect(INFORMAL_ADDRESS.test(line.de), `${category.id}: ${line.de}`).toBe(false);
          if (FORMAL_ADDRESS.test(line.de)) {
            expect(line.register, `${category.id}: ${line.de}`).toBe("formal");
          }
        }
      } else {
        expect(
          category.phrases.some((phrase) => phrase.register === "informal"),
          `${category.id} informal phrase`,
        ).toBe(true);
        expect(
          category.dialogue.some((line) => INFORMAL_ADDRESS.test(line.de)),
          `${category.id} informal dialogue address`,
        ).toBe(true);

        for (const phrase of category.phrases) {
          expect(FORMAL_ADDRESS.test(phrase.de), `${category.id}: ${phrase.de}`).toBe(false);
          if (INFORMAL_ADDRESS.test(phrase.de)) {
            expect(phrase.register, `${category.id}: ${phrase.de}`).toBe("informal");
          }
        }
        for (const line of category.dialogue) {
          expect(FORMAL_ADDRESS.test(line.de), `${category.id}: ${line.de}`).toBe(false);
          if (INFORMAL_ADDRESS.test(line.de)) {
            expect(line.register, `${category.id}: ${line.de}`).toBe("informal");
          }
        }
      }
    }
  });

  it("includes both formal and informal categories", () => {
    const modes = new Set(survivalCategories.map((category) => category.dialogueRegister));
    expect(modes.has("formal")).toBe(true);
    expect(modes.has("informal")).toBe(true);
  });

  it("contains no em dashes or en dashes in the JSON content", () => {
    const serialized = JSON.stringify(survivalCategories);
    expect(serialized).not.toMatch(DASHES);
  });
});
