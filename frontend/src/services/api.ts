
import { getAuthToken } from './authService'
import { mockApiRequest } from './mockApi'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const USE_MOCK_API =
  import.meta.env.VITE_USE_MOCK_API === 'true'

type ApiRequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {

  const method = options.method || 'GET'

  // Use simulated responses during frontend development
  if (USE_MOCK_API) {
    return mockApiRequest<T>(
      endpoint,
      method,
      options.body
    )
  }

  const { body, headers, ...requestOptions } = options

  const requestHeaders = new Headers(headers)

  const token = getAuthToken()

  if (token) {
    requestHeaders.set('Authorization', `Bearer ${token}`)
  }

  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData

  if (body !== undefined && !isFormData) {
    requestHeaders.set('Content-Type', 'application/json')
  }

  let response: Response

  // Handle network and server connection errors
  try {
    response = await fetch(
      `${API_BASE_URL}${endpoint}`,
      {
        ...requestOptions,
        headers: requestHeaders,
        body:
          body === undefined
            ? undefined
            : isFormData
              ? (body as FormData)
              : JSON.stringify(body),
      }
    )
  } catch {
    throw new Error(
      'Unable to connect to the server. Please check your connection and try again.'
    )
  }

  if (response.status === 204) {
    return undefined as T
  }

  const responseText = await response.text()

  let responseData: unknown = null

  if (responseText) {
    try {
      responseData = JSON.parse(responseText)
    } catch {
      responseData = responseText
    }
  }

  if (!response.ok) {
    const message =
      typeof responseData === 'object' &&
      responseData !== null &&
      'message' in responseData
        ? String(responseData.message)
        : `API request failed with status ${response.status}`

    throw new Error(message)
  }

  return responseData as T
}

export { API_BASE_URL }
