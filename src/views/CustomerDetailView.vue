<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'

import { getEquipmentStatusMeta, getWorkOrderStatusMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'

const route = useRoute()
const router = useRouter()
const store = useMaintenanceStore()

const customer = computed(() => store.getCustomer(String(route.params.id)))
const customerEquipment = computed(() => store.equipment.filter((item) => item.customerId === customer.value?.id))
const customerOrders = computed(() => store.workOrders.filter((order) => order.customerId === customer.value?.id))
const openOrderCount = computed(() => customerOrders.value.filter((order) => order.status !== 'completed').length)
const alertEquipmentCount = computed(() => customerEquipment.value.filter((item) => item.status === 'alert').length)

function equipmentName(equipmentId: string) {
  return store.getEquipment(equipmentId)?.name ?? '-'
}
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>{{ customer?.name ?? '找不到客戶' }}</h2>
        <p>{{ customer?.code ?? '-' }}</p>
      </div>
      <el-button :icon="ArrowLeft" @click="router.push('/customers')">返回列表</el-button>
    </section>

    <el-empty v-if="!customer" description="客戶不存在" />

    <template v-else>
      <section class="metric-grid compact-metrics">
        <article class="metric-card metric-blue">
          <span>設備數</span>
          <strong>{{ customerEquipment.length }}</strong>
          <small>合約內管理設備</small>
        </article>
        <article class="metric-card metric-red">
          <span>開啟工單</span>
          <strong>{{ openOrderCount }}</strong>
          <small>待處理與維修中案件</small>
        </article>
        <article class="metric-card metric-amber">
          <span>異常設備</span>
          <strong>{{ alertEquipmentCount }}</strong>
          <small>SLA {{ customer.slaHours }} 小時</small>
        </article>
        <article class="metric-card metric-green">
          <span>合約到期</span>
          <strong class="date-value">{{ customer.contractEndAt }}</strong>
          <small>{{ customer.plan }}</small>
        </article>
      </section>

      <section class="work-panel detail-panel">
        <div class="panel-head">
          <h3>客戶資料</h3>
          <el-tag :type="customer.status === 'active' ? 'success' : 'info'">{{ customer.status === 'active' ? '啟用' : '暫停' }}</el-tag>
        </div>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="聯絡人">{{ customer.contactName }}</el-descriptions-item>
          <el-descriptions-item label="電話">{{ customer.phone }}</el-descriptions-item>
          <el-descriptions-item label="Email">{{ customer.email }}</el-descriptions-item>
          <el-descriptions-item label="合約方案">{{ customer.plan }}</el-descriptions-item>
          <el-descriptions-item label="SLA">{{ customer.slaHours }} 小時</el-descriptions-item>
          <el-descriptions-item label="地址">{{ customer.address }}</el-descriptions-item>
        </el-descriptions>
      </section>

      <section class="chart-grid">
        <article class="work-panel table-panel">
          <div class="panel-head">
            <h3>客戶設備</h3>
          </div>
          <el-table :data="customerEquipment" class="data-table" row-key="id">
            <el-table-column prop="id" label="設備編號" width="120" />
            <el-table-column label="設備名稱" min-width="180">
              <template #default="{ row }">
                <button class="text-link" type="button" @click="router.push(`/equipment/${row.id}`)">{{ row.name }}</button>
              </template>
            </el-table-column>
            <el-table-column prop="type" label="類型" width="120" />
            <el-table-column label="狀態" width="110">
              <template #default="{ row }">
                <el-tag :type="getEquipmentStatusMeta(row.status).type">{{ getEquipmentStatusMeta(row.status).label }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </article>

        <article class="work-panel table-panel">
          <div class="panel-head">
            <h3>相關工單</h3>
          </div>
          <el-table :data="customerOrders" class="data-table" row-key="id">
            <el-table-column prop="id" label="工單編號" width="120" />
            <el-table-column label="設備" min-width="160">
              <template #default="{ row }">
                {{ equipmentName(row.equipmentId) }}
              </template>
            </el-table-column>
            <el-table-column label="狀態" width="110">
              <template #default="{ row }">
                <el-tag :type="getWorkOrderStatusMeta(row.status).type">{{ getWorkOrderStatusMeta(row.status).label }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="96" fixed="right">
              <template #default="{ row }">
                <el-button link type="primary" @click="router.push(`/work-orders/${row.id}`)">詳細</el-button>
              </template>
            </el-table-column>
          </el-table>
        </article>
      </section>
    </template>
  </div>
</template>
