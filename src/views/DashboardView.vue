<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import VChart from 'vue-echarts'
import { use as useECharts } from 'echarts/core'
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { Plus, Refresh } from '@element-plus/icons-vue'

import { equipmentStatusMeta, getWorkOrderStatusMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'

useECharts([BarChart, LineChart, PieChart, CanvasRenderer, GridComponent, LegendComponent, TooltipComponent])

const router = useRouter()
const store = useMaintenanceStore()

const currentMonth = '2026-08'

const monthlyRepairCount = computed(() => store.workOrders.filter((order) => order.createdAt.startsWith(currentMonth)).length)

const completedThisMonth = computed(() =>
  store.workOrders.filter((order) => order.completedAt?.startsWith(currentMonth)).length,
)

const kpis = computed(() => [
  {
    label: '維修中',
    value: store.maintenanceEquipment.length,
    hint: '設備目前處於維修狀態',
    tone: 'amber',
  },
  {
    label: '待處理',
    value: store.pendingWorkOrders.length,
    hint: '尚未派工或需主管判斷',
    tone: 'red',
  },
  {
    label: '本月維修次數',
    value: monthlyRepairCount.value,
    hint: `${completedThisMonth.value} 件已完成`,
    tone: 'blue',
  },
  {
    label: '異常設備',
    value: store.alertEquipment.length,
    hint: '需優先檢查告警',
    tone: 'green',
  },
])

const statusDistribution = computed(() =>
  Object.entries(equipmentStatusMeta).map(([status, meta]) => ({
    name: meta.label,
    value: store.equipment.filter((item) => item.status === status).length,
  })),
)

const trendMonths = ['2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08']

const trendOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  legend: { bottom: 0 },
  grid: { left: 42, right: 24, top: 24, bottom: 48 },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: trendMonths.map((month) => month.replace('2026-', '') + '月'),
  },
  yAxis: { type: 'value', minInterval: 1 },
  series: [
    {
      name: '建立工單',
      type: 'line',
      smooth: true,
      symbolSize: 8,
      itemStyle: { color: '#2563eb' },
      areaStyle: { color: 'rgba(37, 99, 235, 0.12)' },
      data: trendMonths.map((month, index) => {
        const seeded = [4, 5, 7, 6, 8, 0][index]
        return seeded + store.workOrders.filter((order) => order.createdAt.startsWith(month)).length
      }),
    },
    {
      name: '完成工單',
      type: 'line',
      smooth: true,
      symbolSize: 8,
      itemStyle: { color: '#0f766e' },
      data: trendMonths.map((month, index) => {
        const seeded = [3, 5, 6, 5, 7, 0][index]
        return seeded + store.workOrders.filter((order) => order.completedAt?.startsWith(month)).length
      }),
    },
  ],
}))

const statusOption = computed(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [
    {
      name: '設備狀態',
      type: 'pie',
      radius: ['48%', '72%'],
      center: ['50%', '44%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: '#fff', borderWidth: 2 },
      label: { formatter: '{b}\n{c} 台' },
      data: statusDistribution.value,
    },
  ],
}))

const recentOrders = computed(() =>
  [...store.workOrders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5),
)

function customerName(customerId: string) {
  return store.getCustomer(customerId)?.name ?? '-'
}

function equipmentName(equipmentId: string) {
  return store.getEquipment(equipmentId)?.name ?? '-'
}
</script>

<template>
  <div class="page-layout">
    <section class="metric-grid">
      <article v-for="metric in kpis" :key="metric.label" class="metric-card" :class="`metric-${metric.tone}`">
        <span>{{ metric.label }}</span>
        <strong>{{ metric.value }}</strong>
        <small>{{ metric.hint }}</small>
      </article>
    </section>

    <section class="toolbar-row">
      <div>
        <h2>維修營運總覽</h2>
        <p>依目前設備與工單資料即時計算，適合展示每日維修調度狀態。</p>
      </div>
      <div class="toolbar-actions">
        <el-button :icon="Refresh" @click="store.resetDemoData">重置示範資料</el-button>
        <el-button type="primary" :icon="Plus" @click="router.push('/work-orders/new')">建立工單</el-button>
      </div>
    </section>

    <section class="chart-grid">
      <article class="work-panel chart-panel wide-panel">
        <h3>維修趨勢</h3>
        <VChart class="chart" :option="trendOption" autoresize />
      </article>

      <article class="work-panel chart-panel">
        <h3>設備狀態分布</h3>
        <VChart class="chart" :option="statusOption" autoresize />
      </article>
    </section>

    <section class="work-panel table-panel">
      <div class="panel-head">
        <div>
          <h3>近期工單</h3>
          <p>優先處理待處理與緊急等級案件。</p>
        </div>
        <el-button link type="primary" @click="router.push('/work-orders')">查看全部</el-button>
      </div>

      <el-table :data="recentOrders" class="data-table" row-key="id">
        <el-table-column prop="id" label="工單編號" width="120" />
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
  </div>
</template>
