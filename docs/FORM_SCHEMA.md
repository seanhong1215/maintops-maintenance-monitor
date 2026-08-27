# 資料模型

本 MVP 使用 TypeScript 型別與 Pinia store 管理資料，並以 localStorage 保存示範操作結果。

## Equipment

- `id`：設備編號
- `name`：設備名稱
- `type`：設備類型
- `model`：型號
- `serialNumber`：序號
- `customerId`：所屬客戶
- `location`：設備位置
- `status`：`online`、`maintenance`、`alert`、`offline`
- `healthScore`：健康分數
- `installedAt`：安裝日期
- `lastMaintainedAt`：最後維修日
- `contractEndAt`：合約到期日
- `notes`：備註

## WorkOrder

- `id`：工單編號
- `title`：工單標題
- `equipmentId`：關聯設備
- `customerId`：關聯客戶
- `issueType`：問題類型
- `priority`：`low`、`medium`、`high`、`urgent`
- `status`：`pending`、`assigned`、`inProgress`、`waitingParts`、`completed`
- `assignee`：負責人
- `createdAt`：建立日期
- `dueAt`：預計完成日
- `completedAt`：完成日期
- `description`：問題描述
- `resolution`：處理結果
- `activities`：處理紀錄

## Customer

- `id`：客戶編號
- `code`：客戶代碼
- `name`：客戶名稱
- `contactName`：聯絡人
- `phone`：電話
- `email`：Email
- `address`：地址
- `plan`：合約方案
- `slaHours`：SLA 小時數
- `contractEndAt`：合約到期日
- `status`：啟用或暫停

## User / RolePermission

- 使用者包含姓名、Email、角色、狀態與最後活動時間。
- 角色權限以模組為單位展示查看、建立、更新與管理權限。
