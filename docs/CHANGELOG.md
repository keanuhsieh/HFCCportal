# 版本變更日誌

所有此專案的重要變更都將記錄在此檔案中。

## [3.1.0] - 2024-08-06

### Added
- **SEO Infrastructure:** 新增 `robots.txt` 與 `sitemap.xml` 檔案，為搜尋引擎爬蟲提供清晰的索引指引。
- **LLM Optimization:** 在 `index.html` 中新增了一個 `text/markdown` 格式的元數據區塊，用以向 AI 清晰地闡述公司生態系的結構與關係。

### Changed
- **Brand Identity:** 更新了 UniHub 服務卡片的 Logo 為最新版本。

## [3.0.0] - 2024-08-05

### Added
- **Scalable Architecture:** 導入了服務分類系統 (`core`, `platform`, `tool`)，以應對未來大量 APP 的擴充需求。
- **Featured Section:** 在首頁新增了「主打服務區塊」，用以突顯公司的核心產品 (BookAI, Miva)。
- **Category Filters:** 在「所有服務」區塊新增了分類篩選功能，提升使用者體驗。
- **Service Logos:** 為各項服務卡片新增了官方 Logo，顯著提升品牌識別度與網站專業性。

### Changed
- **Header Redesign:** 移除了傳統的置頂 Header，進化為與主內容融合的「Masthead (頁首主視覺)」，使品牌 Logo 更具衝擊力，頁面體驗更簡潔。
- **Layout:** 將服務展示區塊升級為響應式三欄網格，以更好地適應不同螢幕尺寸與服務數量。
- **Data Structure:** 重構了 `App.tsx` 中的服務資料結構，以支援分類、主打功能與 Logo 顯示。
- **Component `ServiceCard`:** 已更新 `ServiceCard` 元件，使其能夠動態顯示 Logo。
- **SEO & Copywriting:** 全面優化網站的 SEO 文案與頁面內容。移除了 "HFCC" 縮寫，並精煉了中英文標題與描述，以更好地傳達品牌價值主張。

### Removed
- **`Header.tsx` Component:** 舊的 Header 元件已被新的 Masthead 佈局取代，檔案已刪除。

## [2.0.0] - 2024-08-03

### Added
- **Project Re-architecture:** 將專案從「Gemini 會議記錄 APP」一頁式銷售網站，全面重構為「hfcc.com.tw」的官方服務入口網站 (Portal)。
- **New Components:** 建立簡潔的 `Header`, `Footer`, 以及可擴充的 `ServiceCard` 元件以展示各項服務。
- **Data File:** 建立 `LEGACY_APP_DATA.md` 用於存檔各服務的文案與 SEO 資料。

### Changed
- **Internationalization (i18n):** 網站現在會自動偵測使用者瀏覽器語言，並顯示正體中文 (`zh`) 或英文 (`en`) 內容。
- **SEO & Metadata:** `index.html` 已更新，包含新的 `title`, `description`, 以及針對「孵大學」的 `Organization` JSON-LD 結構化資料。
- **Styling:** 整體設計系統已更新，以符合孵大學官方的品牌色系。
- **Documentation:** `SPECIFICATION.md` 與 `CHANGELOG.md` 已重寫，以匹配新的專案範疇。`WRITING_GUIDE.md` 在保留核心內容的基礎上進行了微調。

### Removed
- **Legacy Components:** 刪除了 10 個來自舊版一頁式銷售網站的無用元件 (`Hero`, `Problem`, `Solution`, `Testimonials`, `Trust`, `UseCases`, `About`, `Assurance`, `FinalCTA`, `Logo`) 皆已移除。
- **Legacy Assets:** 所有舊的圖片與 SVG 資源皆已從專案中移除。