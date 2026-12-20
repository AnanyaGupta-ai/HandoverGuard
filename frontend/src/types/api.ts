
export interface ApiError {
  message: string
  status?: number
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

export interface StaffUser {
  id: string
  name: string
  email: string
  role: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: StaffUser
}

export interface Patient {
  id: string
  name: string
  patientId: string
  ward: string
  bed: string
  admissionStatus: string
}

export interface Handover {
  id: string
  patientId: string
  staffId: string
  status: string
  createdAt: string
}

export interface Instruction {
  id: string
  patientId: string
  description: string
  status: string
  assignedTo?: string
}

export interface Task {
  id: string
  description: string
  patientId: string
  assignedTo?: string
  status: string
  deadline?: string
}

export interface AuditLog {
  id: string
  staffId: string
  patientId?: string
  action: string
  resource: string
  previousStatus?: string
  newStatus?: string
  timestamp: string
}
