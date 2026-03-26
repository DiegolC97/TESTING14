import { formatDate } from '@/lib/utils'
import type { WorkHistory, User } from '@/types'

interface WorkHistoryWithUser extends WorkHistory {
  user: Pick<User, 'id' | 'name' | 'email'>
}

interface WorkHistoryCardProps {
  workHistory: WorkHistoryWithUser
}

export function WorkHistoryCard({ workHistory }: WorkHistoryCardProps) {
  const { company, position, startDate, endDate, description, user } =
    workHistory

  const isCurrentJob = !endDate

  return (
    <div className="rounded-lg border bg-card p-6 transition-shadow hover:shadow-md">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{position}</h3>
          <p className="font-medium text-primary">{company}</p>
          <p className="text-sm text-muted-foreground">by {user.name}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">
            {formatDate(startDate)} -{' '}
            {isCurrentJob ? (
              <span className="font-medium text-primary">Present</span>
            ) : (
              formatDate(endDate!)
            )}
          </div>
          {isCurrentJob && (
            <span className="mt-1 inline-block rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Current
            </span>
          )}
        </div>
      </div>

      {description && (
        <div className="text-muted-foreground">
          <p>{description}</p>
        </div>
      )}
    </div>
  )
}
