import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { questionFiles } from "./catalog-files";
import { parseFrontmatter, parseIdList, parseRelated } from "../src/lib/frontmatter";
import { searchHome, searchKnowledge, searchQuestions } from "../src/lib/search";
import type { KnowledgeDoc, KnowledgeIndexEntry, Question } from "../src/types";

const questions: Question[] = questionFiles().flatMap(
  (file) => JSON.parse(readFileSync(file, "utf8")) as Question[],
);

const knowledgeIndex = JSON.parse(
  readFileSync("data/knowledge/index.json", "utf8"),
) as KnowledgeIndexEntry[];

const docs: KnowledgeDoc[] = knowledgeIndex.map((entry) => {
  const parsed = parseFrontmatter(readFileSync(`data/knowledge/${entry.id}.md`, "utf8"));
  return {
    id: entry.id,
    title: parsed.data.title || entry.title,
    category: parsed.data.category || entry.category,
    related: parseRelated(parsed.data.related),
    prerequisites: parseIdList(parsed.data.prerequisites, "prerequisites"),
    body: parsed.body,
  };
});

describe("首页搜索（题目与知识点）", () => {
  it("空查询返回空列表", () => {
    const empty = searchHome(questions, docs, "   ");
    assert.equal(empty.knowledge.length, 0);
    assert.equal(empty.questions.length, 0);
  });

  it("可以按标题或内容检索知识点", () => {
    const byTitle = searchKnowledge(docs, "平方差");
    assert.ok(byTitle.some((doc) => doc.id === "arith-diff-of-squares"));
    const byCategory = searchKnowledge(docs, "计数");
    assert.ok(byCategory.length > 0);
    assert.ok(byCategory.every((doc) => doc.category === "计数" || doc.body.includes("计数")));
  });

  it("可以按题号、题干、标签或关联知识点标题检索题目", () => {
    const byId = searchQuestions(questions, "gs4a-01-012");
    assert.equal(byId[0]?.id, "gs4a-01-012");

    const result = searchHome(questions, docs, "平方差");
    assert.ok(result.knowledge.some((doc) => doc.id === "arith-diff-of-squares"));
    assert.ok(result.questions.length > 0);
    assert.ok(result.questions.some((q) => q.knowledge_points.includes("arith-diff-of-squares")));
  });

  it("支持空格分隔的多关键词检索", () => {
    const result = searchHome(questions, docs, "gs4a 平方差");
    assert.ok(result.questions.length > 0);
    assert.ok(result.questions.every((q) => q.book.includes("gs4a")));
  });

  it("原有 25 个知识点均具备可检索的后续拓展延伸", () => {
    const original25 = knowledgeIndex.slice(0, 25).map((entry) => entry.id);
    for (const id of original25) {
      const extensions = docs.filter((doc) => doc.prerequisites.includes(id));
      assert.ok(extensions.length > 0, `知识点 ${id} 缺少拓展延伸`);
    }
    const found = searchKnowledge(docs, "捆绑法");
    assert.ok(found.some((doc) => doc.id === "count-bundling-insertion"));
  });
});
