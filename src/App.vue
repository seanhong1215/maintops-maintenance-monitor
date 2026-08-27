<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { DataAnalysis, Monitor, OfficeBuilding, Setting, Tickets, Tools } from '@element-plus/icons-vue'

const route = useRoute()
const pageTitle = computed(() => String(route.meta.title ?? '維修監控管理系統'))
const navActive = computed(() => String(route.meta.navKey ?? route.path))
</script>

<template>
  <el-container class="app-shell">
    <el-aside class="app-sidebar" width="256px">
      <div class="brand">
        <div class="brand-mark">
          <el-icon><Monitor /></el-icon>
        </div>
        <div>
          <div class="brand-name">MaintOps</div>
          <div class="brand-subtitle">B2B 維修監控</div>
        </div>
      </div>

      <el-menu class="nav-menu" router :default-active="navActive">
        <el-menu-item index="/dashboard">
          <el-icon><DataAnalysis /></el-icon>
          <span>Dashboard</span>
        </el-menu-item>
        <el-menu-item index="/equipment">
          <el-icon><Tools /></el-icon>
          <span>設備管理</span>
        </el-menu-item>
        <el-menu-item index="/work-orders">
          <el-icon><Tickets /></el-icon>
          <span>維修工單</span>
        </el-menu-item>
        <el-menu-item index="/customers">
          <el-icon><OfficeBuilding /></el-icon>
          <span>客戶管理</span>
        </el-menu-item>
        <el-menu-item index="/settings">
          <el-icon><Setting /></el-icon>
          <span>使用者 / 權限</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="app-header">
        <div>
          <p class="page-kicker">設備維修營運中心</p>
          <h1>{{ pageTitle }}</h1>
        </div>
        <!-- <el-tag effect="plain" type="success">可操作原型</el-tag> -->
      </el-header>

      <nav class="mobile-nav" aria-label="Mobile navigation">
        <RouterLink to="/dashboard">Dashboard</RouterLink>
        <RouterLink to="/equipment">設備</RouterLink>
        <RouterLink to="/work-orders">工單</RouterLink>
        <RouterLink to="/customers">客戶</RouterLink>
        <RouterLink to="/settings">設定</RouterLink>
      </nav>

      <el-main class="app-main">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>
