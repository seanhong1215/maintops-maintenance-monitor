<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'

import { useMaintenanceStore } from '../stores/maintenanceStore'

const router = useRouter()
const store = useMaintenanceStore()
const keyword = ref('')

const filteredCustomers = computed(() => {
  const text = keyword.value.trim().toLowerCase()

  return store.customers.filter((customer) => {
    if (!text) {
      return true
    }

    return [customer.id, customer.code, customer.name, customer.contactName, customer.email, customer.phone]
      .some((value) => value.toLowerCase().includes(text))
  })
})

function equipmentCount(customerId: string) {
  return store.equipment.filter((item) => item.customerId === customerId).length
}

function openWorkOrderCount(customerId: string) {
  return store.workOrders.filter((order) => order.customerId === customerId && order.status !== 'completed').length
}
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>客戶列表</h2>
        <p>查看 B2B 客戶合約、SLA、設備數與開啟中工單。</p>
      </div>
    </section>

    <section class="work-panel table-panel">
      <div class="filter-row">
        <el-input v-model="keyword" :prefix-icon="Search" placeholder="搜尋客戶、代碼、聯絡人或 Email" clearable />
      </div>

      <el-table :data="filteredCustomers" class="data-table" row-key="id">
        <el-table-column prop="code" label="客戶代碼" width="120" />
        <el-table-column label="客戶名稱" min-width="230">
          <template #default="{ row }">
            <button class="text-link" type="button" @click="router.push(`/customers/${row.id}`)">{{ row.name }}</button>
          </template>
        </el-table-column>
        <el-table-column prop="contactName" label="聯絡人" width="110" />
        <el-table-column prop="phone" label="電話" width="140" />
        <el-table-column prop="plan" label="合約方案" width="140" />
        <el-table-column label="SLA" width="110">
          <template #default="{ row }">
            {{ row.slaHours }} 小時
          </template>
        </el-table-column>
        <el-table-column label="設備數" width="100">
          <template #default="{ row }">
            {{ equipmentCount(row.id) }}
          </template>
        </el-table-column>
        <el-table-column label="開啟工單" width="110">
          <template #default="{ row }">
            {{ openWorkOrderCount(row.id) }}
          </template>
        </el-table-column>
        <el-table-column label="狀態" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">{{ row.status === 'active' ? '啟用' : '暫停' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="96" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="router.push(`/customers/${row.id}`)">詳細</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
