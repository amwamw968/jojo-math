# 小学奥数智能学习平台（Jojo Math · Bauhaus Edition）

面向四年级奥数的离线友好型练习系统，采用 **包豪斯（Bauhaus）构成主义网格与原色视觉体系**。无需登录，题库与知识点全部以静态文件托管；练习记录、错题笔记与 FSRS 间隔复习评分保存在本机浏览器并支持 JSON 备份导入导出。

## 核心功能

- **首页综合检索**：实时检索全部题目（题号、题干、标签、书名与关联知识点）及核心/拓展知识点，支持「全部 / 题目 / 知识点」范围切换与多关键词组合。
- **讲次与题库**：收录高思四年级秋季第 1–2 讲、学而思四年级秋季第 1 讲《幂运算》及第 7 讲共 5 册 148 道题，支持多维筛选、KaTeX 公式排版与同题关联。
- **核心 + 拓展知识体系**：内置 25 个核心知识点及覆盖全模块的拓展延伸知识卡片，明确区分「先修」有向依赖与「相关」横向联系。
- **练习、错题与举一反三**：支持按范围/错题刷题、作业本错题归档、同种子可复现变式题生成，以及带订正横线的 A4 打印复习单。
- **FSRS 间隔复习**：基于 `ts-fsrs`（MIT）四档手动评分排期，独立于作业本对错与刷题记录；导入备份提供冲突预览与恢复副本保护。

## 本地运行

需要 Node.js 20+：

```bash
npm install
npm run dev        # 启动开发服务器 http://localhost:5173
```

常用校验与构建命令：

```bash
npm run validate   # 校验题目 Schema、知识点关系、配图与 KaTeX 公式
npm run typecheck  # TypeScript 类型检查
npm test           # 运行全部单元测试与基线/排版回归测试
npm run build      # 生产构建（输出到 dist/）
npm run preview    # 本地预览构建产物
```

按知识点或讲次命令行生成同种子变式题：

```bash
npm run variants -- --kp arith-sum-of-squares --n 2 --seed 7
npm run variants -- --lecture gs-autumn-4-l01 --n 4 --seed 7
```

## 内容维护规范

- 书目配置在 `data/books.json`，题目按 `data/questions/<书id>/<两位章节>.json` 存放（详见 [SCHEMA.md](SCHEMA.md)）。
- 知识点写在 `data/knowledge/<id>.md` 并在 `data/knowledge/index.json` 登记；课程讲次映射维护在 `data/syllabus.json`。
- 每次新增或修改内容后请运行 `npm run validate && npm test`。

## 部署

推送到 `main` 分支后，GitHub Actions 会以 `BASE_PATH=/jojo-math/` 自动构建并部署至 GitHub Pages（https://amwamw968.github.io/jojo-math/）。亦支持直接部署到 Vercel 或 Cloudflare Pages（根目录无需 `BASE_PATH`）。

第三方代码许可全文随站点发布于 `public/third-party/`（含 `ts-fsrs`、`zod` 等 MIT 许可）。
