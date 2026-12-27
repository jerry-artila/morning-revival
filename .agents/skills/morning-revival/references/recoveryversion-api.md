# Recovery Version Bible (`www.recoveryversion.com.tw`) API & Book ID Reference

Use this reference when fetching Traditional Chinese Recovery Version (`聖經恢復本`) verses and footnotes from `https://www.recoveryversion.com.tw/`.

## 1. Same-Origin JSON APIs

All requests are same-origin `GET` calls from `https://www.recoveryversion.com.tw/` with `VERSION=1` (Traditional Chinese), requiring no login.

### Get Chapter Verses
```text
GET https://www.recoveryversion.com.tw/api/getVerses?VERSION=1&output[]=content&output[]=unit_code&output[]=segment_code&chapter_code=<bookId>&section_code=<chapter>&ORDER=id
```
- **Response**: JSON array of `{ content: string, unit_code: number, segment_code: number }`.
- **`segment_code === 0`**: Psalm superscription (`標題`) — skip unless explicitly requested.
- **`segment_code >= 1`**: Verse number.
- **Split verses**: Verses split across a Recovery Version outline (e.g., `歌 2:3上` and `歌 2:3下`) return multiple rows with the same `segment_code` (`unit_code: 1`, `unit_code: 2`, …). Concatenate `content` in `ORDER=id` order to obtain the complete clean verse with zero footnote/cross-reference markers.

### Get Chapter Footnotes
```text
GET https://www.recoveryversion.com.tw/api/getFootnotes?VERSION=1&chapter_code=<bookId>&section_code=<chapter>
```
- **Response**: JSON array of `{ id, chapter_code, section_code, segment_code, unit_code, note_loc, note_num, note_content }`.
- Match `segment_code === <verse>` and `note_num === <footnoteNumber>`.
- **Important**: Secondary repeated markers for the same footnote can carry `note_content: ""`; always filter for non-empty `note_content`.

### Rendered Page URLs & Fallback DOM Selectors
- Reader page: `https://www.recoveryversion.com.tw/verse/<bookId>/<chapter>`
- Verse rows: `.blockMiddle > .v-row.v-row--no-gutters` (also `.blockStart`, `.blockEnd`)
- Verse number cell: `[id^="verse-"]` (`#verse-<N>`, or `#verse-<N>-1` / `#verse-<N>-2` for split verses)
- Pure verse text: sibling `.v-col` direct `> span` children (excluding inline `div > sup.footnote` elements)
- Footnote popup (after clicking `sup.footnote`): `.popup.focus .popup-content`

## 2. 66-Book `chapter_code` Mapping

### Old Testament (`1`–`39`)
| ID | 簡稱 | 書卷 | ID | 簡稱 | 書卷 | ID | 簡稱 | 書卷 |
|---:|---|---|---:|---|---|---:|---|---|
| 1 | 創 | 創世記 | 14 | 代下 | 歷代志下 | 27 | 但 | 但以理書 |
| 2 | 出 | 出埃及記 | 15 | 拉 | 以斯拉記 | 28 | 何 | 何西阿書 |
| 3 | 利 | 利未記 | 16 | 尼 | 尼希米書 | 29 | 珥 | 約珥書 |
| 4 | 民 | 民數記 | 17 | 斯 | 以斯帖記 | 30 | 摩 | 阿摩司書 |
| 5 | 申 | 申命記 | 18 | 伯 | 約伯記 | 31 | 俄 | 俄巴底亞書 |
| 6 | 書 | 約書亞記 | 19 | 詩 | 詩篇 | 32 | 拿 | 約拿書 |
| 7 | 士 | 士師記 | 20 | 箴 | 箴言 | 33 | 彌 | 彌迦書 |
| 8 | 得 | 路得記 | 21 | 傳 | 傳道書 | 34 | 鴻 | 那鴻書 |
| 9 | 撒上 | 撒母耳記上 | 22 | 歌 | 雅歌 | 35 | 哈 | 哈巴谷書 |
| 10 | 撒下 | 撒母耳記下 | 23 | 賽 | 以賽亞書 | 36 | 番 | 西番雅書 |
| 11 | 王上 | 列王紀上 | 24 | 耶 | 耶利米書 | 37 | 該 | 哈該書 |
| 12 | 王下 | 列王紀下 | 25 | 哀 | 耶利米哀歌 | 38 | 亞 | 撒迦利亞書 |
| 13 | 代上 | 歷代志上 | 26 | 結 | 以西結書 | 39 | 瑪 | 瑪拉基書 |

### New Testament (`40`–`66`)
| ID | 簡稱 | 書卷 | ID | 簡稱 | 書卷 | ID | 簡稱 | 書卷 |
|---:|---|---|---:|---|---|---:|---|---|
| 40 | 太 | 馬太福音 | 49 | 弗 | 以弗所書 | 58 | 來 | 希伯來書 |
| 41 | 可 | 馬可福音 | 50 | 腓 | 腓立比書 | 59 | 雅 | 雅各書 |
| 42 | 路 | 路加福音 | 51 | 西 | 歌羅西書 | 60 | 彼前 | 彼得前書 |
| 43 | 約 | 約翰福音 | 52 | 帖前 | 帖撒羅尼迦前書 | 61 | 彼後 | 彼得後書 |
| 44 | 徒 | 使徒行傳 | 53 | 帖後 | 帖撒羅尼迦後書 | 62 | 約壹 | 約翰一書 |
| 45 | 羅 | 羅馬書 | 54 | 提前 | 提摩太前書 | 63 | 約貳 | 約翰二書 |
| 46 | 林前 | 哥林多前書 | 55 | 提後 | 提摩太後書 | 64 | 約參 | 約翰三書 |
| 47 | 林後 | 哥林多後書 | 56 | 多 | 提多書 | 65 | 猶 | 猶大書 |
| 48 | 加 | 加拉太書 | 57 | 門 | 腓利門書 | 66 | 啟 | 啟示錄 |
