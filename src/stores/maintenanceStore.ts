import { defineStore } from 'pinia'

import { customers, equipment, rolePermissions, users, workOrders } from '../data/maintenanceData'
import type { CreateEquipmentInput, CreateWorkOrderInput, Equipment, MaintenanceSnapshot, WorkOrder, WorkOrderStatus } from '../types'

const STORAGE_KEY = 'maintenance-monitor:snapshot:v1'

function cloneData<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage)
}

function readSnapshot(): MaintenanceSnapshot | null {
  if (!canUseStorage()) {
    return null
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as MaintenanceSnapshot) : null
  } catch {
    return null
  }
}

function createId(prefix: string, nextNumber: number) {
  return `${prefix}-${String(nextNumber).padStart(4, '0')}`
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

export const useMaintenanceStore = defineStore('maintenance', {
  state: () => {
    const snapshot = readSnapshot()

    return {
      customers: cloneData(customers),
      users: cloneData(users),
      rolePermissions: cloneData(rolePermissions),
      equipment: snapshot?.equipment ?? cloneData(equipment),
      workOrders: snapshot?.workOrders ?? cloneData(workOrders),
    }
  },
  getters: {
    openWorkOrders(state) {
      return state.workOrders.filter((order) => order.status !== 'completed')
    },
    pendingWorkOrders(state) {
      return state.workOrders.filter((order) => order.status === 'pending')
    },
    maintenanceEquipment(state) {
      return state.equipment.filter((item) => item.status === 'maintenance')
    },
    alertEquipment(state) {
      return state.equipment.filter((item) => item.status === 'alert')
    },
  },
  actions: {
    persist() {
      if (!canUseStorage()) {
        return
      }

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          equipment: this.equipment,
          workOrders: this.workOrders,
        }),
      )
    },
    getCustomer(customerId: string) {
      return this.customers.find((customer) => customer.id === customerId)
    },
    getEquipment(equipmentId: string) {
      return this.equipment.find((item) => item.id === equipmentId)
    },
    getWorkOrder(workOrderId: string) {
      return this.workOrders.find((order) => order.id === workOrderId)
    },
    addEquipment(input: CreateEquipmentInput) {
      const nextEquipment: Equipment = {
        ...input,
        id: createId('EQ', this.equipment.length + 1001),
        healthScore: input.status === 'online' ? 88 : input.status === 'offline' ? 0 : 55,
        lastMaintainedAt: today(),
      }

      this.equipment.unshift(nextEquipment)
      this.persist()
      return nextEquipment
    },
    createWorkOrder(input: CreateWorkOrderInput) {
      const targetEquipment = this.getEquipment(input.equipmentId)

      if (!targetEquipment) {
        throw new Error('設備不存在')
      }

      const nextWorkOrder: WorkOrder = {
        ...input,
        id: createId('WO', this.workOrders.length + 260807),
        customerId: targetEquipment.customerId,
        status: 'pending',
        createdAt: today(),
        activities: [
          {
            at: `${today()} 09:00`,
            user: '系統',
            message: '建立工單並等待派工。',
          },
        ],
      }

      this.workOrders.unshift(nextWorkOrder)
      targetEquipment.status = input.priority === 'urgent' ? 'alert' : 'maintenance'
      targetEquipment.healthScore = Math.min(targetEquipment.healthScore, input.priority === 'urgent' ? 42 : 68)
      this.persist()
      return nextWorkOrder
    },
    updateWorkOrderStatus(workOrderId: string, status: WorkOrderStatus) {
      const order = this.getWorkOrder(workOrderId)

      if (!order) {
        return
      }

      order.status = status
      order.activities.unshift({
        at: `${today()} 10:30`,
        user: '維修主管',
        message: `工單狀態更新為「${status}」。`,
      })

      const targetEquipment = this.getEquipment(order.equipmentId)

      if (targetEquipment) {
        if (status === 'completed') {
          order.completedAt = today()
          targetEquipment.status = 'online'
          targetEquipment.healthScore = Math.max(targetEquipment.healthScore, 86)
          targetEquipment.lastMaintainedAt = today()
        } else if (status === 'inProgress' || status === 'waitingParts') {
          targetEquipment.status = 'maintenance'
        } else if (status === 'pending') {
          targetEquipment.status = order.priority === 'urgent' ? 'alert' : targetEquipment.status
        }
      }

      this.persist()
    },
    resetDemoData() {
      this.equipment = cloneData(equipment)
      this.workOrders = cloneData(workOrders)
      this.persist()
    },
  },
})
