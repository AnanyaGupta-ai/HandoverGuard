
import { apiRequest } from './api'

export async function runApiTests() {
  const tests = [
    {
      name: 'Login API',
      run: () =>
        apiRequest('/api/auth/login', {
          method: 'POST',
          body: {
            email: 'demo@example.com',
            password: 'demo123',
          },
        }),
    },
    {
      name: 'Get all patients',
      run: () => apiRequest('/api/patients'),
    },
    {
      name: 'Get patient by ID',
      run: () => apiRequest('/api/patients/HG-1024'),
    },
    {
      name: 'Get handovers',
      run: () => apiRequest('/api/handovers'),
    },
    {
      name: 'Create handover',
      run: () =>
        apiRequest('/api/handovers', {
          method: 'POST',
          body: {
            patientId: 'HG-1024',
            staffId: 'ST-001',
            status: 'Completed',
          },
        }),
    },
    {
      name: 'Get instructions',
      run: () => apiRequest('/api/instructions'),
    },
    {
      name: 'Get tasks',
      run: () => apiRequest('/api/tasks'),
    },
    {
      name: 'Update task',
      run: () =>
        apiRequest('/api/tasks/TASK-001', {
          method: 'PATCH',
          body: { status: 'Completed' },
        }),
    },
    {
      name: 'Get audit logs',
      run: () => apiRequest('/api/audit-logs'),
    },
  ]

  for (const test of tests) {
    try {
      const result = await test.run()
      console.log(`PASS: ${test.name}`, result)
    } catch (error) {
      console.error(`FAIL: ${test.name}`, error)
    }
  }
}
