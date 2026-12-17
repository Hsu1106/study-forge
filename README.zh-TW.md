# study-forge 學習工坊

**把要學的資料交給 Claude，換來一門課、一位家教、一份考卷，而且學了記得住。**

[English](README.md)

study-forge 是 [Claude Code](https://claude.com/claude-code) 的 skill。丟進 PDF、投影片、論文、網頁、筆記、程式碼 repo，或只給一個主題，它會走完一條完整的學習流程。它是**總控層**：照一套以學習科學為基礎的七階段方法帶你學，畫圖、做講解頁、拷問這些事交給專門的夥伴 skill。

```
/study-forge 講義.pdf
```

## 流程

| 階段 | 做什麼 | 產出 |
|------|--------|------|
| 1 釐清目標 | 一回合一回合問：為什麼學、學多深、何時要用、喜歡哪種講解 | `MISSION.md` |
| 2 拆解資料 | 依類型讀資料（論文、書、講義、repo），拆成有先備關係與出處的概念 | `map/` 互相連結的知識筆記 |
| 3 學習路徑 | 診斷題定出每個子技能 0–5 級的起點，依先備關係排順序 | `PATH.md`、ASCII 技能地圖 |
| 4 視覺化講解 | 依概念的「形狀」挑最適合的視覺工具，一次做一課短講解 | `lessons/0001-*.html`、速查表 |
| 5 教學與關卡 | 一次一題、不直接給答案、請你講回來、嚴格的證據式關卡、無預警複習 | 學習紀錄 |
| 6 記住 | 最小資訊閃卡、第 1/3/7/14/30 天複習、有涵蓋表的綜合考卷 | `cards.tsv`（Anki）、`exam/` |
| 7 應用與拷問 | 遷移到你的真實情境、第一性原理、拷問你的計畫 | 經得起追問的計畫 |

全部存在 `study/<主題>/`，可以換對話、換電腦接著學。

**模式：** `full`（預設）、`quick`（明天就要考）、`only <階段>`（例如只要閃卡）。

## 安裝

**當外掛裝**（在 Claude Code 裡）：

```
/plugin marketplace add Hsu1106/study-forge
/plugin install study-forge
```

**當一般 skill 裝**：把 `skills/study-forge/` 複製到 `~/.claude/skills/study-forge/`。

### 夥伴 skill（建議安裝）

沒有夥伴 skill 也能用（會改用純 HTML 和 Mermaid），但有了效果好很多。安裝腳本會從各原作者的 repo 抓下來，只複製 skill 資料夾，不執行裡面的任何程式。

```bash
node scripts/install-companions.mjs          # 核心：visual-explainer、seecode、grilling
node scripts/install-companions.mjs --all    # 加上 excalidraw、teardown、anatomy、小黑插畫
node scripts/install-companions.mjs --list
```

需要大量安裝（Playwright、npm）或要跑很久的工具，第一次用之前一定先問你。

夥伴清單、檔案結構、致謝請見[英文 README](README.md)。

## 授權

[MIT](LICENSE)
