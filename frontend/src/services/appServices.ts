
import { apiRequest } from './api'

import type {
  LoginRequest,
  LoginResponse,
  Patient,
  Handover,
  Instruction,
  Task,
  AuditLog,
} from '../types/api'

// AUTHENTICATION

export const loginUser = (credentials: LoginRequest) =>
  apiRequest<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: credentials,
  })

export const logoutUser = () =>
  apiRequest<void>('/api/auth/logout', {
    method: 'POST',
  })

// PATIENTS

export const getPatients = () =>
  apiRequest<Patient[]>('/api/patients')

export const getPatientById = (patientId: string) =>
  apiRequest<Patient>(`/api/patients/${encodeURIComponent(patientId)}`)

// HANDOVERS

export const getHandovers = () =>
  apiRequest<Handover[]>('/api/handovers')

export const getHandoverById = (handoverId: string) =>
  apiRequest<Handover>(`/api/handovers/${encodeURIComponent(handoverId)}`)

export const createHandover = (handoverData: Partial<Handover>) =>
  apiRequest<Handover>('/api/handovers', {
    method: 'POST',
    body: handoverData,
  })

// INSTRUCTIONS

export const getInstructions = () =>
  apiRequest<Instruction[]>('/api/instructions')

export const updateInstruction = (
  instructionId: string,
  instructionData: Partial<Instruction>
) =>
  apiRequest<Instruction>(
    `/api/instructions/${encodeURIComponent(instructionId)}`,
    {
      method: 'PATCH',
      body: instructionData,
    }
  )

// TASKS

export const getTasks = () =>
  apiRequest<Task[]>('/api/tasks')

export const updateTask = (
  taskId: string,
  taskData: Partial<Task>
) =>
  apiRequest<Task>(`/api/tasks/${encodeURIComponent(taskId)}`, {
    method: 'PATCH',
    body: taskData,
  })

// AUDIT LOGS

export const getAuditLogs = () =>
  apiRequest<AuditLog[]>('/api/audit-logs')
