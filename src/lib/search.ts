import { modules } from "@/data/modules";
import { glossary } from "@/data/glossary";

export interface SearchResult {
  type: "Module" | "Bước quy trình" | "Thuật ngữ";
  title: string;
  snippet: string;
  to: string;
  params?: Record<string, string>;
}

// Vietnamese diacritic-insensitive normalization.
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

export function search(query: string): SearchResult[] {
  const q = normalize(query);
  if (!q) return [];
  const results: SearchResult[] = [];

  for (const m of modules) {
    if (normalize(m.title + " " + m.summary).includes(q)) {
      results.push({
        type: "Module",
        title: m.title,
        snippet: m.summary,
        to: "/module/$moduleId",
        params: { moduleId: m.id },
      });
    }
    for (const sec of m.sections) {
      for (const step of sec.steps) {
        const haystack = normalize(
          [step.title, step.purpose ?? "", (step.actions ?? []).join(" ")].join(" "),
        );
        if (haystack.includes(q)) {
          results.push({
            type: "Bước quy trình",
            title: step.title,
            snippet: step.purpose ?? m.title,
            to: "/module/$moduleId",
            params: { moduleId: m.id },
          });
        }
      }
    }
  }

  for (const g of glossary) {
    if (normalize(g.term + " " + g.definition).includes(q)) {
      results.push({
        type: "Thuật ngữ",
        title: g.term,
        snippet: g.definition,
        to: "/glossary",
      });
    }
  }

  return results.slice(0, 40);
}

export function highlight(text: string, query: string): { text: string; hit: boolean }[] {
  const q = normalize(query);
  if (!q) return [{ text, hit: false }];
  const parts: { text: string; hit: boolean }[] = [];
  const normText = normalize(text);
  let i = 0;
  while (i < text.length) {
    const idx = normText.indexOf(q, i);
    if (idx === -1) {
      parts.push({ text: text.slice(i), hit: false });
      break;
    }
    if (idx > i) parts.push({ text: text.slice(i, idx), hit: false });
    parts.push({ text: text.slice(idx, idx + q.length), hit: true });
    i = idx + q.length;
  }
  return parts;
}
