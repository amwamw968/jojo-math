import { useState } from "react";
import { Link } from "react-router-dom";
import { EmptyNote, useTitle } from "../components/Ui";
import { knowledgeDocs, questions } from "../data/catalog";
import { CATEGORIES } from "../lib/constants";

function isExtension(title: string): boolean {
  return title.includes("（拓展）");
}

export function KnowledgeList() {
  useTitle("知识点");
  const [tier, setTier] = useState<"all" | "core" | "ext">("all");
  const coreCount = knowledgeDocs.filter((doc) => !isExtension(doc.title)).length;
  const extCount = knowledgeDocs.length - coreCount;

  const filtered = knowledgeDocs.filter((doc) => {
    if (tier === "core") return !isExtension(doc.title);
    if (tier === "ext") return isExtension(doc.title);
    return true;
  });

  const groups = CATEGORIES.map((category) => ({
    category,
    docs: filtered.filter((doc) => doc.category === category),
  })).filter((group) => group.docs.length > 0);

  return (
    <div className="page" data-page="knowledge-list">
      <header className="page-head">
        <p className="eyebrow">MODUL 06 · KNOWLEDGE SYSTEM</p>
        <h1>知识点</h1>
        <p className="lede">共 {knowledgeDocs.length} 篇（基础核心 {coreCount} · 拓展延伸 {extCount}），含先修依赖与延伸路径。</p>
      </header>

      <div className="chips" role="group" aria-label="知识点层级">
        <button type="button" className={tier === "all" ? "chip on" : "chip"} aria-pressed={tier === "all"} onClick={() => setTier("all")}>
          全部 ({knowledgeDocs.length})
        </button>
        <button type="button" className={tier === "core" ? "chip on" : "chip"} aria-pressed={tier === "core"} onClick={() => setTier("core")}>
          基础核心 ({coreCount})
        </button>
        <button type="button" className={tier === "ext" ? "chip on" : "chip"} aria-pressed={tier === "ext"} onClick={() => setTier("ext")}>
          拓展延伸 ({extCount})
        </button>
      </div>

      {groups.length === 0 ? <EmptyNote>当前筛选下没有知识点。</EmptyNote> : groups.map((group, groupIdx) => (
        <section key={group.category}>
          <h2>{group.category}</h2>
          <div className="book-grid">
            {group.docs.map((doc) => {
              const count = questions.filter((question) => question.knowledge_points.includes(doc.id)).length;
              const ext = isExtension(doc.title);
              const nextCount = knowledgeDocs.filter((item) => item.prerequisites.includes(doc.id)).length;
              return (
                <Link key={doc.id} to={`/knowledge/${doc.id}`} className={`book-card tone-cat-${groupIdx % 4}`}>
                  <div className="row-actions">
                    <span className={ext ? "pill tone-orange" : "pill tone-sky"}>{ext ? "★ 拓展" : "● 核心"}</span>
                    <span className="page-no">{doc.id}</span>
                  </div>
                  <h3>{doc.title}</h3>
                  <p>
                    {count > 0 ? `${count} 道例练题` : "拓展延伸专题"}
                    {nextCount > 0 ? ` · ${nextCount} 项后续拓展` : ""}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
