---
name: morning-revival
description: >-
  Extract weekly Morning Revival (晨興聖言) content from the source webpage listed
  in README.md (新北市召會淡水會所晨興聖言), retrieve verbatim Traditional Chinese
  Recovery Version Bible (聖經恢復本) verses and footnotes strictly from
  https://www.recoveryversion.com.tw/, and generate Markdown files under
  <特會主題>/W<NN>/ (index.md, 綱目.md, and 週一.md～週六.md) with
  default-collapsed <details> scripture blocks and no YAML frontmatter. Use
  whenever the user asks to generate, update, or verify weekly Morning Revival
  Markdown files in this project.
---

# Morning Revival Markdown Generator (`morning-revival`)

Generate verified Traditional Chinese Recovery Version (`聖經恢復本`) Morning Revival Markdown files (`index.md`, `綱目.md`, and `週一.md`～`週六.md`) with default-collapsed `<details>` scripture blocks for this project.

## Fixed Source Rules

1. **Morning Revival Source**: Read `README.md` in the workspace root to confirm the source webpage URL (default: `https://churchintamsui.wixsite.com/index/morning-revival`).
   - Inspect **ONLY** that exact URL. Do **not** click away to homepages or unrelated site pages.
2. **Scriptures & Footnotes Source (Single Source of Truth)**:
   - Use **ONLY** `[恢復本聖經 經文與註解](https://www.recoveryversion.com.tw/)` for **both** Bible verses and footnotes.
   - Never rely on memory, web-search summaries, CUV (`和合本`), or secondary Bible sites.
3. **Project Scope**:
   - Generate `.md` files **only** — do **not** add YAML frontmatter, and do **not** convert to HTML or generate cross-week/root indexes unless the user explicitly asks.

## Directory & Filename Rules

Place each week's files directly under `<特會主題>/W<NN>/`:

```text
<特會主題>/
  W01/
    .md2html.nav.json
    index.md
    綱目.md
    週一.md
    週二.md
    週三.md
    週四.md
    週五.md
    週六.md
  W02/
    ...
```

- **`<特會主題>`**: Extract the theme name inside `『...』` (or `「...」`) from the conference title, without year or event prefix (e.g., `二○二六年、感恩節國際相調特會『雅歌中所描繪的得勝生活』` → `雅歌中所描繪的得勝生活`).
- **`W<NN>`**: Zero-padded 2-digit week number parsed from the week title (`第一週` → `W01`, `第二週` → `W02`, …, `第十二週` → `W12`).

## Shared Scripture Blockquote Rules

Apply these rules across `index.md`, `綱目.md`, and `週一.md`～`週六.md`:

- **Verbatim Recovery Version text only** (fetched from `recoveryversion.com.tw`).
- **Full ranges**: List every single verse individually in full, including long ranges (e.g., `歌二8～三5`) — never truncate or summarize.
- **Labels**:
  - Standard verse: `> **歌二14** <verse text>`
  - Cross-reference (`參...`): `> **瑪三16（參）** <verse text>`
  - Recovery Version footnote (`與註1` / `與注1`): `> **林前二15 註1** <footnote text>`
  - Partial-verse citation (`上` / `下`, e.g., `歌一4下`): keep the full verse text for context and mark the label with `（上）` or `（下）`, e.g., `> **歌一4（下）** <full verse text>`.
- **Blockquote spacing**: Put each verse or footnote on its own blockquote paragraph separated by a blank `>` line:
  ```markdown
  > **歌一1** 歌中的歌，就是所羅門的歌。
  >
  > **啟十九7** 我們要喜樂歡騰，將榮耀歸與祂；因為羔羊婚娶的時候到了，新婦也自己豫備好了。
  >
  > **王上四32（參）** 他說過箴言三千句，他的詩歌有一千零五首。
  ```
