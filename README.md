# RS Makeup Studio 品牌官網

使用 Next.js（App Router）、TypeScript 與 Tailwind CSS 製作的單頁品牌官網。內容集中、響應式、支援鍵盤操作與 reduced motion，並包含作品分類燈箱、FAQ、手機選單與手機底部預約按鈕。

## 安裝與執行

需要 Node.js 20.9 以上版本。

```bash
npm install
npm run dev
```

瀏覽器開啟 `http://localhost:3000`。正式建置可執行：

```bash
npm run typecheck
npm run build
npm start
```

## 修改網站內容

大部分內容都集中在 `data/siteContent.ts`：

- `brand`：品牌名稱與標語
- `links`：LINE 與 Instagram 網址（上線前務必替換 placeholder）
- `services`：妝髮方案、時間、價格、內容與備註
- `lesson`：課程特色與價格
- `portfolio`：作品標題、分類、圖片路徑與替代文字
- `process`：預約流程
- `faqs`：預約須知（含需要店家確認的示範規則）
- `testimonials`：客人回饋（目前為示範內容）

## 替換圖片

圖片位於 `public/images/`。保留原檔名直接覆蓋，或修改 `data/siteContent.ts` / 對應元件內的圖片路徑。可使用 JPG、PNG、WebP 或 AVIF；實際照片建議先壓縮成 WebP/AVIF。

| 用途 | 建議尺寸 | 比例 |
|---|---:|---:|
| Hero 主視覺 | 1200 × 1500 px | 4:5 |
| 品牌介紹 | 1200 × 900 px | 4:3 |
| 彩妝課程 | 1200 × 750 px | 16:10 |
| 作品圖片 | 1200 × 1500 px | 4:5 |
| 客人回饋截圖 | 1200 × 1500 px | 4:5 |
| Open Graph | 1200 × 630 px | 1.91:1 |

若更換副檔名，請同步更新程式中的路徑。每張圖片都應維持有意義的 `alt` 文字。

## SEO 與上線前檢查

- 在 `app/layout.tsx` 修改正式網域、標題、描述、關鍵字與 Open Graph 圖片。
- 將 `data/siteContent.ts` 內的 LINE、Instagram placeholder 換成正式連結。
- 確認 FAQ 中標示為示範的訂金、取消、改期與到府規則。
- 將示範客人回饋替換為已取得同意的真實內容。

## GitHub Pages 部署

專案已設定為 Next.js 靜態匯出，推送到 `main` 後會由 `.github/workflows/deploy-pages.yml` 自動建置與發布。首次部署時，請在 GitHub 儲存庫的 **Settings → Pages → Build and deployment** 將 Source 設為 **GitHub Actions**。
