# oupos.app

OUPOS 官網，純靜態網站。設計與決定見 `docs/superpowers/specs/2026-12-30-new-site-design.md`。

- `index.html`、`pricing.html`（方案）、`faq.html`：三個頁面，頁首與頁尾相同，改一頁時三頁一起改。
- `site.css`、`site.js`：全站樣式，以及首頁的出單示範。沒有 JavaScript 時內容仍完整。
- `assets/ipad-*`、`app-*`、`merchant-*`：App 的示範模式畫面，店名與金額都是示範資料。
- `404.html`：網址不存在時的頁面（`wrangler.jsonc` 的 `not_found_handling`）。
- `_redirects`：隱私權、條款與舊版的說明頁轉到 support.oupos.app；免費版取消期間 `/download` 轉到首頁。
- `llms.txt`、`sitemap.xml`：改內容時一起更新。

只有一個方案：Premium，每家店一個月 NT$299（未稅），含全部功能。不寫免費版與 Uber Eats（負責人，2026-12-30）。

本機預覽：`sh build.sh && npx wrangler dev`。推送到 `main` 就會由 Cloudflare 建置並上線。
