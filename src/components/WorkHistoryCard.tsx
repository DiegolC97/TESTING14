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
    <div className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{position}</h3>
          <p className="text-primary font-medium">{company}</p>
          <p className="text-sm text-muted-foreground">by {user.name}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">
            {formatDate(startDate)} -{' '}
            {isCurrentJob ? (
              <span className="text-primary font-medium">Present</span>
            ) : (
              formatDate(endDate!)
            )}
          </div>
          {isCurrentJob && (
            <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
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