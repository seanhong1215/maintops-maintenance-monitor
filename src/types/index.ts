export type EquipmentStatus = 'online' | 'maintenance' | 'alert' | 'offline'

export type WorkOrderStatus = 'pending' | 'assigned' | 'inProgress' | 'waitingParts' | 'completed'

export type WorkOrderPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Customer {
  id: string
  code: string
  name: string
  contactName: string
  phone: string
  email: string
  address: string
  plan: string
  slaHours: number
  contractEndAt: string
  status: 'active' | 'paused'
}

export interface Equipment {
  id: string
  name: string
  type: string
  model: string
  serialNumber: string
  customerId: string
  location: string
  status: EquipmentStatus
  healthScore: number
  installedAt: string
  lastMaintainedAt: string
  contractEndAt: string
  notes: string
}

export interface WorkOrderActivity {
  at: string
  user: string
  message: string
}

export interface WorkOrder {
  id: string
  title: string
  equipmentId: string
  customerId: string
  issueType: string
  priority: WorkOrderPriority
  status: WorkOrderStatus
  assignee: string
  createdAt: string
  dueAt: string
  completedAt?: string
  description: string
  resolution?: string
  activities: WorkOrderActivity[]
}

export interface UserAccount {
  id: string
  name: string
  email: string
  role: '系統管理員' | '維修主管' | '維修工程師' | '客服窗口'
  status: 'active' | 'paused'
  lastActiveAt: string
}

export interface RolePermission {
  role: UserAccount['role']
  module: string
  canView: boolean
  canCreate: boolean
  canUpdate: boolean
  canManage: boolean
}

export interface CreateEquipmentInput {
  name: string
  type: string
  model: string
  serialNumber: string
  customerId: string
  location: string
  status: EquipmentStatus
  installedAt: string
  contractEndAt: string
  notes: string
}

export interface CreateWorkOrderInput {
  title: string
  equipmentId: string
  issueType: string
  priority: WorkOrderPriority
  assignee: string
  dueAt: string
  description: string
}

export interface MaintenanceSnapshot {
  equipment: Equipment[]
  workOrders: WorkOrder[]
}
