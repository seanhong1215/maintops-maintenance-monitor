<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Check } from '@element-plus/icons-vue'

import { equipmentStatusMeta, equipmentTypes } from '../data/maintenanceData'
import { useMaintenanceStore } from '../stores/maintenanceStore'
import type { CreateEquipmentInput } from '../types'

const router = useRouter()
const store = useMaintenanceStore()

const form = reactive<CreateEquipmentInput>({
  name: '',
  type: '',
  model: '',
  serialNumber: '',
  customerId: '',
  location: '',
  status: 'online',
  installedAt: '2026-08-27',
  contractEndAt: '2027-08-27',
  notes: '',
})

function submit() {
  if (!form.name || !form.type || !form.model || !form.serialNumber || !form.customerId || !form.location) {
    ElMessage.error('請填寫必填欄位')
    return
  }

  const created = store.addEquipment({ ...form })
  ElMessage.success('設備已新增')
  router.push(`/equipment/${created.id}`)
}
</script>

<template>
  <div class="page-layout narrow-layout">
    <section class="toolbar-row">
      <div>
        <h2>新增設備</h2>
        <p>建立客戶設備基本資料，後續可在工單中直接引用。</p>
      </div>
      <el-button :icon="ArrowLeft" @click="router.push('/equipment')">返回列表</el-button>
    </section>

    <section class="work-panel form-panel">
      <el-form label-position="top">
        <div class="field-grid">
          <el-form-item label="設備名稱" required>
            <el-input v-model="form.name" placeholder="例如：A2 冷凍櫃主機" />
          </el-form-item>
          <el-form-item label="設備類型" required>
            <el-select v-model="form.type" placeholder="請選擇">
              <el-option v-for="type in equipmentTypes" :key="type" :label="type" :value="type" />
            </el-select>
          </el-form-item>
          <el-form-item label="型號" required>
            <el-input v-model="form.model" placeholder="例如：FRZ-9000" />
          </el-form-item>
          <el-form-item label="序號" required>
            <el-input v-model="form.serialNumber" placeholder="例如：FRZ9000-TPE-002" />
          </el-form-item>
          <el-form-item label="客戶" required>
            <el-select v-model="form.customerId" filterable placeholder="請選擇">
              <el-option v-for="customer in store.customers" :key="customer.id" :label="customer.name" :value="customer.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="設備狀態">
            <el-select v-model="form.status">
              <el-option v-for="(meta, status) in equipmentStatusMeta" :key="status" :label="meta.label" :value="status" />
            </el-select>
          </el-form-item>
          <el-form-item label="安裝日期">
            <el-date-picker v-model="form.installedAt" type="date" value-format="YYYY-MM-DD" />
          </el-form-item>
          <el-form-item label="合約到期">
            <el-date-picker v-model="form.contractEndAt" type="date" value-format="YYYY-MM-DD" />
          </el-form-item>
          <el-form-item class="span-2" label="設備位置" required>
            <el-input v-model="form.location" placeholder="例如：南港廠 A 棟 1F" />
          </el-form-item>
          <el-form-item class="span-2" label="備註">
            <el-input v-model="form.notes" type="textarea" :rows="4" resize="none" />
          </el-form-item>
        </div>
      </el-form>

      <div class="form-actions">
        <el-button @click="router.push('/equipment')">取消</el-button>
        <el-button type="primary" :icon="Check" @click="submit">儲存設備</el-button>
      </div>
    </section>
  </div>
</template>
