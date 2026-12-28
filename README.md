# 晨興聖言

將「新北市召會／淡水會所」每週晨興聖言內容整理為附恢復本經文的閱讀文件，透過 `md2html` 轉換並由 GitHub Pages 發佈為靜態網頁。

## 每週產出結構

每一週置於 `<特會主題>/W<NN>/` 目錄下，包含 8 份閱讀頁面與 1 份目錄導覽設定檔：

```text
<特會主題>/
  W<NN>/
    .md2html.nav.json   # 本週 8 頁共用之漢堡選單導覽設定
    index.html          # 快速導覽按鈕與週一～週六「晨興餧養」開頭經文總覽
    綱目.html            # 連續大綱與全部引用經文、註解（預設收合）
    週一.html           # 週一「晨興餧養」與「信息選讀」（開頭經文展開、文中引用經文預設收合）
    週二.html
    週三.html
    週四.html
    週五.html
    週六.html
```

> 各週 `.md` 原稿由 `.gitignore` 排除、僅留存於本機；儲存庫僅追蹤發佈用 `.html`、`.md2html.nav.json`、專案樣式 `.md2html.css`、說明文件與專案層級 Skill。

## 閱讀特色

- **快速切換**：總覽頁（`index.html`）頂部提供「綱目＋週一～週六」按鈕群組；每頁左上角 `☰ 目錄` 皆顯示一致的「本週目錄」並自動高亮目前頁面。
- **預設收合經文**：`晨興餧養` 開頭經文直接顯示以利禱讀，其餘引用經文與恢復本註解以 `<details>` 預設收合，平時輕量閱讀、需要時一鍵展開。
- **閱讀友善樣式**：透過 [`.md2html.css`](.md2html.css) 與 `md2html` 內建工具列，支援亮／暗模式切換與六段字體縮放。

## 內容更新時間

來源網站於每週日 22:00 後更新，於更新後產生當週文件並推送發佈。

## 內容來源

- [新北市召會 淡水會所 晨興聖言](https://churchintamsui.wixsite.com/index/morning-revival)
- [恢復本聖經 經文與註解](https://www.recoveryversion.com.tw/)

內容版權屬原出版與來源單位，本專案僅作格式整理與靜態網頁發佈，供個人屬靈閱讀使用。

## 專案相關說明

- [`.nojekyll` 說明](nojekyll.md)
- [晨興聖言產出 Skill](.agents/skills/morning-revival/SKILL.md)
