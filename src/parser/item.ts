// Minimal PoE2 item-text parser (header block only).
// Enough to price uniques, currency and bases by name. The full mod parser
// from Exiled Exchange 2 (renderer/src/parser) is the planned replacement.

export type Rarity = "Normal" | "Magic" | "Rare" | "Unique" | "Currency" | "Gem" | string;

export interface ParsedItem {
  itemClass: string;
  rarity: Rarity;
  /** Unique / rare name, or the full name for currency and normal items. */
  name: string;
  /** Base type when the item has a separate name line (uniques, rares). */
  baseType?: string;
  itemLevel?: number;
  stackSize?: number;
  corrupted: boolean;
  unidentified: boolean;
  raw: string;
}

const SEPARATOR = "--------";

export function parseItem(raw: string): ParsedItem | null {
  const text = raw.replace(/\r\n/g, "\n").trim();
  const sections = text.split(`\n${SEPARATOR}\n`).map((s) => s.split("\n"));
  const header = sections[0];
  if (!header?.[0]?.startsWith("Item Class: ")) return null;

  const itemClass = header[0].slice("Item Class: ".length);
  const rarityLine = header.find((l) => l.startsWith("Rarity: "));
  const rarity = rarityLine?.slice("Rarity: ".length) ?? "Normal";
  const nameLines = header.filter(
    (l) => !l.startsWith("Item Class: ") && !l.startsWith("Rarity: "),
  );

  const lines = sections.flat();
  const num = (prefix: string) => {
    const line = lines.find((l) => l.startsWith(prefix));
    return line ? parseInt(line.slice(prefix.length).replace(/[^\d]/g, ""), 10) : undefined;
  };
  const stackLine = lines.find((l) => l.startsWith("Stack Size: "));

  return {
    itemClass,
    rarity,
    name: nameLines[0] ?? "",
    baseType: nameLines.length > 1 ? nameLines[1] : undefined,
    itemLevel: num("Item Level: "),
    stackSize: stackLine
      ? parseInt(stackLine.slice("Stack Size: ".length).split("/")[0].replace(/[^\d]/g, ""), 10)
      : undefined,
    corrupted: lines.includes("Corrupted"),
    unidentified: lines.includes("Unidentified"),
    raw: text,
  };
}
