import { createRouter, createWebHashHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: {
        title: '維修監控 Dashboard',
        navKey: '/dashboard',
      },
    },
    {
      path: '/equipment',
      name: 'equipment',
      component: () => import('../views/EquipmentListView.vue'),
      meta: {
        title: '設備管理',
        navKey: '/equipment',
      },
    },
    {
      path: '/equipment/new',
      name: 'equipment-create',
      component: () => import('../views/EquipmentCreateView.vue'),
      meta: {
        title: '新增設備',
        navKey: '/equipment',
      },
    },
    {
      path: '/equipment/:id',
      name: 'equipment-detail',
      component: () => import('../views/EquipmentDetailView.vue'),
      meta: {
        title: '設備詳細',
        navKey: '/equipment',
      },
    },
    {
      path: '/work-orders',
      name: 'work-orders',
      component: () => import('../views/WorkOrderListView.vue'),
      meta: {
        title: '維修工單',
        navKey: '/work-orders',
      },
    },
    {
      path: '/work-orders/new',
      name: 'work-order-create',
      component: () => import('../views/WorkOrderCreateView.vue'),
      meta: {
        title: '建立工單',
        navKey: '/work-orders',
      },
    },
    {
      path: '/work-orders/:id',
      name: 'work-order-detail',
      component: () => import('../views/WorkOrderDetailView.vue'),
      meta: {
        title: '工單詳細',
        navKey: '/work-orders',
      },
    },
    {
      path: '/customers',
      name: 'customers',
      component: () => import('../views/CustomerListView.vue'),
      meta: {
        title: '客戶管理',
        navKey: '/customers',
      },
    },
    {
      path: '/customers/:id',
      name: 'customer-detail',
      component: () => import('../views/CustomerDetailView.vue'),
      meta: {
        title: '客戶詳細',
        navKey: '/customers',
      },
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/SettingsView.vue'),
      meta: {
        title: '使用者 / 權限',
        navKey: '/settings',
      },
    },
  ],
})


