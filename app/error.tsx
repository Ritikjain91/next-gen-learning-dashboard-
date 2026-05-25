'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950">
      <div className="rounded-2xl border border-red-900/30 bg-red-950/20 p-8 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <h2 className="mt-4 text-xl font-semibold text-red-200">Something went wrong</h2>
        <p className="mt-2 text-sm text-red-300/70">
          Failed to load dashboard data. Please try again.
        </p>
        <button
          onClick={reset}
          className="mt-6 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  )
}