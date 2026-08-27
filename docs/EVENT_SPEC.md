# 狀態與互動規格

本 MVP 目前不串接後端 API，所有互動由 Pinia store 與 localStorage 模擬。

## Dashboard 指標

- 維修中：設備狀態為 `maintenance` 的數量。
- 待處理：工單狀態為 `pending` 的數量。
- 本月維修次數：建立日期在本月的工單數量。
- 異常設備：設備狀態為 `alert` 的數量。
- 維修趨勢：近 6 個月建立工單與完成工單數。
- 設備狀態分布：依 `online`、`maintenance`、`alert`、`offline` 統計。

## 建立設備

1. 使用者填寫設備名稱、類型、型號、序號、客戶、位置等欄位。
2. store 產生新設備編號。
3. 新設備插入設備列表。
4. 寫入 localStorage。

## 建立工單

1. 使用者選擇設備並填寫問題類型、優先級、負責人、預計完成日與描述。
2. store 依設備帶入客戶。
3. 工單初始狀態為 `pending`。
4. 若優先級為 `urgent`，設備狀態改為 `alert`；其他優先級改為 `maintenance`。
5. 寫入 localStorage。

## 工單狀態流轉

- `pending`：待處理。
- `assigned`：已派工。
- `inProgress`：維修中，設備狀態同步為 `maintenance`。
- `waitingParts`：待料件，設備狀態同步為 `maintenance`。
- `completed`：已完成，設備狀態同步為 `online`，並更新最後維修日。
