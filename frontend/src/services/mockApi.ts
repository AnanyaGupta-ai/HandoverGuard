
import type {
  LoginRequest,
  LoginResponse,
  Patient,
  Handover,
  Instruction,
  Task,
  AuditLog,
} from '../types/api'

const patients: Patient[] = [
  {
    id: '1',
    name: 'Patient A',
    patientId: 'HG-1024',
    ward: 'Ward 02',
    bed: 'Bed 04',
    admissionStatus: 'Active Admission',
  },
  {
    id: '2',
    name: 'Patient B',
    patientId: 'HG-1025',
    ward: 'Ward 04',
    bed: 'Bed 02',
    admissionStatus: 'Active Admission',
  },
  {
    id: '3',
    name: 'Patient C',
    patientId: 'HG-1026',
    ward: 'Ward 01',
    bed: 'Bed 06',
    admissionStatus: 'Active Admission',
  },
]

const handovers: Handover[] = [
  {
    id: 'HO-001',
    patientId: 'HG-1024',
    staffId: 'ST-001',
    status: 'Completed',
    createdAt: '2026-12-18T09:30:00',
  },
]

const instructions: Instruction[] = [
  {
    id: 'INS-001',
    patientId: 'HG-1024',
    description: 'Verify the handover checklist',
    status: 'Pending',
    assignedTo: 'ST-001',
  },
]

const tasks: Task[] = [
  {
    id: 'TASK-001',
    description: 'Complete handover documentation',
    patientId: 'HG-1024',
    assignedTo: 'ST-001',
    status: 'In Progress',
    deadline: '2026-12-19',
  },
]

const auditLogs: AuditLog[] = [
  {
    id: 'AUD-001',
    staffId: 'ST-001',
    patientId: 'HG-1024',
    action: 'Patient record accessed',
    resource: 'Patient Profile',
    timestamp: '2026-12-18T09:15:00',
  },
]

function delay() {
  return new Promise((resolve) => setTimeout(resolve, 300))
}

export async function mockApiRequest<T>(
  endpoint: string,
  method = 'GET',
  body?: unknown
): Promise<T> {
  await delay()

  const normalizedMethod = method.toUpperCase()

  // LOGIN
  if (endpoint === '/api/auth/login' && normalizedMethod === 'POST') {
    const credentials = body as LoginRequest

    if (!credentials?.email || !credentials?.password) {
      throw new Error('Email and password are required.')
    }

    const response: LoginResponse = {
      token: 'demo-mock-token',
      user: {
        id: 'ST-001',
        name: 'Staff Member 1',
        email: credentials.email,
        role: 'STAFF',
      },
    }

    return response as T
  }

  // LOGOUT
  if (endpoint === '/api/auth/logout') {
    return undefined as T
  }

  // PATIENTS
  if (endpoint === '/api/patients') {
    return patients as T
  }

  if (endpoint.startsWith('/api/patients/')) {
    const patientId = decodeURIComponent(
      endpoint.split('/').pop() || ''
    )

    const patient = patients.find(
      (item) => item.patientId === patientId || item.id === patientId
    )

    if (!patient) {
      throw new Error('Patient not found.')
    }

    return patient as T
  }

  // HANDOVERS
  if (endpoint === '/api/handovers') {
    if (normalizedMethod === 'POST') {
      const newHandover = {
        ...(body as object),
        id: `HO-${Date.now()}`,
      } as Handover

      handovers.push(newHandover)

      return newHandover as T
    }

    return handovers as T
  }

  if (endpoint.startsWith('/api/handovers/')) {
    const handoverId = endpoint.split('/').pop()

    const handover = handovers.find(
      (item) => item.id === handoverId
    )

    if (!handover) {
      throw new Error('Handover not found.')
    }

    return handover as T
  }

  // INSTRUCTIONS
  if (endpoint === '/api/instructions') {
    return instructions as T
  }

  if (endpoint.startsWith('/api/instructions/')) {
    const instructionId = endpoint.split('/').pop()

    const index = instructions.findIndex(
      (item) => item.id === instructionId
    )

    if (index === -1) {
      throw new Error('Instruction not found.')
    }

    if (normalizedMethod === 'PATCH') {
      instructions[index] = {
        ...instructions[index],
        ...(body as Partial<Instruction>),
      }

      return instructions[index] as T
    }

    return instructions[index] as T
  }

  // TASKS
  if (endpoint === '/api/tasks') {
    return tasks as T
  }

  if (endpoint.startsWith('/api/tasks/')) {
    const taskId = endpoint.split('/').pop()

    const index = tasks.findIndex(
      (item) => item.id === taskId
    )

    if (index === -1) {
      throw new Error('Task not found.')
    }

    if (normalizedMethod === 'PATCH') {
      tasks[index] = {
        ...tasks[index],
        ...(body as Partial<Task>),
      }

      return tasks[index] as T
    }

    return tasks[index] as T
  }

  // AUDIT LOGS
  if (endpoint === '/api/audit-logs') {
    return auditLogs as T
  }

  throw new Error(`Mock endpoint not found: ${endpoint}`)
}
