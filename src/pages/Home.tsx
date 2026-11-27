import { Link } from "react-router-dom";
import { bookShort, books, knowledgeDocs, questions } from "../data/catalog";
import { isMistake, knowledgeStats, recentMistakes } from "../lib/mistakes";
import { tracks } from "../lib/syllabus-data";
import { MathText } from "../components/MathText";
import { formatWhen } from "../lib/text";
import { useUser } from "../lib/user";
import { EmptyNote, useTitle } from "../components/Ui";
import { BauhausComposition, ClockIcon } from "../components/Icons";
import { HomeSearch } from "../components/HomeSearch";

export function Home() {
  useTitle("首页");
  const { data, due } = useUser();
  const mistakes = questions.filter((question) => isMistake(question, data));
  const todo = mistakes.filter((question) => !data.mastered[question.id]);
  const practiced = questions.filter((question) => data.practice[question.id] === "会了").length;
  const recent = recentMistakes(questions, data);
  const stats = knowledgeStats(questions, data, knowledgeDocs).filter((item) => item.total > 0);
  const topStats = stats.slice(0, 8);
  const greeting = todo.length === 0
    ? "错题已清零，可去讲次页再练几道变式。"
    : `当前还有 ${todo.length} 道待复习错题。`;

  return (
    <div className="page" data-page="home">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">● ▲ ■ BAUHAUS MATHEMATIK · 四年级奥数</p>
          <h1>你好，Jojo</h1>
          <p className="lede">{greeting}</p>
        </div>
        <div className="hero-mural" aria-hidden="true">
          <BauhausComposition />
        </div>
      </header>

      <HomeSearch />

      <section className="stats" aria-label="学习概况">
        <Link to="/questions" className="stat">
          <span className="stat-index"><span>№ 01</span><span>●</span></span>
          <strong>{questions.length}</strong>
          <span>题库</span>
        </Link>
        <Link to="/mistakes" className={todo.length ? "stat attention" : "stat"}>
          <span className="stat-index"><span>№ 02</span><span>▲</span></span>
          <strong>{todo.length}</strong>
          <span>待复习</span>
        </Link>
        <Link to="/knowledge" className="stat">
          <span className="stat-index"><span>№ 03</span><span>■</span></span>
          <strong>{knowledgeDocs.length}</strong>
          <span>知识点</span>
        </Link>
        <Link to="/practice" className="stat good">
          <span className="stat-index"><span>№ 04</span><span>◆</span></span>
          <strong>{practiced}</strong>
          <span>会了</span>
        </Link>
      </section>

      <section className="jump" aria-label="快捷入口">
        <Link to="/practice" className="btn">开始练习</Link>
        <Link to="/lectures/gs-autumn-4-l01" className="btn secondary">第 1 讲</Link>
        <Link to="/lectures/gs-autumn-4-l02" className="btn secondary">第 2 讲</Link>
        <Link to="/mistakes/print" className="btn secondary">打印错题</Link>
      </section>

      {due.length > 0 ? (
        <Link to="/review" className="callout">
          <ClockIcon />
          <span>今天有 {due.length} 道到了复习时间</span>
        </Link>
      ) : null}

      {data.practiceLog.length > 0 ? (
        <section className="panel">
          <h2>最近练习</h2>
          <ul className="plain-list">
            {[...data.practiceLog].reverse().slice(0, 4).map((entry) => {
              const item = questions.find((question) => question.id === entry.questionId);
              return (
                <li key={entry.id}>
                  <Link to={item ? `/questions/${entry.questionId}` : "/practice"}>
                    <strong>{entry.outcome}</strong>
                    <span>{item ? `${bookShort(item.book)} · ${item.lesson}` : entry.questionId} · {formatWhen(entry.at)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="split">
        <div className="panel">
          <h2>待复习错题</h2>
          {recent.length === 0 ? <EmptyNote>暂无错题，练习时点「不会」会自动收录。</EmptyNote> : (
            <ul className="plain-list">
              {recent.map((question) => (
                <li key={question.id}>
                  <Link to={`/questions/${question.id}`}>
                    <strong>{bookShort(question.book)} · {question.lesson}</strong>
                    <MathText flow="stem">{question.stem}</MathText>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="panel">
          <div className="search-group-head" style={{ marginBottom: "10px" }}>
            <h2 style={{ margin: 0 }}>重点知识点</h2>
            <Link to="/knowledge">全部 {knowledgeDocs.length} 个 →</Link>
          </div>
          <ul className="kp-bars">
            {topStats.map((item) => (
              <li key={item.id}>
                <div className="kp-bar-label">
                  <Link to={`/knowledge/${item.id}`}>{item.title}</Link>
                  <span>{item.unmastered > 0 ? `${item.unmastered} 错` : "已稳"} / {item.total} 题</span>
                </div>
                <div className="bar" aria-hidden="true">
                  <span style={{ width: item.total ? `${Math.max(item.unmastered > 0 ? 10 : 0, (item.unmastered / item.total) * 100)}%` : "0%" }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <h2>课程与书目</h2>
      <div className="book-grid">
        {tracks.filter((track) => track.lectures.some((l) => l.status === "已收录")).map((track, idx) => {
          const ready = track.lectures.filter((lecture) => lecture.status === "已收录");
          return (
            <Link key={track.id} to="/lectures" className={`book-card tone-cat-${idx % 4}`}>
              <span className="pill tone-amber">{track.publisher}</span>
              <h3>{track.title}</h3>
              <p>{ready.map((lecture) => lecture.title).join("、")}</p>
            </Link>
          );
        })}
        {books.map((book) => {
          const own = questions.filter((question) => question.book === book.id);
          return (
            <Link
              key={book.id}
              to={`/questions?book=${book.id}`}
              className={`book-card tone-${book.id.endsWith("-dp") ? "daily" : book.id.endsWith("-hw") ? "hw" : "book"}`}
            >
              <span className="pill">{bookShort(book.id)}</span>
              <h3>{book.title}</h3>
              <p>{own.length} 道 · {book.grade} 年级{book.term}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
