<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Plus } from '@element-plus/icons-vue'

import { equipmentStatusMeta, getPriorityMeta, getWorkOrderStatusMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'

const route = useRoute()
const router = useRouter()
const store = useMaintenanceStore()

const equipment = computed(() => store.getEquipment(String(route.params.id)))
const customer = computed(() => (equipment.value ? store.getCustomer(equipment.value.customerId) : undefined))
const relatedOrders = computed(() => store.workOrders.filter((order) => order.equipmentId === equipment.value?.id))
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>{{ equipment?.name ?? '找不到設備' }}</h2>
        <p>{{ equipment?.id ?? '-' }}</p>
      </div>
      <div class="toolbar-actions">
        <el-button :icon="ArrowLeft" @click="router.push('/equipment')">返回列表</el-button>
        <el-button v-if="equipment" type="primary" :icon="Plus" @click="router.push(`/work-orders/new?equipmentId=${equipment.id}`)">
          建立工單
        </el-button>
      </div>
    </section>

    <el-empty v-if="!equipment" description="設備不存在" />

    <template v-else>
      <section class="detail-grid">
        <article class="work-panel detail-panel">
          <div class="panel-head">
            <h3>設備資料</h3>
            <el-tag :type="equipmentStatusMeta[equipment.status].type">{{ equipmentStatusMeta[equipment.status].label }}</el-tag>
          </div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="設備類型">{{ equipment.type }}</el-descriptions-item>
            <el-descriptions-item label="型號">{{ equipment.model }}</el-descriptions-item>
            <el-descriptions-item label="序號">{{ equipment.serialNumber }}</el-descriptions-item>
            <el-descriptions-item label="位置">{{ equipment.location }}</el-descriptions-item>
            <el-descriptions-item label="安裝日期">{{ equipment.installedAt }}</el-descriptions-item>
            <el-descriptions-item label="合約到期">{{ equipment.contractEndAt }}</el-descriptions-item>
            <el-descriptions-item label="最後維修">{{ equipment.lastMaintainedAt }}</el-descriptions-item>
            <el-descriptions-item label="客戶">
              <button class="text-link" type="button" @click="router.push(`/customers/${customer?.id}`)">{{ customer?.name ?? '-' }}</button>
            </el-descriptions-item>
          </el-descriptions>
        </article>

        <article class="work-panel detail-panel">
          <h3>健康狀態</h3>
          <div class="health-score">
            <el-progress type="dashboard" :percentage="equipment.healthScore" />
            <div>
              <strong>{{ equipment.healthScore }}</strong>
              <span>健康分數</span>
            </div>
          </div>
          <p class="note-block">{{ equipment.notes || '尚無備註' }}</p>
        </article>
      </section>

      <section class="work-panel table-panel">
        <div class="panel-head">
          <div>
            <h3>關聯工單</h3>
            <p>此設備的維修紀錄與目前處理進度。</p>
          </div>
        </div>

        <el-table :data="relatedOrders" class="data-table" row-key="id">
          <el-table-column prop="id" label="工單編號" width="120" />
          <el-table-column prop="title" label="問題" min-width="220" />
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
          <el-table-column prop="dueAt" label="預計完成" width="120" />
          <el-table-column label="操作" width="96" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" @click="router.push(`/work-orders/${row.id}`)">詳細</el-button>
            </template>
          </el-table-column>
        </el-table>
      </section>
    </template>
  </div>
</template>
