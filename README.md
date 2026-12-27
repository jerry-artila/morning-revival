# 晨興聖言

將「新北市召會／淡水會所」每週晨興聖言內容整理為附恢復本經文的閱讀文件，並透過 GitHub Pages 發佈為靜態網頁。

## 每週產出結構

每一週置於 `<特會主題>/W<NN>/` 目錄下，包含以下 8 份文件（本機產生 `.md` 原稿，轉換為 `.html` 後推送發佈）：

```text
<特會主題>/
  W01/
    index.html        # 匯總週一～週六「晨興餧養」開頭經文與各頁連結
    綱目附經文.html    # 連續大綱與全部引用經文、註解
    週一.html         # 週一「晨興餧養」與「信息選讀」（附引用經文）
    週二.html
    週三.html
    週四.html
    週五.html
    週六.html
  W02/
    ...
```

> 各週 `.md` 原稿由 `.gitignore` 排除、僅留存於本機；儲存庫僅追蹤發佈用 `.html`、專案說明文件與專案層級 Skill。

## 內容更新時間

來源網站於每週日 22:00 後更新，於更新後產生當週文件並推送發佈。

## 內容來源

- [新北市召會 淡水會所 晨興聖言](https://churchintamsui.wixsite.com/index/morning-revival)
- [恢復本聖經 經文與註解](https://www.recoveryversion.com.tw/)

內容版權屬原出版與來源單位，本專案僅作格式整理與靜態網頁發佈，供個人屬靈閱讀使用。

## 專案相關說明

- [`.nojekyll` 說明](nojekyll.md)
- [晨興聖言產出 Skill](.agents/skills/morning-revival/SKILL.md)
