import { NavLink, Outlet } from "react-router-dom";
import { questions } from "../data/catalog";
import { PRODUCT_NAME } from "../lib/constants";
import { isMistake } from "../lib/mistakes";
import { useUser } from "../lib/user";
import { StorageBanner } from "./StorageBanner";
import { AlertIcon, BookIcon, BulbIcon, ClockIcon, Fox, HomeIcon, ListIcon, PencilIcon } from "./Icons";

const NAV = [
  { to: "/", code: "01", label: "首页", short: "首页", icon: HomeIcon, end: true },
  { to: "/lectures", code: "02", label: "讲次", short: "讲次", icon: ListIcon, end: false },
  { to: "/questions", code: "03", label: "题库", short: "题库", icon: BookIcon, end: false },
  { to: "/practice", code: "04", label: "练习", short: "练习", icon: PencilIcon, end: false },
  { to: "/mistakes", code: "05", label: "错题", short: "错题", icon: AlertIcon, end: false },
  { to: "/knowledge", code: "06", label: "知识点", short: "知识", icon: BulbIcon, end: false },
  { to: "/review", code: "07", label: "间隔复习", short: "复习", icon: ClockIcon, end: false },
];

const TABS = NAV.filter((item) => item.to !== "/lectures" && item.to !== "/review");

export function Layout() {
  const { data } = useUser();
  const total = questions.length;
  const todo = questions.filter((question) => isMistake(question, data) && !data.mastered[question.id]).length;
  const masteredCount = questions.filter((question) => data.practice[question.id] === "会了").length;
  const goodPct = total ? Math.round((masteredCount / total) * 100) : 0;
  const todoPct = total ? Math.round((todo / total) * 100) : 0;
  const restPct = Math.max(0, 100 - goodPct - todoPct);

  return (
    <div className="app" data-app="jojo-math">
      <a className="skip-link" href="#content">跳到主要内容</a>
      <aside className="sidebar" aria-label="学习导航">
        <div className="sidebar-triad" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="sidebar-head">
          <NavLink to="/" className="brand" end>
            <Fox size={48} />
            <span>
              <span className="brand-kicker">BAUHAUS · GRADE IV</span>
              <strong>{PRODUCT_NAME}</strong>
              <small>四年级 · 几何结构练习本</small>
            </span>
          </NavLink>
        </div>

        <nav className="side-nav" aria-label="主导航">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              <span className="nav-index" aria-hidden="true">{item.code}</span>
              <item.icon />
              <span>{item.label}</span>
              {item.to === "/mistakes" && todo > 0 ? <em className="nav-badge">{todo}</em> : null}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-meter" aria-label="学习刻度">
          <p className="sidebar-meter-title">SYSTEM TELEMETRY · 学习刻度</p>
          <div className="sidebar-meter-bar" aria-hidden="true">
            <span className="seg-good" style={{ width: `${goodPct}%` }} />
            <span className="seg-todo" style={{ width: `${todoPct}%` }} />
            <span className="seg-rest" style={{ width: `${restPct}%` }} />
          </div>
          <div className="sidebar-meter-row">
            <span>会了 {masteredCount}</span>
            <span>待复习 {todo}</span>
            <span>共 {total}</span>
          </div>
        </div>

        <p className="sidebar-foot">
          题目收纳在本地仓库文件。练习与间隔复习评分保存在本机浏览器，支持 JSON 备份。{" "}
          <a href={`${import.meta.env.BASE_URL}third-party/ui-ux-pro-max-skill-LICENSE.txt`}>许可声明</a>
        </p>
      </aside>

      <main className="main" id="content">
        <header className="topbar">
          <NavLink to="/" className="brand compact" end>
            <Fox size={36} />
            <span>
              <span className="brand-kicker" style={{ color: "var(--bauhaus-red)" }}>BAUHAUS · IV</span>
              <strong>{PRODUCT_NAME}</strong>
            </span>
          </NavLink>
          <nav className="top-actions" aria-label="更多">
            <NavLink to="/lectures">讲次</NavLink>
            <NavLink to="/review">复习</NavLink>
          </nav>
        </header>
        <StorageBanner />
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label="主导航">
        {TABS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? "tab active" : "tab")}>
            <item.icon />
            <span>{item.short}</span>
            {item.to === "/mistakes" && todo > 0 ? <em className="tab-badge">{todo}</em> : null}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
