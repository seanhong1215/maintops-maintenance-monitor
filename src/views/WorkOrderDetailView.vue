<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'

import { priorityMeta, workOrderStatusMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'
import type { WorkOrderStatus } from '../types'

const route = useRoute()
const router = useRouter()
const store = useMaintenanceStore()

const order = computed(() => store.getWorkOrder(String(route.params.id)))
const equipment = computed(() => (order.value ? store.getEquipment(order.value.equipmentId) : undefined))
const customer = computed(() => (order.value ? store.getCustomer(order.value.customerId) : undefined))

const statusActions: Array<{ label: string; status: WorkOrderStatus }> = [
  { label: '待處理', status: 'pending' },
  { label: '已派工', status: 'assigned' },
  { label: '維修中', status: 'inProgress' },
  { label: '待料件', status: 'waitingParts' },
  { label: '已完成', status: 'completed' },
]

function updateStatus(status: WorkOrderStatus) {
  if (!order.value || order.value.status === status) {
    return
  }

  store.updateWorkOrderStatus(order.value.id, status)
  ElMessage.success('工單狀態已更新')
}
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>{{ order?.title ?? '找不到工單' }}</h2>
        <p>{{ order?.id ?? '-' }}</p>
      </div>
      <el-button :icon="ArrowLeft" @click="router.push('/work-orders')">返回列表</el-button>
    </section>

    <el-empty v-if="!order" description="工單不存在" />

    <template v-else>
      <section class="detail-grid">
        <article class="work-panel detail-panel">
          <div class="panel-head">
            <h3>工單資料</h3>
            <el-tag :type="workOrderStatusMeta[order.status].type">{{ workOrderStatusMeta[order.status].label }}</el-tag>
          </div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="設備">
              <button class="text-link" type="button" @click="router.push(`/equipment/${equipment?.id}`)">{{ equipment?.name ?? '-' }}</button>
            </el-descriptions-item>
            <el-descriptions-item label="客戶">
              <button class="text-link" type="button" @click="router.push(`/customers/${customer?.id}`)">{{ customer?.name ?? '-' }}</button>
            </el-descriptions-item>
            <el-descriptions-item label="問題類型">{{ order.issueType }}</el-descriptions-item>
            <el-descriptions-item label="優先級">
              <el-tag :type="priorityMeta[order.priority].type">{{ priorityMeta[order.priority].label }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="負責人">{{ order.assignee }}</el-descriptions-item>
            <el-descriptions-item label="建立日期">{{ order.createdAt }}</el-descriptions-item>
            <el-descriptions-item label="預計完成">{{ order.dueAt }}</el-descriptions-item>
            <el-descriptions-item label="完成日期">{{ order.completedAt ?? '-' }}</el-descriptions-item>
          </el-descriptions>
          <p class="note-block">{{ order.description }}</p>
        </article>

        <article class="work-panel detail-panel">
          <h3>狀態流轉</h3>
          <div class="status-action-grid">
            <el-button
              v-for="action in statusActions"
              :key="action.status"
              :type="order.status === action.status ? 'primary' : 'default'"
              @click="updateStatus(action.status)"
            >
              {{ action.label }}
            </el-button>
          </div>
          <div v-if="order.resolution" class="note-block">
            <strong>處理結果</strong>
            <p>{{ order.resolution }}</p>
          </div>
        </article>
      </section>

      <section class="work-panel detail-panel">
        <h3>處理紀錄</h3>
        <el-timeline>
          <el-timeline-item v-for="activity in order.activities" :key="`${activity.at}-${activity.message}`" :timestamp="activity.at">
            <strong>{{ activity.user }}</strong>
            <p>{{ activity.message }}</p>
          </el-timeline-item>
        </el-timeline>
      </section>
    </template>
  </div>
</template>
