# 孵大學服務入口網站 技術規格書

---
- **專案名稱:** 孵大學服務入口網站 (Project Portal)
- **文件版本:** 3.1.0
- **最後更新:** 2024-08-06
- **基於專案:** AI 會議助理一頁式銷售網站 (Project A)
---

> **[文件維護指南]** 關於如何撰寫、維護此文件，或基於此文件建立新專案，請參閱 [技術文件撰寫指南 (WRITING_GUIDE.md)](./WRITING_GUIDE.md)。

## 1. 專案總覽 (Project Overview)

- **目標使用者:** 尋找孵大學相關服務的訪客，包含學生、教師、企業合作夥伴等。
- **核心價值主張:** 提供一個清晰、具引導性的導航入口，完整呈現孵大學從 AI 核心技術 (BookAI)、旗艦產品 (Miva) 到教育平台 (UniHub) 的完整生態系。
- **產品正式名稱:** 孵大學入口網站

## 2. 技術棧與架構 (Tech Stack & Architecture)

- **前端框架:** React 19, TypeScript
- **樣式方案:** Tailwind CSS (via CDN)
- **部署平台:** Netlify (CI/CD via GitHub)
- **架構核心:**
  - **可擴展性:** 專案採用可擴展的資訊架構，所有服務皆由 `App.tsx` 中的資料結構驅動，並支援 `分類`、`主打` 與 `Logo` 等屬性。
  - **Masthead 設計:** 移除了傳統的置頂 Header，將品牌 Logo 與主標題融合於頁面主體，創造更具衝擊力與現代感的視覺焦點。

### 2.1 檔案結構
- `/src/components`: 存放所有 React 元件。
  - `CategoryFilter.tsx`: 新增的分類篩選器元件。
- `App.tsx`: 組合所有頁面級元件的主佈局檔案，並包含所有服務的資料與顯示邏輯。
- `index.html`: 應用程式進入點，包含全域設定、追蹤碼。
- `/public`: 存放 `robots.txt` 與 `sitemap.xml` 等靜態檔案。
- `/docs`: 存放所有技術與規格文件。
- `LEGACY_APP_DATA.md`: 存檔各服務的介紹文案、Logo 與 SEO 資料。

## 3. 設計系統 (Design System) - "Design Tokens"

### 3.1 色彩 (Colors) - 基於孵大學品牌識別
| 用途 | Token Name | Hex Code | Tailwind Util | 備註 |
|---|---|---|---|---|
| 主要品牌色 | `brand-teal` | `#64c3ce` | `text-[#64c3ce]` | 用於連結、按鈕懸停效果 |
| 次要品牌色 | `brand-red` | `#cd3e30` | `text-[#cd3e30]` | 強調或警示 |
| 輔助色 (深) | `brand-dark-blue` | `#2b3651` | `text-[#2b3651]` | 主要用於標題 |
| 文字 (標題) | `text-heading`| `#1e2b3b` | `text-slate-900` | 主要標題 |
| 文字 (內文) | `text-body` | `#475569` | `text-slate-600` | 主要內文 |
| 背景 (預設) | `bg-default` | `#f8fafc` | `bg-slate-50` | 頁面主要背景 |
| 背景 (表面) | `bg-surface` | `#ffffff` | `bg-white` | 卡片、頁尾 |
| 邊框 | `border-default`| `#e2e8f0` | `border-slate-200` | 卡片、分隔線 |

### 3.2 字體排版 (Typography)
| 用途 | Tailwind Class(es) | 字重 | 備註 |
|---|---|---|---|
| Display | `text-4xl md:text-5xl` | `font-bold` | 主標題 H1 |
| Heading 2 | `text-2xl` | `font-bold` | 區塊內標題 |
| Heading 3 | `text-xl` | `font-bold` | 卡片標題 |
| Body Large | `text-lg` | `font-normal` | 主要段落文字 |

## 4. 元件庫 (Component Library)

### 4.1 Footer
- **用途:** 網站底部，顯示版權資訊。
- **風格:** 簡潔的單行文字。

### 4.2 ServiceCard
- **用途:** 可重複使用的卡片元件，用於展示單一服務或子網站。
- **結構:** 包含可選的 `Logo`、`標題`、`簡短描述`、以及一個`行動呼籲連結`。
- **行為:** 滑鼠懸停時有輕微的浮動與陰影增強效果。
- **Props API:**
  - `title: string`
  - `description: string`
  - `url: string`
  - `ctaText: string`
  - `logoUrl?: string` (可選)
  - `isFeatured?: boolean` (可選，用於調整樣式)

### 4.3 CategoryFilter
- **用途:** 一組按鈕，用於篩選「所有服務」區塊中顯示的服務卡片。
- **行為:** 點擊按鈕後，會更新 `App.tsx` 中的狀態，從而觸發卡片列表的重新渲染。
- **結構:** 包含一個「全部」按鈕，以及所有從資料結構中動態產生的分類按鈕。

## 5. 靜態資源管理 (Asset Management)

### 5.1 Logos & Images
- **慣例:** 所有服務的 Logo 皆使用外部 CDN 連結 (Wix Static)，以確保靈活性與快速載入。優先使用 SVG 格式。

## 6. SEO 與索引 (SEO & Indexing)

### 6.1 `robots.txt`
- **位置:** `/public/robots.txt`
- **用途:** 指引所有爬蟲 (`User-agent: *`) 可以索引整個網站 (`Allow: /`)，並告知 `sitemap.xml` 的位置。

### 6.2 `sitemap.xml`
- **位置:** `/public/sitemap.xml`
- **用途:** 提供一份包含入口網站本身及所有核心服務子網站的 URL 清單，以確保搜尋引擎的完整索引。

### 6.3 LLM 優化
- **位置:** `index.html`
- **實作:** 在 `<head>` 中嵌入一個 `<script type="text/markdown" id="llm-metadata">` 標籤。
- **內容:** 該標籤內含一份結構化的 Markdown 文件，詳細闡述「孵大學」的生態系（核心技術、旗艦產品、教育平台、效率工具），旨在讓大型語言模型能更深度、準確地理解公司的業務結構。

## 7. 部署與營運 (Deployment & Operations)
- **部署流程:** Push to `main` branch on GitHub -> Triggers Netlify build & deploy.
- **分析追蹤:** 沿用 `hfcc.com.tw` 網域的 Google Tag Manager 與 Meta Pixel 設定。
  - **GTM ID:** `GTM-TXQBC2JD`
  - **Meta Pixel ID:** `1130014905781848`