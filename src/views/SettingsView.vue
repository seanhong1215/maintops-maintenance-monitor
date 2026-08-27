<script setup lang="ts">
import { computed } from 'vue'
import { CircleCheck, Close } from '@element-plus/icons-vue'

import { useMaintenanceStore } from '../stores/maintenanceStore'

const store = useMaintenanceStore()

const roles = computed(() => Array.from(new Set(store.rolePermissions.map((permission) => permission.role))))
const modules = computed(() => Array.from(new Set(store.rolePermissions.map((permission) => permission.module))))

function permissionFor(role: string, module: string) {
  return store.rolePermissions.find((permission) => permission.role === role && permission.module === module)
}
</script>

<template>
  <div class="page-layout">
    <section class="toolbar-row">
      <div>
        <h2>使用者 / 權限</h2>
        <p>展示維修系統的角色、帳號狀態與模組權限範圍。</p>
      </div>
    </section>

    <section class="work-panel table-panel">
      <div class="panel-head">
        <h3>使用者列表</h3>
      </div>
      <el-table :data="store.users" class="data-table" row-key="id">
        <el-table-column prop="name" label="姓名" min-width="120" />
        <el-table-column prop="email" label="Email" min-width="220" />
        <el-table-column prop="role" label="角色" width="130" />
        <el-table-column label="狀態" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">{{ row.status === 'active' ? '啟用' : '暫停' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="lastActiveAt" label="最後活動" width="170" />
      </el-table>
    </section>

    <section class="work-panel table-panel">
      <div class="panel-head">
        <!-- <h3>權限矩陣</h3> -->
        <!-- <p>此頁作為 MVP 權限展示，不提供完整 CRUD。</p> -->
      </div>

      <div class="permission-grid">
        <article v-for="role in roles" :key="role" class="permission-card">
          <h4>{{ role }}</h4>
          <div v-for="module in modules" :key="`${role}-${module}`" class="permission-row">
            <span>{{ module }}</span>
            <div class="permission-actions">
              <el-tooltip content="查看">
                <el-icon :class="{ enabled: permissionFor(role, module)?.canView }">
                  <CircleCheck v-if="permissionFor(role, module)?.canView" />
                  <Close v-else />
                </el-icon>
              </el-tooltip>
              <el-tooltip content="建立">
                <el-icon :class="{ enabled: permissionFor(role, module)?.canCreate }">
                  <CircleCheck v-if="permissionFor(role, module)?.canCreate" />
                  <Close v-else />
                </el-icon>
              </el-tooltip>
              <el-tooltip content="更新">
                <el-icon :class="{ enabled: permissionFor(role, module)?.canUpdate }">
                  <CircleCheck v-if="permissionFor(role, module)?.canUpdate" />
                  <Close v-else />
                </el-icon>
              </el-tooltip>
              <el-tooltip content="管理">
                <el-icon :class="{ enabled: permissionFor(role, module)?.canManage }">
                  <CircleCheck v-if="permissionFor(role, module)?.canManage" />
                  <Close v-else />
                </el-icon>
              </el-tooltip>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
