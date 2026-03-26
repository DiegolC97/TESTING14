'use client'

import { useEffect, useState } from 'react'
import { WorkHistoryCard } from './WorkHistoryCard'
import type { WorkHistory, User } from '@/types'

interface WorkHistoryWithUser extends WorkHistory {
  user: Pick<User, 'id' | 'name' | 'email'>
}

interface WorkHistoryListProps {
  limit?: number
}

export function WorkHistoryList({ limit }: WorkHistoryListProps) {
  const [workHistories, setWorkHistories] = useState<WorkHistoryWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWorkHistories = async () => {
      try {
        const response = await fetch('/api/work-history')
        if (!response.ok) {
          throw new Error('Failed to fetch work histories')
        }
        const data = await response.json()
        const limitedData = limit ? data.slice(0, limit) : data
        setWorkHistories(limitedData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchWorkHistories()
  }, [limit])

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: limit || 3 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-lg border bg-card p-6">
            <div className="mb-2 h-4 w-1/4 rounded bg-muted"></div>
            <div className="mb-4 h-6 w-1/2 rounded bg-muted"></div>
            <div className="mb-2 h-3 w-full rounded bg-muted"></div>
            <div className="h-3 w-3/4 rounded bg-muted"></div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <p className="text-red-800">Error: {error}</p>
      </div>
    )
  }

  if (workHistories.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted-foreground">No work history found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {workHistories.map(workHistory => (
        <WorkHistoryCard key={workHistory.id} workHistory={workHistory} />
      ))}
    </div>
  )
}
