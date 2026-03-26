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
          <div
            key={i}
            className="bg-card border rounded-lg p-6 animate-pulse"
          >
            <div className="h-4 bg-muted rounded w-1/4 mb-2"></div>
            <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-3 bg-muted rounded w-full mb-2"></div>
            <div className="h-3 bg-muted rounded w-3/4"></div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error: {error}</p>
      </div>
    )
  }

  if (workHistories.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No work history found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {workHistories.map((workHistory) => (
        <WorkHistoryCard key={workHistory.id} workHistory={workHistory} />
      ))}
    </div>
  )
}