- **Boundary quotes**: Strip unmatched leading/trailing quotation marks (`“`, `”`, `『`, `』`, `「`, `」`) on standalone verses extracted from a multi-verse quotation so quotation marks are balanced on every verse.
- **Collapsible `<details>` wrapper** (used for all cited scriptures in `綱目.md`, commentary citations in `晨興餧養`, and all cited scriptures in `信息選讀`; **not** used for the opening key verses of `晨興餧養` or in `index.md`):
  - Wrap the `>` scripture blockquote inside a default-collapsed `<details>` (no `open` attribute), leaving a blank line after `</summary>` and before `</details>` so Markdown parsers render the inner `>` block as `<blockquote>`:
    ```markdown
    <details>
    <summary>經文：歌二8～三5（共 15 節）</summary>

    > **歌二8** 聽阿，是我良人的聲音；看哪，他躥山越嶺而來。
    >
    > …

    </details>
    ```
  - Summarize the verses concisely in `<summary>` (`經文：...`, or `經文與註解：...` when footnotes are included), compacting consecutive ranges (e.g., `歌二11～13`) and appending `（共 N 節）` when a block has 4 or more entries.

## Output Format Specifications

### A. `綱目.md`

- **Header** (no YAML frontmatter):
  ```markdown
  # <特會完整標題>

  ## <週次與篇題>

  **綱目來源**：[新北市召會 淡水會所 晨興聖言](<source_url>)  
  **經文與註解來源**：[恢復本聖經 經文與註解](https://www.recoveryversion.com.tw/)

  ---
  ```
- **Content Scope**:
  - Include `讀經` and the continuous weekly outline (`壹`、`貳`、`叁`…).
  - Remove all `【週一】`～`【週六】` weekday dividers (note: Wix HTML often includes spaces/non-breaking spaces inside brackets, e.g., `【週\u00a0 一】`).
  - **Exclude** `晨興餧養` and `信息選讀`.
- **Heading & Point Hierarchy**:
  - `### 讀經：...`
  - Separate major sections with `---`, then `### 壹、...`, `### 貳、...`, etc.
  - `#### 一、...`, `#### 二、...`
  - `**1.** ...`, `**2.** ...` (preserve continuous numbering when HTML `<li>` lists continue across weekday breaks).
- **Scriptures & Footnotes**:
  - Place each outline item's (and `讀經`'s) cited verses, `參...` cross-references, and mentioned footnotes immediately below that item in a default-collapsed `<details>` block containing a `>` blockquote.

### B. `週一.md` ～ `週六.md`

- **Header** (no YAML frontmatter, no conference title, no source metadata lines, no top `---`):
  ````markdown
  # <週次> <星期>
  主題：```<篇題>```
  ````
  - Example:
    ````markdown
    # 第二週 週一
    主題：```雅歌的第二階段—蒙呼召藉與十字架合一脫離己```
    ````
  - Clean stray spaces around `—` and trailing `\u00a0` in `<篇題>`.
- **Content Scope**:
  - Include **ONLY** `晨興餧養` and `信息選讀` for that weekday.
  - **Exclude** the weekly outline.
  - Do **not** place a `---` horizontal rule between `晨興餧養` and `信息選讀`.
- **Section 1: `## 晨興餧養`**:
  1. **Opening Key Verses (always visible, NOT collapsed)**: Present the opening scripture verses as a bare `>` blockquote (no `<details>`) using verbatim text from `recoveryversion.com.tw` (expanding ranges such as `歌二10~13` into individual verses `**歌二10**`, `**歌二11**`, …).
  2. **Exposition Paragraphs**: Preserve the commentary paragraph(s) verbatim (removing stray `\u00a0` blank lines).
  3. **Cited Scriptures in Commentary (default-collapsed `<details>`)**: If a commentary paragraph cites any **additional** verses or footnotes not already shown in the opening key verses block (e.g., `（參瑪三16）`), place them immediately below that paragraph in a default-collapsed `<details>` block wrapping a `>` blockquote. (Do not repeat verses already displayed in the opening key verses block directly above.)
