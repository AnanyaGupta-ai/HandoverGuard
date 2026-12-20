
export interface ApiError {
  message: string
  status?: number
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

// AUTHENTICATION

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
  accessToken: string
  tokenType: string
  staffId: number
  employeeId: string
  fullName: string
  email: string
  role: string
}

// PATIENTS

export interface Patient {
  id: string
  patientReference: string
  fullName: string
  age: number
  gender: string
  bloodGroup: string
  allergies: string
  medicalConditions: string
  createdAt: string
}

// HANDOVERS

export interface CreateHandoverRequest {
  admissionId: string
  incomingStaffId?: number
  shiftType: string
  transcript: string
}

export interface Handover {
  id: string
  admissionId: string
  admissionReference: string
  outgoingStaffId: number
  outgoingStaffName: string
  incomingStaffId: number | null
  incomingStaffName: string | null
  shiftType: string
  transcript: string
  status: string
  createdAt: string
  submittedAt: string | null
  acknowledgedAt: string | null
}

// INSTRUCTIONS

export interface CreateInstructionRequest {
  handoverId: string
  description: string
  sourceText?: string
  priority?: string
}

export interface Instruction {
  id: string
  handoverId: string
  description: string
  sourceText: string
  priority: string
  status: string
  assignedToStaffId: number | null
  assignedToStaffName: string | null
  verifiedByStaffId: number | null
  verifiedByStaffName: string | null
  verifiedAt: string | null
  acknowledgedAt: string | null
  completedAt: string | null
  createdAt: string
}

// LEGACY UI TYPES
// Keep these until their respective backend APIs are implemented.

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
