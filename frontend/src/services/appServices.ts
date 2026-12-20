
import { apiRequest } from './api'

import type {
  LoginRequest,
  LoginResponse,
  Patient,
  Handover,
  CreateHandoverRequest,
  Instruction,
  CreateInstructionRequest,
  Task,
  AuditLog,
} from '../types/api'

import { clearAuthSession } from './authService'

// AUTHENTICATION

export const loginUser = (credentials: LoginRequest) =>
  apiRequest<LoginResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: credentials,
  })

export const logoutUser = () => {
  clearAuthSession()
  return Promise.resolve()
}

// PATIENTS

export const getPatients = () =>
  apiRequest<Patient[]>('/api/v1/patients')

export const getPatientById = (patientId: string) =>
  apiRequest<Patient>(
    `/api/v1/patients/${encodeURIComponent(patientId)}`
  )

// HANDOVERS

export const createHandover = (
  handoverData: CreateHandoverRequest
) =>
  apiRequest<Handover>('/api/v1/handovers', {
    method: 'POST',
    body: handoverData,
  })

export const getHandoverById = (handoverId: string) =>
  apiRequest<Handover>(
    `/api/v1/handovers/${encodeURIComponent(handoverId)}`
  )

export const getHandoversByAdmission = (admissionId: string) =>
  apiRequest<Handover[]>(
    `/api/v1/handovers/admission/${encodeURIComponent(admissionId)}`
  )

export const submitHandover = (handoverId: string) =>
  apiRequest<Handover>(
    `/api/v1/handovers/${encodeURIComponent(handoverId)}/submit`,
    {
      method: 'PATCH',
    }
  )

export const acknowledgeHandover = (handoverId: string) =>
  apiRequest<Handover>(
    `/api/v1/handovers/${encodeURIComponent(handoverId)}/acknowledge`,
    {
      method: 'PATCH',
    }
  )

// INSTRUCTIONS

export const createInstruction = (
  instructionData: CreateInstructionRequest
) =>
  apiRequest<Instruction>('/api/v1/instructions', {
    method: 'POST',
    body: instructionData,
  })

export const getInstructionsByHandover = (handoverId: string) =>
  apiRequest<Instruction[]>(
    `/api/v1/instructions/handover/${encodeURIComponent(handoverId)}`
  )

// LEGACY FUNCTIONS
// These endpoints are not currently implemented in the backend.
// They are retained temporarily to avoid breaking existing UI imports.

const unsupportedEndpoint = (name: string): Promise<never> =>
  Promise.reject(
    new Error(`${name} API is not implemented in the backend yet.`)
  )

export const getHandovers = (): Promise<Handover[]> =>
  unsupportedEndpoint('Get all handovers')

export const getInstructions = (): Promise<Instruction[]> =>
  unsupportedEndpoint('Get all instructions')

export const updateInstruction = (
  _instructionId: string,
  _instructionData: Partial<Instruction>
): Promise<Instruction> =>
  unsupportedEndpoint('Update instruction')

export const getTasks = (): Promise<Task[]> =>
  unsupportedEndpoint('Get tasks')

export const updateTask = (
  _taskId: string,
  _taskData: Partial<Task>
): Promise<Task> =>
  unsupportedEndpoint('Update task')

export const getAuditLogs = (): Promise<AuditLog[]> =>
  unsupportedEndpoint('Get audit logs')
