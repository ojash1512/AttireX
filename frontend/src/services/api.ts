interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export class ApiError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch('/api/v1' + path, {
    ...options,
    credentials: 'same-origin',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })
  const result = await response.json().catch(() => null) as ApiResponse<T> | null
  if (!response.ok || !result?.success) {
    throw new ApiError(response.status, result?.message ?? 'Unable to connect to AttireX.')
  }
  return result.data
}

let refreshing: Promise<unknown> | undefined
export async function api<T>(path: string, options: RequestInit = {}, retry = false): Promise<T> {
  try {
    return await request<T>(path, options)
  } catch (error) {
    if (!retry || !(error instanceof ApiError) || error.status !== 401) throw error
    refreshing ??= request('/auth/refresh', { method: 'POST' }).finally(() => { refreshing = undefined })
    await refreshing
    return request<T>(path, options)
  }
}