- **Section 2: `## 信息選讀`**:
  1. **Body Paragraphs**: Preserve each paragraph verbatim.
  2. **Cited Scriptures per Paragraph (default-collapsed `<details>`)**: Immediately below every paragraph that cites any scripture reference or footnote — including prose citations (e.g., `雅歌二章八節至三章五節`), bracketed citations (`〔詩四五1〕`, `〔二14〕`), parenthetical citations (`（來十二2）`, `（加二20）`, `（腓三10）`), and `參...` cross-references — list those verbatim verses/footnotes in a default-collapsed `<details>` block wrapping a `>` blockquote (deduplicating repeated mentions of the same verse within the same paragraph).
  3. **Trailing Reference Line (`--參讀：...`)**: Detach `--參讀：...` from the end of the final paragraph and place it at the bottom of the document after a `---` divider:
     ```markdown
     ---

     **參讀**：歌中的歌，第二段；詩篇生命讀經，第二十篇。
     ```

### C. `index.md` (Weekly Summary & Navigation)

- **Header** (no YAML frontmatter):
  ````markdown
  # <週次>
  主題：```<篇題>```
  ````
- **Quick-Jump Button Group**: Immediately below the header, include a `<nav class="quick-nav">` grid linking directly to `綱目.html` and `週一.html`～`週六.html` (do **not** duplicate a `## [綱目](綱目.html)` heading below it):
  ```html
  <nav class="quick-nav" aria-label="本週快速導覽">
    <a class="quick-nav-outline" href="綱目.html">綱目</a>
    <a href="週一.html">週一</a>
    <a href="週二.html">週二</a>
    <a href="週三.html">週三</a>
    <a href="週四.html">週四</a>
    <a href="週五.html">週五</a>
    <a href="週六.html">週六</a>
  </nav>
  ```
- **Daily Opening Key Verses (`週一` ～ `週六`, always visible, NOT collapsed)**:
  - For each weekday (`週一` through `週六`), add an H2 heading linking to the corresponding relative `.html` file: `## [週一](週一.html)`, `## [週二](週二.html)`, …, `## [週六](週六.html)`.
  - Directly below each weekday heading, include **ONLY** the opening key verses of that day's `晨興餧養` section in a bare `>` blockquote (identical to the opening blockquote in `週一.md`～`週六.md`; exclude commentary paragraphs, additional commentary citations, and `信息選讀`).

### D. `.md2html.nav.json` (Shared Weekly Hamburger Drawer)

Write a `.md2html.nav.json` file inside `<特會主題>/W<NN>/` so `md2html` renders the exact same weekly cross-page navigation drawer (with automatic active-page highlight) across all 8 HTML files in that week:

```json
{
  "title": "本週目錄",
  "items": [
    { "label": "經文匯總", "href": "index.html" },
    { "label": "本週綱目", "href": "綱目.html" },
    { "label": "週一信息", "href": "週一.html" },
    { "label": "週二信息", "href": "週二.html" },
    { "label": "週三信息", "href": "週三.html" },
    { "label": "週四信息", "href": "週四.html" },
    { "label": "週五信息", "href": "週五.html" },
    { "label": "週六信息", "href": "週六.html" }
  ]
}
```

## Step-by-Step Procedure

### 1. Read Workspace Configuration
Read `README.md` in the workspace root to confirm the source webpage URL and output structure.

### 2. Extract Weekly Content Strictly from the Source URL
Use a `browser` subagent (`Model: "flash"`) to navigate directly to the source URL:
- Stay strictly on that exact URL (do not follow navigation links).
- Scroll so Wix `<main>` content is fully rendered, then extract the complete `<main>` text verbatim — both the outline half (`【週一】`～`【週六】`) and all 6 daily reading sections (`第X週 • 週一`～`第X週 • 週六`, each with `晨興餧養` and `信息選讀`).
- Because full weekly text can exceed a single browser step's return size, return it in clean chunks (e.g., outline first, then 週一–週三, then 週四–週六, keeping each chunk under ~8 KB) so nothing is truncated.
- Preserve ordered list (`<ol><li>`) numbering in the outline so continuous numbering across days is not lost.

### 3. Determine Output Directory & Check Existing Files
Parse `<特會主題>` and `W<NN>` from the extracted conference and week titles.
- Check whether `<特會主題>/W<NN>/` already exists. If the webpage has not updated to a new week yet (same week already exists locally) and the user did not ask to overwrite or regenerate missing files, pause and inform the user before overwriting existing files.

