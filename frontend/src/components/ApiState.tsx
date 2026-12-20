import type { ReactNode } from 'react'

type ApiStateProps = {
  loading?: boolean
  error?: string | null
  isEmpty?: boolean
  emptyMessage?: string
  onRetry?: () => void
  children?: ReactNode
}

export default function ApiState({
  loading = false,
  error = null,
  isEmpty = false,
  emptyMessage = 'No records found.',
  onRetry,
  children,
}: ApiStateProps) {
  if (loading) {
    return <div role="status">Loading...</div>
  }

  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    )
  }

  if (isEmpty) {
    return <div>{emptyMessage}</div>
  }

  return <>{children}</>
}
