# AI 團隊建立公版（PWA）

免費優先、雲端優先的 AI 團隊建立方法，整理成可安裝的 PWA 靜態站。
內容去個人化：無姓名、無 repo、無 key、無使用記錄。額度數字是範例，請換成自己的實查值。

## 內容

- 團隊結構：隊長／雲端手／顧問／本地手
- 十腦順序：`/nv → /hy → /oc → /ds → /mimo → /pickle → /groq → /or → /iceman → /flint`
- 中介順序：Cloudflare Workers（純 relay）→ CircleCI → GitHub Actions
- 派工規則、失敗煞車（兩次停、換腦、測試比照正式派工）
- 額度儀表板規格、RSI 錯誤輪模板
- **完整提示詞範本：一鍵複製，貼給你的 Muse 即可照樣建立同款團隊／儀表板／規則**
- 建立清單（勾選進度存在瀏覽器 localStorage）

## 檔案

| 檔案 | 說明 |
|---|---|
| `index.html` | 單頁內容 |
| `styles.css` | 深色樣式 |
| `app.js` | 十腦表、提示詞範本、複製按鈕、清單、安裝提示 |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Service Worker（離線快取） |
| `icons/` | SVG + 192/512 PNG 圖示 |

## 本機預覽

```bash
cd ai-team-public-pwa
python3 -m http.server 8000
# 開 http://localhost:8000
```

注意：PWA 安裝與 Service Worker 需要 HTTPS 或 localhost，直接用 `file://` 開只能看內容、不能安裝。

## GitHub Pages 部署步驟（尚未執行，先審核）

1. 在 GitHub 建一個新的 **public** repo，例如 `ai-team-public`（不要放任何 key、token、個人記錄）。
2. 把本資料夾內容推上去：

   ```bash
   cd ai-team-public-pwa
   git init
   git add .
   git commit -m "AI team public PWA"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/ai-team-public.git
   git push -u origin main
   ```

3. 到 repo 的 **Settings → Pages**：
   - Source 選 **Deploy from a branch**
   - Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 等 1–2 分鐘，開啟 `https://<你的帳號>.github.io/ai-team-public/`。
5. 用手機瀏覽器開啟，選「加入主畫面」即可當 App 用；桌機 Chrome 網址列右側會出現安裝圖示。
6. 之後改內容：改完 `git add . && git commit -m "..." && git push`，Pages 會自動更新。
   若改了快取檔案，記得把 `sw.js` 裡的 `CACHE` 版本號 +1，避免舊快取。

## 安全提醒

- 公開前再檢查一次：沒有姓名、repo 名、key、token、email、使用記錄。
- 額度與平台規則以各服務當下公告為準；範例數字不要當保證。
- 免費工具須可重複或每日重置；不要用第二帳號繞免費額度。
