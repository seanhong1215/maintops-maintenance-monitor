# GitHub Pages 部署

本專案使用 GitHub Actions 部署 Vite build output 到 GitHub Pages。

## 已加入的部署設定

- `.github/workflows/deploy-pages.yml`
  - push 到 `master` 時自動部署。
  - 也支援在 Actions 頁面手動執行 `workflow_dispatch`。
  - 使用官方 Pages Actions：`configure-pages`、`upload-pages-artifact`、`deploy-pages`。
- `vite.config.ts`
  - 本機開發使用 `/`。
  - GitHub project Pages 自動使用 `/${repo-name}/`。
  - `username.github.io` 類型站台使用 `/`。
  - build 後自動產生 `dist/404.html` 與 `dist/.nojekyll`。

## GitHub Repository 設定

1. 將專案 push 到 GitHub repository。
2. 到 GitHub repository 的 `Settings -> Pages`。
3. 在 `Build and deployment` 將 Source 設為 `GitHub Actions`。
4. push 到 `master`，或到 `Actions -> Deploy to GitHub Pages` 手動執行 workflow。
5. 部署完成後，GitHub 會在 workflow summary 顯示 Pages URL。

## 首次上傳到 GitHub

目前本機專案資料夾若還不是 Git repository，可以先在 GitHub 建立 repository，建議名稱使用：

```text
maintops-maintenance-monitor
```

接著在本機專案根目錄執行：

```bash
git init
git add .
git commit -m "Initial maintenance monitor app"
git branch -M master
git remote add origin https://github.com/<your-account>/maintops-maintenance-monitor.git
git push -u origin master
```

若 repository 已存在且是從 GitHub clone 下來的，只需要：

```bash
git add .
git commit -m "Add GitHub Pages deployment"
git push
```

## Base Path 規則

Vite 專案部署到 GitHub Pages project site 時，靜態資源路徑必須包含 repo name。例如：

```text
https://username.github.io/repo-name/
```

此專案會在 GitHub Actions 內讀取 `GITHUB_REPOSITORY=owner/repo-name`，自動把 Vite `base` 設為：

```text
/repo-name/
```

若部署到自訂網域或 `username.github.io` 根站，base path 應為 `/`。需要手動覆寫時，可在 workflow 的 Build step 加入：

```yaml
env:
  VITE_BASE_PATH: /
```

## SPA 路由處理

專案使用 Vue Router hash mode。GitHub Pages project site 對深層路由不會穩定套用 repository 內的 `404.html`，因此本專案使用 hash routing：

```ts
createWebHashHistory(import.meta.env.BASE_URL)
```

部署後網址會是 `https://username.github.io/repo-name/#/dashboard`。hash 後方的 route 不會送到 GitHub Pages server，因此重新整理與直接分享網址都能穩定進入 SPA。

`vite.config.ts` 仍會在 build 後複製：

```text
dist/index.html -> dist/404.html
```

這樣使用者重新整理或直接開啟深層路由時，GitHub Pages 會回傳 SPA 入口。

## 常見問題

- 空白頁或 CSS/JS 404：通常是 Vite `base` 路徑不正確，確認 Pages URL 是 project site 還是根站。
- 重新整理深層路由後 404：請使用 hash URL，例如 `/#/equipment`；若使用 history mode，需確認 build output 有 `dist/404.html`。
- Actions 沒有部署：確認 repository Pages Source 已設為 `GitHub Actions`，且 workflow 有 `pages: write`、`id-token: write` 權限。
- `npm ci` 失敗：確認 `package-lock.json` 已提交，且本機先跑過 `npm install` 或 `npm run build`。

## 參考

- GitHub Docs: Using custom workflows with GitHub Pages
- GitHub Docs: Configuring a publishing source for GitHub Pages





