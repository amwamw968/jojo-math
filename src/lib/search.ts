import { stemPlain } from "./plain-text";
import type { KnowledgeDoc, Question } from "../types";

export type SearchScope = "all" | "questions" | "knowledge";

export interface HomeSearchResult {
  knowledge: KnowledgeDoc[];
  questions: Question[];
}

function tokenize(query: string): string[] {
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

function matchesAll(haystack: string, tokens: string[]): boolean {
  return tokens.every((token) => haystack.includes(token));
}

function knowledgeHaystack(doc: KnowledgeDoc): string {
  return [doc.id, doc.title, doc.category, doc.body, stemPlain(doc.body)].join("\n").toLowerCase();
}

function questionHaystack(
  question: Question,
  knowledgeTitles: ReadonlyMap<string, string>,
  bookName?: string,
): string {
  const kpText = question.knowledge_points
    .map((id) => `${id} ${knowledgeTitles.get(id) ?? ""}`)
    .join(" ");
  return [
    question.id,
    question.book,
    bookName ?? "",
    question.type,
    question.stem,
    stemPlain(question.stem),
    question.lesson,
    question.chapter_title,
    question.tags.join(" "),
    question.answer,
    stemPlain(question.answer),
    kpText,
  ]
    .join("\n")
    .toLowerCase();
}

export function searchKnowledge(docs: KnowledgeDoc[], query: string): KnowledgeDoc[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const scored: { doc: KnowledgeDoc; score: number }[] = [];
  for (const doc of docs) {
    const titleLower = `${doc.title} ${doc.category} ${doc.id}`.toLowerCase();
    const full = knowledgeHaystack(doc);
    if (!matchesAll(full, tokens)) continue;
    const score = matchesAll(titleLower, tokens) ? 2 : 1;
    scored.push({ doc, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.doc);
}

export function searchQuestions(
  questions: Question[],
  query: string,
  knowledgeTitles: ReadonlyMap<string, string> = new Map(),
  bookNames: ReadonlyMap<string, string> = new Map(),
): Question[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const raw = query.trim().toLowerCase();
  const scored: { question: Question; score: number }[] = [];
  for (const question of questions) {
    const full = questionHaystack(question, knowledgeTitles, bookNames.get(question.book));
    if (!matchesAll(full, tokens)) continue;
    let score = 1;
    if (question.id.toLowerCase().includes(raw)) score += 3;
    if (question.lesson.toLowerCase().includes(raw) || question.tags.some((t) => t.toLowerCase().includes(raw))) {
      score += 2;
    }
    scored.push({ question, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.question);
}

export function searchHome(
  questions: Question[],
  docs: KnowledgeDoc[],
  query: string,
  bookNames: ReadonlyMap<string, string> = new Map(),
): HomeSearchResult {
  const knowledgeTitles = new Map(docs.map((doc) => [doc.id, doc.title]));
  return {
    knowledge: searchKnowledge(docs, query),
    questions: searchQuestions(questions, query, knowledgeTitles, bookNames),
  };
}
