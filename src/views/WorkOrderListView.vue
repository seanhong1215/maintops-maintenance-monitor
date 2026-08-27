<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Search } from '@element-plus/icons-vue'

import { getPriorityMeta, getWorkOrderStatusMeta, issueTypes, priorityMeta, workOrderStatusMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'
import type { WorkOrderPriority, WorkOrderStatus } from '../types'

const router = useRouter()
const store = useMaintenanceStore()
const keyword = ref('')
const statusFilter = ref<WorkOrderStatus | ''>('')
const priorityFilter = ref<WorkOrderPriority | ''>('')
const issueFilter = ref('')

const filteredOrders = computed(() => {
  const text = keyword.value.trim().toLowerCase()

  return store.workOrders.filter((order) => {
    const equipment = store.getEquipment(order.equipmentId)
    const customer = store.getCustomer(order.customerId)
    const matchesKeyword =
      !text ||
      [order.id, order.title, order.assignee, equipment?.name, customer?.name]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(text))

    const matchesStatus = !statusFilter.value || order.status === statusFilter.value
    const matchesPriority = !priorityFilter.value || order.priority === priorityFilter.value
    const matchesIssue = !issueFilter.value || order.issueType === issueFilter.value

    return matchesKeyword && matchesStatus && matchesPriority && matchesIssue
  })
})

function customerName(customerId: string) {
  return store.getCustomer(customerId)?.name ?? '-'
}

function equipmentName(equipmentId: string) {
  return store.getEquipment(equipmentId)?.name ?? '-'
}
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>工單列表</h2>
        <p>追蹤待處理、派工、維修中、待料件與已完成工單。</p>
      </div>
      <el-button type="primary" :icon="Plus" @click="router.push('/work-orders/new')">建立工單</el-button>
    </section>

    <section class="work-panel table-panel">
      <div class="filter-row filter-row-4">
        <el-input v-model="keyword" :prefix-icon="Search" placeholder="搜尋工單、設備、客戶或負責人" clearable />
        <el-select v-model="statusFilter" placeholder="狀態" clearable>
          <el-option v-for="(meta, status) in workOrderStatusMeta" :key="status" :label="meta.label" :value="status" />
        </el-select>
        <el-select v-model="priorityFilter" placeholder="優先級" clearable>
          <el-option v-for="(meta, priority) in priorityMeta" :key="priority" :label="meta.label" :value="priority" />
        </el-select>
        <el-select v-model="issueFilter" placeholder="問題類型" clearable>
          <el-option v-for="issueType in issueTypes" :key="issueType" :label="issueType" :value="issueType" />
        </el-select>
      </div>

      <el-table :data="filteredOrders" class="data-table" row-key="id">
        <el-table-column prop="id" label="工單編號" width="120" />
        <el-table-column label="問題" min-width="220">
          <template #default="{ row }">
            <button class="text-link" type="button" @click="router.push(`/work-orders/${row.id}`)">{{ row.title }}</button>
          </template>
        </el-table-column>
        <el-table-column label="設備" min-width="180">
          <template #default="{ row }">
            {{ equipmentName(row.equipmentId) }}
          </template>
        </el-table-column>
        <el-table-column label="客戶" min-width="190">
          <template #default="{ row }">
            {{ customerName(row.customerId) }}
          </template>
        </el-table-column>
        <el-table-column label="優先級" width="100">
          <template #default="{ row }">
            <el-tag :type="getPriorityMeta(row.priority).type">{{ getPriorityMeta(row.priority).label }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="狀態" width="120">
          <template #default="{ row }">
            <el-tag :type="getWorkOrderStatusMeta(row.status).type">{{ getWorkOrderStatusMeta(row.status).label }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="assignee" label="負責人" width="110" />
        <el-table-column prop="dueAt" label="預計完成" width="120" />
        <el-table-column label="操作" width="96" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="router.push(`/work-orders/${row.id}`)">詳細</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
