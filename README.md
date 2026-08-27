# MaintOps B2B 維修監控管理系統

Vue 3 + TypeScript 建置的 B2B 設備維修營運後台原型，聚焦設備狀態監控、維修工單流轉、客戶資料與使用者權限展示。

## 功能範圍

- Dashboard
  - 維修中設備
  - 待處理工單
  - 本月維修次數
  - 維修趨勢
  - 設備狀態分布
- 設備管理
  - 設備列表
  - 新增設備
  - 設備詳細與關聯工單
- 維修工單
  - 工單列表
  - 建立工單
  - 工單詳細與狀態流轉
- 客戶管理
  - 客戶列表
  - 客戶詳細、關聯設備與工單
- 系統設定
  - 使用者列表
  - 角色權限矩陣

## 技術棧

- Vue 3
- TypeScript
- Vite
- Vue Router
- Pinia
- Element Plus
- ECharts
- localStorage demo persistence

## 專案文件

- [使用者流程](./docs/USER_FLOW.md)
- [資料模型](./docs/FORM_SCHEMA.md)
- [狀態與互動規格](./docs/EVENT_SPEC.md)
- [GitHub Pages 部署](./docs/DEPLOYMENT.md)

## 開發

```bash
npm install
npm run dev
```

## 驗證

```bash
npm run build
```

Build 會產出 `dist/index.html`、`dist/404.html` 與 `dist/.nojekyll`。`404.html` 用來支援 Vue Router 在 GitHub Pages 重新整理或直接開啟深層路由時回到 SPA。

## GitHub Pages 部署

專案已包含 `.github/workflows/deploy-pages.yml`，push 到 `master` 後會自動執行：

1. `npm ci`
2. `npm run build`
3. 上傳 `dist`
4. 部署到 GitHub Pages

GitHub repository 需要到 `Settings -> Pages -> Build and deployment`，將 Source 設為 `GitHub Actions`。

`vite.config.ts` 會在 GitHub Actions 內依 `GITHUB_REPOSITORY` 自動設定 Pages project site 的 base path，例如 `/repo-name/`。如果部署到 `username.github.io` 或自訂網域，base path 會使用 `/`，必要時可在 workflow 以 `VITE_BASE_PATH` 覆寫。

目前本機資料夾若尚未初始化 Git，請參考 [GitHub Pages 部署文件](./docs/DEPLOYMENT.md) 的首次上傳步驟。

## Demo 行為

- 新增設備後會寫入列表與詳細頁。
- 建立工單後會更新 Dashboard KPI，並同步調整設備狀態。
- 工單詳細頁可切換待處理、已派工、維修中、待料件、已完成。
- Demo 操作結果會保存在 localStorage，可在 Dashboard 使用「重置示範資料」恢復 seed data。

