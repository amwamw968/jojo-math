import { Link, useParams } from "react-router-dom";
import { MathText } from "../components/MathText";
import { NoteEditor } from "../components/NoteEditor";
import { Reveal } from "../components/Reveal";
import { SameProblems } from "../components/SameProblems";
import { EmptyNote, Pips, StatusPill, TypePill, useTitle } from "../components/Ui";
import { bookById, bookShort, knowledgeById, questionById, questions } from "../data/catalog";
import { isWorkbookMistake, mistakeReasons, workbookNote } from "../lib/mistakes";
import { lectureOfQuestion } from "../lib/lectures";
import { figureUrl, formatWhen } from "../lib/text";
import { useUser } from "../lib/user";

export function QuestionDetail() {
  const { id = "" } = useParams();
  const question = questionById.get(id);
  useTitle(question ? bookShort(question.book) : "题目");
  const { data, schedule, storage, setPractice, addManual, removeFromMistakes, setMastered } = useUser();
  if (!question) {
    return (
      <div className="page narrow" data-page="question">
        <header className="page-head">
          <p className="eyebrow">404 · QUESTION</p>
          <h1>题库里没有这道题</h1>
          <p className="lede">它可能还没录入。</p>
        </header>
        <Link className="btn" to="/questions">回题库</Link>
      </div>
    );
  }
  const book = bookById.get(question.book);
  const siblings = questions.filter((item) => item.book === question.book && item.chapter === question.chapter);
  const index = siblings.findIndex((item) => item.id === question.id);
  const prev = index > 0 ? siblings[index - 1] : undefined;
  const next = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : undefined;
  const reasons = mistakeReasons(question, data);
  const lecture = lectureOfQuestion(question);
  const mark = data.practice[question.id];
  const scheduled = schedule.find((item) => item.questionId === question.id);

  return (
    <div className="page narrow" data-page="question">
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/questions">题库</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/questions?book=${question.book}`}>{bookShort(question.book)}</Link>
        <span aria-hidden="true">/</span>
        <span>{question.chapter} {question.chapter_title}</span>
      </nav>
      <article className="article">
        <div className="q-card-top" style={{ margin: "-20px -20px 16px" }}>
          <TypePill type={question.type} />
          <Pips value={question.difficulty} />
          <span className="page-no">第 {question.page} 页</span>
          <span className="q-id">{question.id}</span>
        </div>
        <h1>{question.lesson || question.chapter_title}</h1>
        {book ? <p className="muted">{book.title}</p> : null}
        {question.tags.some((tag) => tag !== question.type) ? (
          <div className="q-card-tags" style={{ padding: 0, margin: "10px 0" }}>
            {question.tags.filter((tag) => tag !== question.type).map((tag) => (
              <span key={tag} className={tag.startsWith("同题:") ? "tag same" : "tag"}>
                {tag.startsWith("同题:") ? "同题" : tag}
              </span>
            ))}
          </div>
        ) : null}
        <section className="stem-block" aria-label="题干">
          <h2 className="sheet-label">题干</h2>
          <MathText flow="stem">{question.stem}</MathText>
        </section>
        {question.figure ? (
          <figure className="figure">
            <img src={figureUrl(question.figure)} alt={`${question.id} 的配图`} />
            <figcaption>题目配图</figcaption>
          </figure>
        ) : null}
        <Reveal kicker="答案" closedLabel="点一点，看答案" openLabel="收起答案" text={question.answer} empty="还没有答案" />
        <Reveal kicker="解析" closedLabel="点一点，看解析" openLabel="收起解析" text={question.solution} empty="还没有解析" />
        <div className="choice-row" style={{ marginTop: "16px" }}>
          <button type="button" className={mark === "会了" ? "choice good on" : "choice good"} aria-pressed={mark === "会了"} disabled={storage.practiceBlocked} onClick={() => setPractice(question.id, "会了")}>会了</button>
          <button type="button" className={mark === "不会" ? "choice bad on" : "choice bad"} aria-pressed={mark === "不会"} disabled={storage.practiceBlocked} onClick={() => setPractice(question.id, "不会")}>不会</button>
        </div>
        <div className="row-actions" style={{ marginTop: "12px" }}>
          <Link className="btn secondary" to={`/practice?ids=${question.id}`}>再练这题</Link>
          <Link className="btn secondary" to={`/review?id=${question.id}`}>间隔复习评分</Link>
        </div>
        {scheduled ? <p className="muted">间隔复习下次到期 {formatWhen(scheduled.due)}。这不改变作业本状态。</p> : null}
        <div className="q-card-tags" style={{ padding: 0, marginTop: "14px" }}>
          {question.knowledge_points.map((kp) => (
            <Link key={kp} className="tag quiet" to={`/knowledge/${kp}`}>{knowledgeById.get(kp)?.title ?? kp}</Link>
          ))}
        </div>
        {lecture?.title ? (
          <p className="muted">这一讲：<Link to={`/lectures/${lecture.id}`}>{lecture.number ? `第 ${lecture.number} 讲 ` : ""}{lecture.title}</Link></p>
        ) : null}
        <SameProblems question={question} />
        {question.jojo ? (
          <section className="workbook">
            <h2>作业本</h2>
            <p><StatusPill status={question.jojo.status} /></p>
            {question.jojo.answer ? <p>当时写下：<MathText className="inline">{question.jojo.answer}</MathText></p> : null}
            {workbookNote(question) ? <p>批注：<MathText className="inline">{workbookNote(question)}</MathText></p> : null}
          </section>
        ) : <EmptyNote>作业本上没有这道题的作答记录。</EmptyNote>}
        {reasons.length === 0 ? (
          <div style={{ marginTop: "14px" }}>
            <button type="button" className="btn secondary" onClick={() => addManual(question.id)}>加入错题集</button>
          </div>
        ) : (
          <div className="mistake-actions">
            <p style={{ margin: 0, fontWeight: 750 }}>已在错题集：{reasons.join("、")}。</p>
            <div className="row-actions">
              {!isWorkbookMistake(question) ? (
                <button type="button" className="btn secondary" onClick={() => removeFromMistakes(question.id)}>移出错题集</button>
              ) : null}
              <button type="button" className={data.mastered[question.id] ? "btn" : "btn secondary"} aria-pressed={Boolean(data.mastered[question.id])} onClick={() => setMastered(question.id, !data.mastered[question.id])}>
                {data.mastered[question.id] ? "已掌握" : "标记掌握"}
              </button>
            </div>
            {isWorkbookMistake(question) ? <p className="muted" style={{ margin: 0 }}>作业本上的错题会留在错题集里，学会了可以标成已掌握。</p> : null}
            <NoteEditor questionId={question.id} />
          </div>
        )}
      </article>
      <nav className="pager" aria-label="前后题目">
        {prev ? <Link to={`/questions/${prev.id}`}>← 上一题</Link> : <span />}
        {next ? <Link to={`/questions/${next.id}`}>下一题 →</Link> : <span />}
      </nav>
    </div>
  );
}
