import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { bookShort, books, knowledgeById, knowledgeDocs, questions } from "../data/catalog";
import { searchHome, type SearchScope } from "../lib/search";
import { SearchIcon } from "./Icons";
import { MathText } from "./MathText";
import { EmptyNote, TypePill } from "./Ui";

const SUGGESTIONS = ["平方差", "山峰", "幂运算", "排列", "抽屉", "同题"];
const MAX_QUESTIONS_PREVIEW = 8;
const MAX_KNOWLEDGE_PREVIEW = 8;

export function HomeSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const bookNames = useMemo(
    () => new Map(books.map((book) => [book.id, `${book.title} ${bookShort(book.id)}`])),
    [],
  );

  const trimmed = query.trim();
  const results = useMemo(
    () => (trimmed ? searchHome(questions, knowledgeDocs, trimmed, bookNames) : { knowledge: [], questions: [] }),
    [trimmed, bookNames],
  );

  const visibleKnowledge = scope === "questions" ? [] : results.knowledge;
  const visibleQuestions = scope === "knowledge" ? [] : results.questions;
  const totalCount = results.knowledge.length + results.questions.length;
  const shownCount = visibleKnowledge.length + visibleQuestions.length;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!trimmed) return;
    if (scope === "knowledge" && results.knowledge.length > 0) {
      navigate(`/knowledge/${results.knowledge[0].id}`);
      return;
    }
    if (results.questions.length > 0) {
      navigate(`/questions?q=${encodeURIComponent(trimmed)}`);
      return;
    }
    if (results.knowledge.length > 0) {
      navigate(`/knowledge/${results.knowledge[0].id}`);
    }
  }

  return (
    <section className="home-search" aria-label="站内检索" data-section="home-search">
      <div className="home-search-head">
        <span className="sheet-label">SEARCH · 题目 / 知识点检索</span>
        <div className="chips" role="group" aria-label="搜索范围">
          <button
            type="button"
            className={scope === "all" ? "chip on" : "chip"}
            aria-pressed={scope === "all"}
            onClick={() => setScope("all")}
          >
            全部{trimmed ? ` (${totalCount})` : ""}
          </button>
          <button
            type="button"
            className={scope === "questions" ? "chip on" : "chip"}
            aria-pressed={scope === "questions"}
            onClick={() => setScope("questions")}
          >
            题目{trimmed ? ` (${results.questions.length})` : ""}
          </button>
          <button
            type="button"
            className={scope === "knowledge" ? "chip on" : "chip"}
            aria-pressed={scope === "knowledge"}
            onClick={() => setScope("knowledge")}
          >
            知识点{trimmed ? ` (${results.knowledge.length})` : ""}
          </button>
        </div>
      </div>

      <form className="home-search-form" role="search" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="home-search-input">搜索题目或知识点</label>
        <div className="home-search-input-wrap">
          <span className="home-search-icon" aria-hidden="true">
            <SearchIcon />
          </span>
          <input
            id="home-search-input"
            type="search"
            className="search home-search-input"
            placeholder="输入题干、题号、标签或知识点，例如 平方差、幂运算、gs4a-01-012"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowAllQuestions(false);
            }}
            autoComplete="off"
          />
        </div>
        {trimmed ? (
          <button
            type="button"
            className="btn secondary"
            onClick={() => setQuery("")}
          >
            清空
          </button>
        ) : null}
        <button type="submit" className="btn" disabled={!trimmed}>
          搜索
        </button>
      </form>

      {!trimmed ? (
        <div className="home-search-hints" aria-label="热门关键词">
          <span className="muted">试试搜：</span>
          {SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              className="tag quiet home-search-hint-btn"
              onClick={() => setQuery(term)}
            >
              {term}
            </button>
          ))}
        </div>
      ) : (
        <div className="home-search-results" aria-live="polite" data-panel="home-search-results">
          {shownCount === 0 ? (
            <EmptyNote>没有找到与「{trimmed}」相关的题目或知识点，换个关键词或切换搜索范围试试。</EmptyNote>
          ) : (
            <>
              {visibleKnowledge.length > 0 ? (
                <div className="search-group">
                  <div className="search-group-head">
                    <h3>知识点（{visibleKnowledge.length}）</h3>
                    {visibleKnowledge.length > MAX_KNOWLEDGE_PREVIEW ? (
                      <Link to="/knowledge">查看全部知识点 →</Link>
                    ) : null}
                  </div>
                  <ul className="search-kp-grid">
                    {visibleKnowledge.slice(0, MAX_KNOWLEDGE_PREVIEW).map((doc) => (
                      <li key={doc.id}>
                        <Link to={`/knowledge/${doc.id}`} className="search-kp-item">
                          <span className="pill tone-amber">{doc.category}</span>
                          <strong>{doc.title}</strong>
                          <span className="page-no">{doc.id}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {visibleQuestions.length > 0 ? (
                <div className="search-group">
                  <div className="search-group-head">
                    <h3>题目（{visibleQuestions.length}）</h3>
                    <Link to={`/questions?q=${encodeURIComponent(trimmed)}`}>
                      在题库中查看全部 {visibleQuestions.length} 道 →
                    </Link>
                  </div>
                  <ul className="plain-list search-q-list">
                    {(showAllQuestions ? visibleQuestions : visibleQuestions.slice(0, MAX_QUESTIONS_PREVIEW)).map((question) => (
                      <li key={question.id}>
                        <Link to={`/questions/${question.id}`}>
                          <span className="row-actions">
                            <TypePill type={question.type} />
                            <strong>{bookShort(question.book)} · {question.lesson || question.chapter_title}</strong>
                            <span className="page-no">第 {question.page} 页 · {question.id}</span>
                          </span>
                          <MathText className="card-math" flow="stem">{question.stem}</MathText>
                          {question.knowledge_points.length > 0 ? (
                            <span className="row-actions">
                              {question.knowledge_points.slice(0, 3).map((kp) => (
                                <span key={kp} className="tag quiet">
                                  {knowledgeById.get(kp)?.title ?? kp}
                                </span>
                              ))}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {visibleQuestions.length > MAX_QUESTIONS_PREVIEW ? (
                    <div className="row-actions" style={{ marginTop: "10px" }}>
                      <button
                        type="button"
                        className="btn secondary tiny"
                        onClick={() => setShowAllQuestions((current) => !current)}
                      >
                        {showAllQuestions ? "收起部分题目" : `展开全部 ${visibleQuestions.length} 道匹配题目`}
                      </button>
                      <Link to={`/questions?q=${encodeURIComponent(trimmed)}`} className="btn secondary tiny">
                        去题库筛选 →
                      </Link>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </>
          )}
        </div>
      )}
    </section>
  );
}