### 4. Inventory All References & Resolve Abbreviations
Collect every unique `(book, chapter, verse)` and `(book, chapter, verse, note_num)` needed across `綱目.md` and `週一.md`～`週六.md`. Carefully resolve contextual/abbreviated references:
- **Chapter-only carryover**: e.g., `傳道書…—一2～3` → `傳一2～3`; `林前二9，參十六22` → `林前十六22`; `羅十12～13` followed by `—八15～16` → `羅八15～16`; `〔二14〕` within a Song of Songs study → `歌二14`.
- **Verse-only carryover**: e.g., `（西三1）…。（2）` → `西三2`; `歌一2` followed by `—2節` → `歌一2`.
- **Prose citations**: e.g., `雅歌二章八節至三章五節` → `歌二8～三5`; `約翰十四章二十一和二十三節` → `約十四21`、`約十四23`; `詩篇二篇十二節` → `詩二12`.

### 5. Fetch Verbatim Verses & Footnotes from `recoveryversion.com.tw`
Read [recoveryversion-api.md](./references/recoveryversion-api.md) for the 66-book `chapter_code` mapping and JSON API schema.

Use a `browser` subagent (`Model: "flash"`, strictly on `https://www.recoveryversion.com.tw/`) to fetch all needed chapters in one batched session via same-origin `fetch()`:
- **Verses**: `/api/getVerses?VERSION=1&output[]=content&output[]=unit_code&output[]=segment_code&chapter_code=<bookId>&section_code=<chapter>&ORDER=id`
- **Footnotes**: `/api/getFootnotes?VERSION=1&chapter_code=<bookId>&section_code=<chapter>`
- Keep each returned batch under ~8 KB so output is never truncated, and confirm **0 missing verses and 0 missing footnotes**.
- Concatenate split verses (rows sharing the same `segment_code`, ordered by `id`) and ignore `segment_code === 0` (Psalm superscriptions). For footnotes, filter for non-empty `note_content`.

### 6. Write the Markdown Files & Nav Config
Write all 8 Markdown files (`index.md`, `綱目.md`, and `週一.md`～`週六.md`) plus `.md2html.nav.json` into `<特會主題>/W<NN>/` using the exact verbatim text fetched in Step 5, default-collapsed `<details>` blocks for cited scriptures, and zero YAML frontmatter.

### 7. Validate Output
Run a verification check before reporting completion:
1. Confirm all 8 target `.md` files and `.md2html.nav.json` exist under `<特會主題>/W<NN>/` and none of the `.md` files start with `---` YAML frontmatter.
2. In `綱目.md`: confirm no `【週一】`～`【週六】` dividers, `晨興餧養`, or `信息選讀` remain; confirm every outline point and every verse in long ranges is present inside a default-collapsed `<details>` block (with blank lines around inner `>` blockquotes).
3. In `週一.md`～`週六.md`: confirm each file starts with `# <週次> <星期>` + ````主題：```<篇題>``` ````, contains only `## 晨興餧養` and `## 信息選讀` (plus optional trailing `---` and `**參讀**：...`), keeps the opening `晨興餧養` key verses unwrapped as a bare `>` blockquote, and wraps all additional commentary/reading cited scriptures in default-collapsed `<details>` blocks.
4. In `index.md`: confirm it starts with `# <週次>` + ````主題：```<篇題>``` ````, has the `<nav class="quick-nav">` button group linking to `綱目.html` and `週一.html`～`週六.html` (without a duplicate `## [綱目](綱目.html)` heading), and includes only each day's opening `晨興餧養` key verses under `## [週一](週一.html)`～`## [週六](週六.html)` as bare `>` blockquotes.
5. Confirm balanced quotation marks (`「」`, `『』`, `“”`) on every blockquoted verse and footnote, balanced `<details>`/`</details>` tags with proper blank lines, and no stray `\u00a0` artifacts.
6. Report all generated file paths with clickable `file://` links.
