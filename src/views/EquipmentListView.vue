<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Search } from '@element-plus/icons-vue'

import { equipmentStatusMeta, equipmentTypes, getEquipmentStatusMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'
import type { EquipmentStatus } from '../types'

const router = useRouter()
const store = useMaintenanceStore()
const keyword = ref('')
const statusFilter = ref<EquipmentStatus | ''>('')
const typeFilter = ref('')

const filteredEquipment = computed(() => {
  const text = keyword.value.trim().toLowerCase()

  return store.equipment.filter((item) => {
    const customer = store.getCustomer(item.customerId)
    const matchesKeyword =
      !text ||
      [item.id, item.name, item.type, item.model, item.serialNumber, item.location, customer?.name]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(text))

    const matchesStatus = !statusFilter.value || item.status === statusFilter.value
    const matchesType = !typeFilter.value || item.type === typeFilter.value

    return matchesKeyword && matchesStatus && matchesType
  })
})

function customerName(customerId: string) {
  return store.getCustomer(customerId)?.name ?? '-'
}
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>設備列表</h2>
        <p>集中查看客戶設備、健康分數與目前維修狀態。</p>
      </div>
      <el-button type="primary" :icon="Plus" @click="router.push('/equipment/new')">新增設備</el-button>
    </section>

    <section class="work-panel table-panel">
      <div class="filter-row">
        <el-input v-model="keyword" :prefix-icon="Search" placeholder="搜尋設備、客戶、序號或位置" clearable />
        <el-select v-model="statusFilter" placeholder="狀態" clearable>
          <el-option v-for="(meta, status) in equipmentStatusMeta" :key="status" :label="meta.label" :value="status" />
        </el-select>
        <el-select v-model="typeFilter" placeholder="設備類型" clearable>
          <el-option v-for="type in equipmentTypes" :key="type" :label="type" :value="type" />
        </el-select>
      </div>

      <el-table :data="filteredEquipment" class="data-table" row-key="id">
        <el-table-column prop="id" label="設備編號" width="120" />
        <el-table-column label="設備名稱" min-width="190">
          <template #default="{ row }">
            <button class="text-link" type="button" @click="router.push(`/equipment/${row.id}`)">{{ row.name }}</button>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="類型" width="130" />
        <el-table-column label="客戶" min-width="200">
          <template #default="{ row }">
            {{ customerName(row.customerId) }}
          </template>
        </el-table-column>
        <el-table-column prop="location" label="位置" min-width="180" />
        <el-table-column label="狀態" width="110">
          <template #default="{ row }">
            <el-tag :type="getEquipmentStatusMeta(row.status).type">{{ getEquipmentStatusMeta(row.status).label }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="健康分數" width="140">
          <template #default="{ row }">
            <el-progress :percentage="row.healthScore" :stroke-width="8" :show-text="false" />
            <span class="cell-muted">{{ row.healthScore }} / 100</span>
          </template>
        </el-table-column>
        <el-table-column prop="lastMaintainedAt" label="最後維修" width="120" />
        <el-table-column label="操作" width="96" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="router.push(`/equipment/${row.id}`)">詳細</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
