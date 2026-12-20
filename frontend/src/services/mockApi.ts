
import type {
  LoginRequest,
  LoginResponse,
  Patient,
  Handover,
  Instruction,
  Task,
  AuditLog,
  CreateHandoverRequest,
  CreateInstructionRequest,
} from '../types/api'

const patients: Patient[] = [
  {
    id: 'patient-001',
    patientReference: 'HG-1024',
    fullName: 'Patient A',
    age: 45,
    gender: 'Female',
    bloodGroup: 'O+',
    allergies: 'None',
    medicalConditions: 'None',
    createdAt: '2026-12-18T09:00:00',
  },
  {
    id: 'patient-002',
    patientReference: 'HG-1025',
    fullName: 'Patient B',
    age: 52,
    gender: 'Male',
    bloodGroup: 'B+',
    allergies: 'None',
    medicalConditions: 'Hypertension',
    createdAt: '2026-12-18T10:00:00',
  },
  {
    id: 'patient-003',
    patientReference: 'HG-1026',
    fullName: 'Patient C',
    age: 35,
    gender: 'Female',
    bloodGroup: 'A+',
    allergies: 'None',
    medicalConditions: 'None',
    createdAt: '2026-12-18T11:00:00',
  },
]

const handovers: Handover[] = [
  {
    id: 'HO-001',
    admissionId: 'admission-001',
    admissionReference: 'HG-1024',
    outgoingStaffId: 1,
    outgoingStaffName: 'Staff Member 1',
    incomingStaffId: 2,
    incomingStaffName: 'Staff Member 2',
    shiftType: 'Morning',
    transcript: 'Patient stable. Continue monitoring.',
    status: 'Completed',
    createdAt: '2026-12-18T09:30:00',
    submittedAt: '2026-12-18T09:45:00',
    acknowledgedAt: '2026-12-18T10:00:00',
  },
]

const instructions: Instruction[] = [
  {
    id: 'INS-001',
    handoverId: 'HO-001',
    description: 'Verify the handover checklist',
    sourceText: 'Handover checklist',
    priority: 'MEDIUM',
    status: 'Pending',
    assignedToStaffId: null,
    assignedToStaffName: null,
    verifiedByStaffId: null,
    verifiedByStaffName: null,
    verifiedAt: null,
    acknowledgedAt: null,
    completedAt: null,
    createdAt: '2026-12-18T09:30:00',
  },
]

const tasks: Task[] = []
const auditLogs: AuditLog[] = []

const delay = () =>
  new Promise((resolve) => setTimeout(resolve, 200))

export async function mockApiRequest<T>(
  endpoint: string,
  method = 'GET',
  body?: unknown
): Promise<T> {
  await delay()

  const normalizedMethod = method.toUpperCase()

  // AUTHENTICATION
  if (
    endpoint === '/api/v1/auth/login' &&
    normalizedMethod === 'POST'
  ) {
    const credentials = body as LoginRequest

    if (!credentials?.email || !credentials?.password) {
      throw new Error('Email and password are required.')
    }

    const response: LoginResponse = {
      accessToken: 'demo-mock-token',
      tokenType: 'Bearer',
      staffId: 1,
      employeeId: 'ST-001',
      fullName: 'Staff Member 1',
      email: credentials.email,
      role: 'STAFF',
    }

    return response as T
  }

  // PATIENTS
  if (endpoint === '/api/v1/patients') {
    return patients as T
  }

  if (endpoint.startsWith('/api/v1/patients/')) {
    const id = decodeURIComponent(endpoint.split('/').pop() || '')

    const patient = patients.find(
      (item) => item.id === id || item.patientReference === id
    )

    if (!patient) throw new Error('Patient not found.')

    return patient as T
  }

  // HANDOVERS
  if (
    endpoint === '/api/v1/handovers' &&
    normalizedMethod === 'POST'
  ) {
    const data = body as CreateHandoverRequest

    const newHandover: Handover = {
      id: `HO-${Date.now()}`,
      admissionId: data.admissionId,
      admissionReference: '',
      outgoingStaffId: 1,
      outgoingStaffName: 'Staff Member 1',
      incomingStaffId: data.incomingStaffId ?? null,
      incomingStaffName: null,
      shiftType: data.shiftType,
      transcript: data.transcript,
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
      submittedAt: null,
      acknowledgedAt: null,
    }

    handovers.push(newHandover)
    return newHandover as T
  }

  if (endpoint.startsWith('/api/v1/handovers/admission/')) {
    const admissionId = decodeURIComponent(
      endpoint.split('/').pop() || ''
    )

    return handovers.filter(
      (item) => item.admissionId === admissionId
    ) as T
  }

  if (endpoint.startsWith('/api/v1/handovers/')) {
    const parts = endpoint.split('/')
    const handoverId = parts[4]
    const action = parts[5]

    const handover = handovers.find(
      (item) => item.id === handoverId
    )

    if (!handover) throw new Error('Handover not found.')

    if (normalizedMethod === 'PATCH' && action === 'submit') {
      handover.status = 'SUBMITTED'
      handover.submittedAt = new Date().toISOString()
      return handover as T
    }

    if (normalizedMethod === 'PATCH' && action === 'acknowledge') {
      handover.status = 'ACKNOWLEDGED'
      handover.acknowledgedAt = new Date().toISOString()
      return handover as T
    }

    return handover as T
  }

  // INSTRUCTIONS
  if (
    endpoint === '/api/v1/instructions' &&
    normalizedMethod === 'POST'
  ) {
    const data = body as CreateInstructionRequest

    const instruction: Instruction = {
      id: `INS-${Date.now()}`,
      handoverId: data.handoverId,
      description: data.description,
      sourceText: data.sourceText ?? '',
      priority: data.priority ?? 'MEDIUM',
      status: 'PENDING',
      assignedToStaffId: null,
      assignedToStaffName: null,
      verifiedByStaffId: null,
      verifiedByStaffName: null,
      verifiedAt: null,
      acknowledgedAt: null,
      completedAt: null,
      createdAt: new Date().toISOString(),
    }

    instructions.push(instruction)
    return instruction as T
  }

  if (endpoint.startsWith('/api/v1/instructions/handover/')) {
    const handoverId = decodeURIComponent(
      endpoint.split('/').pop() || ''
    )

    return instructions.filter(
      (item) => item.handoverId === handoverId
    ) as T
  }

  // LEGACY UI MOCK DATA
  if (endpoint === '/api/tasks') return tasks as T
  if (endpoint === '/api/audit-logs') return auditLogs as T

  throw new Error(`Mock endpoint not found: ${endpoint}`)
}
