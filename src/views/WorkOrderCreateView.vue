<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Check } from '@element-plus/icons-vue'

import { issueTypes, priorityMeta } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'
import type { CreateWorkOrderInput } from '../types'

const route = useRoute()
const router = useRouter()
const store = useMaintenanceStore()

const form = reactive<CreateWorkOrderInput>({
  title: '',
  equipmentId: String(route.query.equipmentId ?? ''),
  issueType: '',
  priority: 'medium',
  assignee: '未指派',
  dueAt: '2026-08-30',
  description: '',
})

const selectedEquipment = computed(() => store.getEquipment(form.equipmentId))
const selectedCustomer = computed(() => (selectedEquipment.value ? store.getCustomer(selectedEquipment.value.customerId) : undefined))
const assignees = computed(() => ['未指派', ...store.users.filter((user) => user.role.includes('維修')).map((user) => user.name)])

function submit() {
  if (!form.title || !form.equipmentId || !form.issueType || !form.dueAt || !form.description) {
    ElMessage.error('請填寫必填欄位')
    return
  }

  const created = store.createWorkOrder({ ...form })
  ElMessage.success('工單已建立')
  router.push(`/work-orders/${created.id}`)
}
</script>

<template>
  <div class="page-layout narrow-layout">
    <section class="toolbar-row">
      <div>
        <h2>建立工單</h2>
        <p>將設備異常、定期保養或客訴支援轉成可追蹤的維修任務。</p>
      </div>
      <el-button :icon="ArrowLeft" @click="router.push('/work-orders')">返回列表</el-button>
    </section>

    <section class="work-panel form-panel">
      <el-form label-position="top">
        <div class="field-grid">
          <el-form-item class="span-2" label="工單標題" required>
            <el-input v-model="form.title" placeholder="例如：輸送帶馬達電流異常" />
          </el-form-item>
          <el-form-item label="設備" required>
            <el-select v-model="form.equipmentId" filterable placeholder="請選擇設備">
              <el-option
                v-for="item in store.equipment"
                :key="item.id"
                :label="`${item.id} ${item.name}`"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="客戶">
            <el-input :model-value="selectedCustomer?.name ?? '-'" disabled />
          </el-form-item>
          <el-form-item label="問題類型" required>
            <el-select v-model="form.issueType" placeholder="請選擇">
              <el-option v-for="issueType in issueTypes" :key="issueType" :label="issueType" :value="issueType" />
            </el-select>
          </el-form-item>
          <el-form-item label="優先級">
            <el-select v-model="form.priority">
              <el-option v-for="(meta, priority) in priorityMeta" :key="priority" :label="meta.label" :value="priority" />
            </el-select>
          </el-form-item>
          <el-form-item label="負責人">
            <el-select v-model="form.assignee">
              <el-option v-for="assignee in assignees" :key="assignee" :label="assignee" :value="assignee" />
            </el-select>
          </el-form-item>
          <el-form-item label="預計完成" required>
            <el-date-picker v-model="form.dueAt" type="date" value-format="YYYY-MM-DD" />
          </el-form-item>
          <el-form-item class="span-2" label="問題描述" required>
            <el-input v-model="form.description" type="textarea" :rows="5" resize="none" />
          </el-form-item>
        </div>
      </el-form>

      <div class="form-actions">
        <el-button @click="router.push('/work-orders')">取消</el-button>
        <el-button type="primary" :icon="Check" @click="submit">建立工單</el-button>
      </div>
    </section>
  </div>
</template>
